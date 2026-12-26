import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

export const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB
const VAULT_DIR =
  process.env.VERCEL === '1'
    ? path.join(os.tmpdir(), 'rjh-private-resumes')
    : path.join(process.cwd(), 'storage', 'private-resumes');

const ALLOWED_EXTS = new Set(['pdf', 'doc', 'docx']);

const MIME_BY_EXT: Record<string, string> = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
};

function sanitizeFileName(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 120) || 'resume';
}

export interface StoredResume {
  originalName: string;
  storedName: string;
  mime: string;
  size: number;
}

export async function storeResumeFile(file: File): Promise<StoredResume> {
  if (!file || file.size <= 0) {
    throw new Error('Please attach your resume (PDF, DOC, or DOCX).');
  }
  if (file.size > MAX_RESUME_BYTES) {
    throw new Error('Resume size must be 5 MB or smaller.');
  }

  const originalName = sanitizeFileName(file.name);
  const ext = originalName.split('.').pop()?.toLowerCase() ?? '';
  if (!ALLOWED_EXTS.has(ext)) {
    throw new Error('Only PDF, DOC, and DOCX files are accepted.');
  }

  const buf = Buffer.from(await file.arrayBuffer());

  // Verify real file signatures (magic bytes) — never trust browser Content-Type
  if (ext === 'pdf') {
    const isPdf = buf.subarray(0, 5).toString('ascii') === '%PDF-';
    if (!isPdf) throw new Error('The uploaded PDF file appears invalid or corrupted.');
  } else if (ext === 'docx') {
    const isZip = buf[0] === 0x50 && buf[1] === 0x4b && buf[2] === 0x03 && buf[3] === 0x04;
    if (!isZip) throw new Error('The uploaded DOCX file appears invalid or corrupted.');
  } else if (ext === 'doc') {
    const isOle = buf[0] === 0xd0 && buf[1] === 0xcf && buf[2] === 0x11 && buf[3] === 0xe0;
    if (!isOle) throw new Error('The uploaded DOC file appears invalid or corrupted.');
  }

  await fs.mkdir(VAULT_DIR, { recursive: true });
  const storedName = `cv-${crypto.randomUUID()}.${ext}`;
  const fullPath = path.join(VAULT_DIR, storedName);
  await fs.writeFile(fullPath, buf, { mode: 0o640 });

  return {
    originalName,
    storedName,
    mime: MIME_BY_EXT[ext] ?? 'application/octet-stream',
    size: buf.byteLength,
  };
}

export async function readResumeFile(storedName: string): Promise<Buffer> {
  const safeName = path.basename(storedName);
  if (!/^cv-[a-f0-9-]+\.(pdf|doc|docx)$/i.test(safeName)) {
    throw new Error('Invalid resume identifier.');
  }
  const fullPath = path.join(VAULT_DIR, safeName);
  return fs.readFile(fullPath);
}

export async function deleteResumeFile(storedName: string): Promise<void> {
  const safeName = path.basename(storedName);
  if (!/^cv-[a-f0-9-]+\.(pdf|doc|docx)$/i.test(safeName)) {
    return;
  }
  const fullPath = path.join(VAULT_DIR, safeName);
  await fs.unlink(fullPath).catch(() => undefined);
}

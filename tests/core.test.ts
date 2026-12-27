import assert from 'node:assert/strict';
import test from 'node:test';
import { filterJobs, getLocationSuggestions } from '../src/lib/job-filter.ts';
import {
  createReferenceId,
  csvCell,
  isSameOriginRequest,
  isValidEmail,
  isValidPhone,
  isValidSafeHttpsUrl,
  sanitizeText,
} from '../src/lib/security.ts';
import { withStoreLock } from '../src/lib/store.ts';
import type { JobPosting } from '../src/lib/types.ts';

const SAMPLE_JOBS: JobPosting[] = [
  {
    id: '1',
    slug: 'sales-mumbai',
    title: 'Sales Executive',
    organisation: 'Acme',
    location: 'Mumbai, Maharashtra',
    city: 'Mumbai',
    region: 'Maharashtra',
    category: 'Sales',
    employmentType: 'Full-Time',
    experience: '2 years',
    salaryRange: '5-7 LPA',
    vacancies: '2',
    validThrough: '2027-03-31',
    summary: 'B2B enterprise sales',
    description: 'Manage accounts across West India',
    responsibilities: ['Meet targets'],
    skills: ['CRM', 'Negotiation'],
    qualifications: ['MBA'],
    status: 'published',
    emitJobSchema: false,
    createdAt: '2026-12-01T00:00:00.000Z',
    updatedAt: '2026-12-01T00:00:00.000Z',
  },
  {
    id: '2',
    slug: 'dev-remote',
    title: 'Full-Stack Developer',
    organisation: 'TechCo',
    location: 'Pan India (Remote)',
    city: '',
    region: 'India',
    category: 'IT',
    employmentType: 'Contract',
    experience: '3 years',
    salaryRange: '10-14 LPA',
    vacancies: '1',
    validThrough: '2027-03-31',
    summary: 'Build Next.js applications',
    description: 'TypeScript and Node.js',
    responsibilities: [],
    skills: ['React', 'Next.js'],
    qualifications: [],
    status: 'published',
    emitJobSchema: false,
    createdAt: '2026-12-02T00:00:00.000Z',
    updatedAt: '2026-12-02T00:00:00.000Z',
  },
];

test('job filter handles skills, multi-word AND, India, region, category, and type', () => {
  assert.equal(filterJobs(SAMPLE_JOBS, { q: 'CRM' }).length, 1);
  assert.equal(filterJobs(SAMPLE_JOBS, { q: 'sales accounts' }).length, 1);
  assert.equal(filterJobs(SAMPLE_JOBS, { q: 'react mumbai' }).length, 0);
  assert.equal(filterJobs(SAMPLE_JOBS, { location: 'India' }).length, 2);
  assert.equal(filterJobs(SAMPLE_JOBS, { location: 'maharashtra' }).length, 1);
  assert.equal(filterJobs(SAMPLE_JOBS, { category: 'it' }).length, 1);
  assert.equal(filterJobs(SAMPLE_JOBS, { type: 'Contract' }).length, 1);
  const suggestions = getLocationSuggestions(SAMPLE_JOBS);
  assert.ok(suggestions.includes('Mumbai'));
  assert.ok(suggestions.includes('Pan India'));
});

test('security helpers sanitize text, validate inputs, and neutralize CSV formulas', () => {
  assert.equal(sanitizeText('  hi\u0000there  ', 10), 'hithere');
  assert.equal(isValidEmail('user@example.com'), true);
  assert.equal(isValidEmail('bad-email'), false);
  assert.equal(isValidPhone('+91 98765 43210'), true);
  assert.equal(isValidPhone('123'), false);
  assert.equal(isValidSafeHttpsUrl('https://example.com'), true);
  assert.equal(isValidSafeHttpsUrl('javascript:alert(1)'), false);
  assert.equal(csvCell('=SUM(A1:A2)'), `"'=SUM(A1:A2)"`);
  assert.equal(createReferenceId('CV', '1234abcd-ef56'), 'CV-1234ABCD');
});

test('isSameOriginRequest accepts matching origin and blocks cross-origin', () => {
  const makeReq = (origin: string | null, host: string) =>
    ({
      headers: new Headers(origin ? { origin, host } : { host }),
      nextUrl: new URL(`http://${host}`),
    }) as never;

  assert.equal(isSameOriginRequest(makeReq('http://localhost:3000', 'localhost:3000')), true);
  assert.equal(isSameOriginRequest(makeReq('https://evil.example', 'localhost:3000')), false);
  assert.equal(isSameOriginRequest(makeReq(null, 'localhost:3000')), true);
});

test('withStoreLock serializes concurrent updates for the same file', async () => {
  const events: string[] = [];
  await Promise.all([
    withStoreLock('test-lock.json', async () => {
      events.push('a-start');
      await new Promise((r) => setTimeout(r, 25));
      events.push('a-end');
    }),
    withStoreLock('test-lock.json', async () => {
      events.push('b-start');
      events.push('b-end');
    }),
  ]);
  assert.deepEqual(events, ['a-start', 'a-end', 'b-start', 'b-end']);
});

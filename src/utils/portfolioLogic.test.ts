import test from 'node:test';
import assert from 'node:assert/strict';
import { COMPANY_TOOLS, EXPERIENCES, PROJECTS } from '../data/portfolioData';
import {
  applyCalculatorInput,
  buildGmailComposeUrl,
  buildMailtoUrl,
  buildWhatsAppUrl,
  filterProjects,
  getMlSampleById,
  getSkillRelatedProjects,
  INITIAL_CALCULATOR_STATE,
  validateContactForm,
} from './portfolioLogic';

test('filterProjects returns all projects for All category and filters accurately', () => {
  assert.equal(filterProjects(PROJECTS, 'All').length, 6);
  assert.equal(filterProjects(PROJECTS, 'ML & Python').length, 1);
  assert.equal(filterProjects(PROJECTS, 'ML & Python')[0].id, 'ml-web-applications');
  assert.equal(filterProjects(PROJECTS, 'Python & Systems').length, 2);
  assert.equal(filterProjects(PROJECTS, 'Desktop & Web').length, 2);
  assert.equal(filterProjects(PROJECTS, 'UI/Clone').length, 1);
  assert.equal(filterProjects(PROJECTS, 'UI/Clone')[0].id, 'knight-bite-ui-clone');
});

test('getSkillRelatedProjects matches relevant projects per domain', () => {
  const pythonProjects = getSkillRelatedProjects('python', PROJECTS);
  assert.equal(pythonProjects.length, 3);
  assert.ok(pythonProjects.some((p) => p.id === 'porxy'));

  const frontendProjects = getSkillRelatedProjects('frontend', PROJECTS);
  assert.equal(frontendProjects.length, 3);
});

test('validateContactForm rejects empty or invalid fields and accepts complete input', () => {
  const emptyResult = validateContactForm({
    name: '',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'Short',
  });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.subject);
  assert.ok(emptyResult.errors.message);

  const validResult = validateContactForm({
    name: 'Rohan Sharma',
    email: 'rohan@example.com',
    subject: 'Python Backend Role',
    message: 'We would love to discuss a Python and QA testing opportunity with you.',
  });
  assert.equal(validResult.isValid, true);
  assert.deepEqual(validResult.errors, {});
});

test('applyCalculatorInput handles arithmetic, chaining, decimals, and division by zero', () => {
  let state = INITIAL_CALCULATOR_STATE;
  for (const key of ['7', '+', '5', '=']) {
    state = applyCalculatorInput(state, key);
  }
  assert.equal(state.display, '12');

  let chained = INITIAL_CALCULATOR_STATE;
  for (const key of ['1', '0', '×', '2', '.', '5', '=']) {
    chained = applyCalculatorInput(chained, key);
  }
  assert.equal(chained.display, '25');

  let divZero = INITIAL_CALCULATOR_STATE;
  for (const key of ['9', '÷', '0', '=']) {
    divZero = applyCalculatorInput(divZero, key);
  }
  assert.equal(divZero.display, 'Error');

  const cleared = applyCalculatorInput(divZero, 'C');
  assert.equal(cleared.display, '0');
});

test('getMlSampleById resolves deterministic ML pipeline samples', () => {
  const audioSample = getMlSampleById('audio');
  assert.equal(audioSample.id, 'audio');
  assert.equal(audioSample.stages.length, 3);
  assert.ok(audioSample.predictions[0].confidence > 80);
});

test('COMPANY_TOOLS contains all 7 CII internal builds with valid scopes and visual presets', () => {
  assert.equal(COMPANY_TOOLS.length, 7);
  const ids = new Set(COMPANY_TOOLS.map((t) => t.id));
  assert.equal(ids.size, 7);
  for (const tool of COMPANY_TOOLS) {
    assert.equal(tool.scope, 'company');
    assert.ok(tool.visualPreset);
    assert.ok(tool.architecture.length >= 3);
  }
  assert.equal(EXPERIENCES[0].id, 'cii-associate-dev');
  assert.equal(EXPERIENCES[0].period, 'Sep 2026 – Present');

  const combinedPython = getSkillRelatedProjects('python', [...COMPANY_TOOLS, ...PROJECTS]);
  assert.ok(combinedPython.some((item) => item.id === 'stream-recon'));
  assert.ok(combinedPython.some((item) => item.id === 'sociowatch'));
});

test('buildGmailComposeUrl, buildMailtoUrl, and buildWhatsAppUrl build valid contact links', () => {
  const gmailUrl = buildGmailComposeUrl({
    to: 'ashwaqahmed5367@gmail.com',
    subject: 'Frontend Role',
    body: 'Hello Ashwaq',
  });
  const parsedGmail = new URL(gmailUrl);
  assert.equal(parsedGmail.origin, 'https://mail.google.com');
  assert.equal(parsedGmail.searchParams.get('view'), 'cm');
  assert.equal(parsedGmail.searchParams.get('fs'), '1');
  assert.equal(parsedGmail.searchParams.get('to'), 'ashwaqahmed5367@gmail.com');
  assert.equal(parsedGmail.searchParams.get('su'), 'Frontend Role');
  assert.equal(parsedGmail.searchParams.get('body'), 'Hello Ashwaq');

  const mailtoUrl = buildMailtoUrl({
    to: 'ashwaqahmed5367@gmail.com',
    subject: 'Hello World',
    body: 'Line 1',
  });
  assert.equal(
    mailtoUrl,
    'mailto:ashwaqahmed5367@gmail.com?subject=Hello%20World&body=Line%201'
  );

  const waUrl = buildWhatsAppUrl('Hi there');
  assert.ok(waUrl.startsWith('https://wa.me/'));
  assert.ok(waUrl.includes('text=Hi%20there'));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const firestoreRules = readFileSync(resolve(process.cwd(), 'firestore.rules'), 'utf8');
const storageRules = readFileSync(resolve(process.cwd(), 'storage.rules'), 'utf8');

test('enforces default-deny catch-all in Firestore and Storage rules', () => {
  assert.match(firestoreRules, /match \/\{document=\*\*\}/);
  assert.match(firestoreRules, /allow read, write: if false;/);

  assert.match(storageRules, /match \/\{allPaths=\*\*\}/);
  assert.match(storageRules, /allow read, write: if false;/);
});

test('keeps quizAnswerKeys and hiddenTestCases non-readable from clients', () => {
  assert.match(firestoreRules, /match \/quizAnswerKeys\/\{quizId\}/);
  assert.match(firestoreRules, /match \/hiddenTestCases\/\{problemId\}/);
  assert.ok(firestoreRules.includes("!('correctAnswer' in request.resource.data)"));
  assert.ok(firestoreRules.includes("!('hiddenTestCases' in request.resource.data)"));
});

test('prevents client role/entitlement escalation and enforces append-only auditLogs', () => {
  assert.ok(firestoreRules.includes("!('role' in request.resource.data)"));
  assert.ok(firestoreRules.includes("!('entitlements' in request.resource.data)"));
  assert.match(firestoreRules, /match \/auditLogs\/\{logId\}/);
  assert.match(firestoreRules, /allow update, delete: if false;/);
});

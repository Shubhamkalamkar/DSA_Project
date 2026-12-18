/**
 * Assigns a verified Firebase Auth custom claim role to a user by email.
 *
 * Usage:
 *   npm install --no-save firebase-admin
 *   node scripts/set-admin-role.mjs <path-to-service-account.json> <user-email> [role]
 *
 * Allowed roles: super_admin, content_admin, content_editor, reviewer, student
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const [, , serviceAccountPath, email, role = 'super_admin'] = process.argv;
const allowedRoles = new Set([
  'super_admin',
  'content_admin',
  'content_editor',
  'reviewer',
  'student',
]);

if (!serviceAccountPath || !email) {
  console.error(
    'Usage: node scripts/set-admin-role.mjs <service-account.json> <email> [role]',
  );
  process.exit(1);
}

if (!allowedRoles.has(role)) {
  console.error(`Invalid role "${role}". Allowed: ${[...allowedRoles].join(', ')}`);
  process.exit(1);
}

let adminApp;
let adminAuth;
try {
  adminApp = await import('firebase-admin/app');
  adminAuth = await import('firebase-admin/auth');
} catch {
  console.error(
    'Missing "firebase-admin". Run: npm.cmd install --no-save firebase-admin',
  );
  process.exit(1);
}

const serviceAccount = JSON.parse(
  readFileSync(resolve(process.cwd(), serviceAccountPath), 'utf8'),
);

adminApp.initializeApp({
  credential: adminApp.cert(serviceAccount),
});

const auth = adminAuth.getAuth();
const user = await auth.getUserByEmail(email);
await auth.setCustomUserClaims(user.uid, { role });

console.log(
  `Assigned role "${role}" to ${user.email} (uid: ${user.uid}). Sign out and sign back in to refresh your token.`,
);

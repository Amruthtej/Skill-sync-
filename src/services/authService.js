import { isValidEmail, normalizePhone } from '../utils/validation';

const USERS_STORAGE_KEY = 'skillsync_students_v1';
const SESSION_STORAGE_KEY = 'skillsync_active_session_v1';
const REMEMBER_IDENTIFIER_KEY = 'skillsync_remembered_identifier_v1';

const DEMO_STUDENT_PROFILE = {
  id: 'stu_demo_alex',
  fullName: 'Alex Rivera',
  email: 'alex.rivera@campus.edu',
  phone: '+14155550192',
  institutionType: 'University',
  collegeName: 'Pacific Institute of Technology',
  department: 'Computer Science & Engineering',
  academicYear: '3rd Year',
  technicalSkills: ['Python', 'React', 'TypeScript', 'Node.js', 'Tailwind CSS'],
  nonTechnicalSkills: ['UI/UX Design', 'Leadership', 'Presentation'],
  interests: ['AI/ML', 'Web Development', 'Open Source'],
  availability: ['hackathons', 'side-projects'],
  createdAt: '2026-10-12T09:30:00.000Z',
};

const DEMO_STUDENT_PASSWORD = 'SkillSync123!';

function createSalt() {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  }
  return `${Date.now().toString(16)}_${Math.random().toString(16).slice(2)}`;
}

async function hashPassword(password, salt) {
  const payload = `${salt}:${password}`;
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const encoded = new TextEncoder().encode(payload);
    const digest = await crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
  }
  // Fallback deterministic digest when Web Crypto subtle is unavailable (e.g., plain HTTP)
  let hash = 2166136261;
  for (let i = 0; i < payload.length; i += 1) {
    hash ^= payload.charCodeAt(i);
    hash += (hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24);
  }
  return `fb_${(hash >>> 0).toString(16)}`;
}

function readStoredUsers() {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStoredUsers(users) {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

function sanitizeUser(userRecord) {
  const { passwordHash, passwordSalt, ...publicProfile } = userRecord;
  return publicProfile;
}

async function ensureSeedDemoStudent() {
  const users = readStoredUsers();
  if (users.length > 0) return users;

  const passwordSalt = createSalt();
  const passwordHash = await hashPassword(DEMO_STUDENT_PASSWORD, passwordSalt);
  const seeded = [
    {
      ...DEMO_STUDENT_PROFILE,
      passwordSalt,
      passwordHash,
    },
  ];
  writeStoredUsers(seeded);
  return seeded;
}

function matchesIdentifier(user, rawIdentifier) {
  const trimmed = rawIdentifier.trim();
  if (isValidEmail(trimmed)) {
    return user.email.toLowerCase() === trimmed.toLowerCase();
  }
  const normalizedInput = normalizePhone(trimmed).replace(/^\+/, '');
  const normalizedUserPhone = normalizePhone(user.phone).replace(/^\+/, '');
  return normalizedUserPhone === normalizedInput;
}

/**
 * Registers a new student profile.
 * Replace the localStorage implementation below with a POST `/api/auth/register` call
 * when connecting a backend database.
 */
export async function registerStudent(formValues) {
  const users = await ensureSeedDemoStudent();
  const email = formValues.email.trim().toLowerCase();
  const phone = normalizePhone(formValues.phone);
  const phoneDigits = phone.replace(/^\+/, '');

  const duplicateEmail = users.find((u) => u.email.toLowerCase() === email);
  if (duplicateEmail) {
    throw new Error('An account with this email address already exists. Try signing in instead.');
  }

  const duplicatePhone = users.find(
    (u) => normalizePhone(u.phone).replace(/^\+/, '') === phoneDigits
  );
  if (duplicatePhone) {
    throw new Error('An account with this phone number is already registered.');
  }

  const passwordSalt = createSalt();
  const passwordHash = await hashPassword(formValues.password, passwordSalt);

  const department =
    formValues.department === 'Other'
      ? formValues.customDepartment.trim()
      : formValues.department;

  const newUser = {
    id: `stu_${Date.now().toString(36)}`,
    fullName: formValues.fullName.trim(),
    email,
    phone,
    institutionType: formValues.institutionType,
    collegeName: formValues.collegeName.trim(),
    department,
    academicYear: formValues.academicYear,
    technicalSkills: formValues.technicalSkills,
    nonTechnicalSkills: formValues.nonTechnicalSkills,
    interests: formValues.interests,
    availability: formValues.availability,
    createdAt: new Date().toISOString(),
    passwordSalt,
    passwordHash,
  };

  writeStoredUsers([...users, newUser]);

  const publicProfile = sanitizeUser(newUser);
  sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(publicProfile));
  return publicProfile;
}

/**
 * Authenticates a student by email or phone number.
 * Replace with POST `/api/auth/login` when connecting a backend server.
 */
export async function loginStudent({ identifier, password, rememberMe }) {
  const users = await ensureSeedDemoStudent();
  const user = users.find((u) => matchesIdentifier(u, identifier));

  if (!user) {
    throw new Error('No SkillSync account found with that email or phone number.');
  }

  const candidateHash = await hashPassword(password, user.passwordSalt);
  if (candidateHash !== user.passwordHash) {
    throw new Error('Incorrect password. Please double-check and try again.');
  }

  const publicProfile = sanitizeUser(user);

  if (rememberMe) {
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(publicProfile));
    localStorage.setItem(REMEMBER_IDENTIFIER_KEY, identifier.trim());
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
  } else {
    sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(publicProfile));
    localStorage.removeItem(SESSION_STORAGE_KEY);
    localStorage.removeItem(REMEMBER_IDENTIFIER_KEY);
  }

  return publicProfile;
}

/**
 * Simulates a password reset request for an email or phone identifier.
 */
export async function requestPasswordReset(identifier) {
  const users = await ensureSeedDemoStudent();
  const matched = users.find((u) => matchesIdentifier(u, identifier));

  if (!matched) {
    throw new Error('We could not find a SkillSync account matching that email or phone number.');
  }

  return {
    deliveredTo: isValidEmail(identifier) ? matched.email : matched.phone,
    channel: isValidEmail(identifier) ? 'email' : 'SMS',
  };
}

export function getActiveSession() {
  try {
    const fromSession = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (fromSession) return JSON.parse(fromSession);
    const fromLocal = localStorage.getItem(SESSION_STORAGE_KEY);
    if (fromLocal) return JSON.parse(fromLocal);
    return null;
  } catch {
    return null;
  }
}

export function getRememberedIdentifier() {
  try {
    return localStorage.getItem(REMEMBER_IDENTIFIER_KEY) || '';
  } catch {
    return '';
  }
}

export function logoutStudent() {
  sessionStorage.removeItem(SESSION_STORAGE_KEY);
  localStorage.removeItem(SESSION_STORAGE_KEY);
}

export function getDemoCredentials() {
  return {
    identifier: DEMO_STUDENT_PROFILE.email,
    password: DEMO_STUDENT_PASSWORD,
  };
}

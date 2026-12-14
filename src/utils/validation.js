const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_CHARS_REGEX = /^[+\d\s()-]+$/;

export function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  return EMAIL_REGEX.test(email.trim());
}

export function normalizePhone(phone) {
  if (typeof phone !== 'string') return '';
  const trimmed = phone.trim();
  const hasPlus = trimmed.startsWith('+');
  const digits = trimmed.replace(/\D/g, '');
  return hasPlus ? `+${digits}` : digits;
}

export function isValidPhone(phone) {
  if (typeof phone !== 'string') return false;
  const trimmed = phone.trim();
  if (!trimmed || !PHONE_ALLOWED_CHARS_REGEX.test(trimmed)) {
    return false;
  }
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function getPasswordStrength(password = '') {
  const checks = {
    minLength: password.length >= 8,
    hasUpper: /[A-Z]/.test(password),
    hasLower: /[a-z]/.test(password),
    hasNumber: /\d/.test(password),
    hasSpecial: /[^A-Za-z0-9]/.test(password),
  };

  const score = Object.values(checks).filter(Boolean).length;

  if (!password) {
    return { score: 0, label: '', colorClass: 'bg-slate-700', checks };
  }
  if (score <= 2) {
    return { score, label: 'Weak', colorClass: 'bg-rose-500', checks };
  }
  if (score === 3) {
    return { score, label: 'Fair', colorClass: 'bg-amber-400', checks };
  }
  if (score === 4) {
    return { score, label: 'Strong', colorClass: 'bg-sky-400', checks };
  }
  return { score, label: 'Very Strong', colorClass: 'bg-emerald-400', checks };
}

export function validateLoginForm(values) {
  const errors = {};
  const identifier = (values.identifier || '').trim();

  if (!identifier) {
    errors.identifier = 'Enter your email address or phone number.';
  } else if (!isValidEmail(identifier) && !isValidPhone(identifier)) {
    errors.identifier = 'Enter a valid email address or 10–15 digit phone number.';
  }

  if (!values.password) {
    errors.password = 'Enter your password.';
  }

  return errors;
}

export function validatePersonalStep(values) {
  const errors = {};
  const fullName = (values.fullName || '').trim();

  if (!fullName) {
    errors.fullName = 'Full name is required.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  } else if (!/^[a-zA-Z\s.'-]+$/.test(fullName)) {
    errors.fullName = 'Use only letters, spaces, hyphens, or apostrophes.';
  }

  if (!(values.email || '').trim()) {
    errors.email = 'Email address is required.';
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email address (e.g., alex@college.edu).';
  }

  if (!(values.phone || '').trim()) {
    errors.phone = 'Phone number is required.';
  } else if (!isValidPhone(values.phone)) {
    errors.phone = 'Enter a valid phone number (10–15 digits, optional + country code).';
  }

  const password = values.password || '';
  if (!password) {
    errors.password = 'Create a password.';
  } else if (password.length < 8) {
    errors.password = 'Password must be at least 8 characters long.';
  } else if (!(/[A-Za-z]/.test(password) && /\d/.test(password))) {
    errors.password = 'Include at least one letter and one number.';
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (values.confirmPassword !== password) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return errors;
}

export function validateAcademicStep(values) {
  const errors = {};

  if (!values.institutionType) {
    errors.institutionType = 'Select your institution type.';
  }

  const collegeName = (values.collegeName || '').trim();
  if (!collegeName) {
    errors.collegeName = 'College or university name is required.';
  } else if (collegeName.length < 3) {
    errors.collegeName = 'Enter the full name of your college or university.';
  }

  if (!values.department) {
    errors.department = 'Select your department or branch.';
  } else if (values.department === 'Other' && !(values.customDepartment || '').trim()) {
    errors.customDepartment = 'Specify your department or branch name.';
  }

  if (!values.academicYear) {
    errors.academicYear = 'Select your current academic year.';
  }

  return errors;
}

export function validateSkillsStep(values) {
  const errors = {};
  const totalSkills =
    (values.technicalSkills?.length || 0) + (values.nonTechnicalSkills?.length || 0);

  if (totalSkills === 0) {
    errors.skills =
      'Select at least one technical or non-technical skill so teammates can discover you.';
  }

  if (!values.interests || values.interests.length === 0) {
    errors.interests = 'Select at least one area of interest.';
  }

  if (!values.availability || values.availability.length === 0) {
    errors.availability = 'Select your project and hackathon availability.';
  }

  return errors;
}

export function validateRegistrationForm(values) {
  return {
    ...validatePersonalStep(values),
    ...validateAcademicStep(values),
    ...validateSkillsStep(values),
  };
}

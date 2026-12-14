import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  GraduationCap,
  Loader2,
  Lock,
  Mail,
  Phone,
  Sparkles,
  User,
} from 'lucide-react';
import FormInput from './FormInput';
import FormSelect from './FormSelect';
import SkillTagSelector from './SkillTagSelector';
import AlertBanner from './AlertBanner';
import {
  ACADEMIC_YEARS,
  AREAS_OF_INTEREST,
  AVAILABILITY_OPTIONS,
  DEPARTMENTS,
  INSTITUTION_TYPES,
  NON_TECHNICAL_SKILLS,
  TECHNICAL_SKILLS,
} from '../data/skillOptions';
import {
  getPasswordStrength,
  validateAcademicStep,
  validatePersonalStep,
  validateRegistrationForm,
  validateSkillsStep,
} from '../utils/validation';
import { registerStudent } from '../services/authService';

const STEPS = [
  { id: 1, title: 'Personal', subtitle: 'Account details', icon: User },
  { id: 2, title: 'Academic', subtitle: 'College & year', icon: GraduationCap },
  { id: 3, title: 'Skills', subtitle: 'Tags & availability', icon: Sparkles },
];

const INITIAL_FORM_VALUES = {
  fullName: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  institutionType: '',
  collegeName: '',
  department: '',
  customDepartment: '',
  academicYear: '',
  technicalSkills: [],
  nonTechnicalSkills: [],
  interests: [],
  availability: [],
};

export default function RegisterForm({ onSuccess, onSwitchToLogin }) {
  const [step, setStep] = useState(1);
  const [values, setValues] = useState(INITIAL_FORM_VALUES);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const passwordStrength = getPasswordStrength(values.password);
  const passwordsMatch =
    values.confirmPassword.length > 0 && values.confirmPassword === values.password;

  const updateField = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitError) setSubmitError('');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    updateField(name, value);
  };

  const validateCurrentStep = (targetStep) => {
    if (targetStep === 1) return validatePersonalStep(values);
    if (targetStep === 2) return validateAcademicStep(values);
    return validateSkillsStep(values);
  };

  const handleBlurField = (e) => {
    const { name } = e.target;
    const stepErrors = validateCurrentStep(step);
    if (stepErrors[name]) {
      setErrors((prev) => ({ ...prev, [name]: stepErrors[name] }));
    }
  };

  const handleNext = () => {
    const stepErrors = validateCurrentStep(step);
    if (Object.keys(stepErrors).length > 0) {
      setErrors((prev) => ({ ...prev, ...stepErrors }));
      return;
    }
    setErrors({});
    setStep((prev) => Math.min(prev + 1, 3));
  };

  const handleBack = () => {
    setErrors({});
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleStepClick = (targetStep) => {
    if (targetStep < step) {
      setErrors({});
      setStep(targetStep);
      return;
    }
    if (targetStep > step) {
      // Validate sequentially up to targetStep
      for (let s = step; s < targetStep; s += 1) {
        const stepErrors = validateCurrentStep(s);
        if (Object.keys(stepErrors).length > 0) {
          setStep(s);
          setErrors(stepErrors);
          return;
        }
      }
      setErrors({});
      setStep(targetStep);
    }
  };

  const toggleAvailability = (id) => {
    const next = values.availability.includes(id)
      ? values.availability.filter((item) => item !== id)
      : [...values.availability, id];
    updateField('availability', next);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const allErrors = validateRegistrationForm(values);
    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      if (
        allErrors.fullName ||
        allErrors.email ||
        allErrors.phone ||
        allErrors.password ||
        allErrors.confirmPassword
      ) {
        setStep(1);
      } else if (
        allErrors.institutionType ||
        allErrors.collegeName ||
        allErrors.department ||
        allErrors.customDepartment ||
        allErrors.academicYear
      ) {
        setStep(2);
      } else {
        setStep(3);
      }
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const profile = await registerStudent(values);
      onSuccess(
        profile,
        'Account created! Your SkillSync student profile is registered and ready.'
      );
    } catch (err) {
      setSubmitError(err.message || 'Unable to complete registration. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 animate-fade-in-up" noValidate>
      <div className="space-y-1">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
          Create your student profile
        </h2>
        <p className="text-xs sm:text-sm text-slate-400">
          Showcase your skills and connect with teammates for projects &amp; hackathons.
        </p>
      </div>

      {/* Stepper */}
      <nav aria-label="Registration steps" className="grid grid-cols-3 gap-2">
        {STEPS.map((item) => {
          const Icon = item.icon;
          const isCurrent = step === item.id;
          const isCompleted = step > item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleStepClick(item.id)}
              className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition-all ${
                isCurrent
                  ? 'border-blue-400/70 bg-blue-500/15 shadow-[0_0_16px_-6px_rgba(59,130,246,0.65)]'
                  : isCompleted
                    ? 'border-emerald-500/40 bg-emerald-500/10 hover:border-emerald-400/60'
                    : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
              }`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                  isCurrent
                    ? 'bg-blue-500 text-white'
                    : isCompleted
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'bg-slate-800 text-slate-400'
                }`}
              >
                {isCompleted ? <Check className="h-3.5 w-3.5" /> : <Icon className="h-3.5 w-3.5" />}
              </span>
              <div className="min-w-0">
                <p
                  className={`truncate text-xs font-semibold ${
                    isCurrent ? 'text-white' : isCompleted ? 'text-emerald-200' : 'text-slate-300'
                  }`}
                >
                  {item.title}
                </p>
                <p className="hidden sm:block truncate text-[10px] text-slate-400">
                  {item.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </nav>

      {submitError && (
        <AlertBanner
          variant="error"
          title="Registration Error"
          message={submitError}
          onDismiss={() => setSubmitError('')}
        />
      )}

      {/* STEP 1: PERSONAL INFORMATION */}
      {step === 1 && (
        <div className="space-y-3.5 animate-fade-in-up">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-300">
              Personal Information
            </span>
            <span className="text-[11px] text-slate-500">Step 1 of 3</span>
          </div>

          <FormInput
            id="reg-fullName"
            name="fullName"
            label="Full Name"
            value={values.fullName}
            onChange={handleInputChange}
            onBlur={handleBlurField}
            placeholder="e.g., Alex Rivera"
            icon={User}
            error={errors.fullName}
            autoComplete="name"
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <FormInput
              id="reg-email"
              name="email"
              type="email"
              label="Email Address"
              value={values.email}
              onChange={handleInputChange}
              onBlur={handleBlurField}
              placeholder="alex@college.edu"
              icon={Mail}
              error={errors.email}
              autoComplete="email"
              required
            />

            <FormInput
              id="reg-phone"
              name="phone"
              type="tel"
              label="Phone Number"
              value={values.phone}
              onChange={handleInputChange}
              onBlur={handleBlurField}
              placeholder="+1 415 555 0192"
              icon={Phone}
              error={errors.phone}
              autoComplete="tel"
              required
            />
          </div>

          <FormInput
            id="reg-password"
            name="password"
            type="password"
            label="Password"
            value={values.password}
            onChange={handleInputChange}
            onBlur={handleBlurField}
            placeholder="Minimum 8 characters with letters & numbers"
            icon={Lock}
            error={errors.password}
            autoComplete="new-password"
            required
            rightElement={
              passwordStrength.label ? (
                <span className="text-[11px] font-semibold text-slate-300">
                  {passwordStrength.label}
                </span>
              ) : null
            }
          />

          {values.password && (
            <div className="space-y-1.5 px-0.5">
              <div className="grid grid-cols-5 gap-1.5">
                {[1, 2, 3, 4, 5].map((bar) => (
                  <div
                    key={bar}
                    className={`h-1 rounded-full transition-colors duration-200 ${
                      passwordStrength.score >= bar ? passwordStrength.colorClass : 'bg-slate-800'
                    }`}
                  />
                ))}
              </div>
              <p className="text-[11px] text-slate-400">
                Use 8+ characters combining uppercase, lowercase, numbers &amp; symbols.
              </p>
            </div>
          )}

          <FormInput
            id="reg-confirmPassword"
            name="confirmPassword"
            type="password"
            label="Confirm Password"
            value={values.confirmPassword}
            onChange={handleInputChange}
            onBlur={handleBlurField}
            placeholder="Re-enter your password"
            icon={Lock}
            error={errors.confirmPassword}
            autoComplete="new-password"
            required
            rightElement={
              passwordsMatch ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                  <CheckCircle2 className="h-3 w-3" />
                  Matches
                </span>
              ) : null
            }
          />

          <div className="pt-2">
            <button
              type="button"
              onClick={handleNext}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-glow-blue hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 transition-all"
            >
              Continue to Academic Info
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: ACADEMIC INFORMATION */}
      {step === 2 && (
        <div className="space-y-3.5 animate-fade-in-up">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-purple-300">
              Academic Information
            </span>
            <span className="text-[11px] text-slate-500">Step 2 of 3</span>
          </div>

          <FormSelect
            id="reg-institutionType"
            name="institutionType"
            label="Institution Type"
            value={values.institutionType}
            onChange={handleInputChange}
            onBlur={handleBlurField}
            options={INSTITUTION_TYPES}
            placeholder="Select institution type"
            icon={Building2}
            error={errors.institutionType}
            required
          />

          <FormInput
            id="reg-collegeName"
            name="collegeName"
            label="College / University Name"
            value={values.collegeName}
            onChange={handleInputChange}
            onBlur={handleBlurField}
            placeholder="e.g., Massachusetts Institute of Technology"
            icon={GraduationCap}
            error={errors.collegeName}
            required
          />

          <FormSelect
            id="reg-department"
            name="department"
            label="Department / Branch"
            value={values.department}
            onChange={handleInputChange}
            onBlur={handleBlurField}
            options={DEPARTMENTS}
            placeholder="Select your department or branch"
            icon={BookOpen}
            error={errors.department}
            required
          />

          {values.department === 'Other' && (
            <FormInput
              id="reg-customDepartment"
              name="customDepartment"
              label="Specify Department / Branch"
              value={values.customDepartment}
              onChange={handleInputChange}
              onBlur={handleBlurField}
              placeholder="e.g., Aerospace Engineering"
              icon={BookOpen}
              error={errors.customDepartment}
              required
            />
          )}

          <div className="space-y-2">
            <label className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-slate-200">
              <Calendar className="h-3.5 w-3.5 text-blue-400" />
              Current Academic Year <span className="text-blue-400">*</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {ACADEMIC_YEARS.map((year) => {
                const isSelected = values.academicYear === year;
                return (
                  <button
                    key={year}
                    type="button"
                    onClick={() => updateField('academicYear', year)}
                    aria-pressed={isSelected}
                    className={`rounded-xl border px-3 py-2 text-xs font-medium transition-all ${
                      isSelected
                        ? 'border-purple-400/80 bg-gradient-to-r from-blue-500/25 to-purple-500/25 text-white shadow-[0_0_14px_-4px_rgba(168,85,247,0.55)]'
                        : 'border-slate-700/80 bg-slate-950/60 text-slate-300 hover:border-slate-500 hover:text-white'
                    }`}
                  >
                    {year}
                  </button>
                );
              })}
            </div>
            {errors.academicYear && (
              <p className="text-xs font-medium text-rose-400" role="alert">
                {errors.academicYear}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-xs font-semibold text-slate-200 hover:border-slate-500 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="group flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-glow-blue hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 transition-all"
            >
              Continue to Skills &amp; Interests
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: SKILLS AND INTERESTS */}
      {step === 3 && (
        <div className="space-y-4 animate-fade-in-up">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
              Skills &amp; Interests
            </span>
            <span className="text-[11px] text-slate-500">Step 3 of 3</span>
          </div>

          <div className="max-h-[420px] space-y-5 overflow-y-auto pr-1">
            <SkillTagSelector
              label="Technical Skills"
              description="Languages, frameworks, and tools you can build with"
              options={TECHNICAL_SKILLS}
              selected={values.technicalSkills}
              onChange={(next) => {
                updateField('technicalSkills', next);
                if (errors.skills) setErrors((prev) => ({ ...prev, skills: '' }));
              }}
              accent="blue"
              customPlaceholder="Add another tech skill (e.g., GraphQL)..."
            />

            <SkillTagSelector
              label="Non-Technical Skills"
              description="Design, research, leadership, and team strengths"
              options={NON_TECHNICAL_SKILLS}
              selected={values.nonTechnicalSkills}
              onChange={(next) => {
                updateField('nonTechnicalSkills', next);
                if (errors.skills) setErrors((prev) => ({ ...prev, skills: '' }));
              }}
              accent="purple"
              customPlaceholder="Add another soft skill (e.g., Pitching)..."
            />

            {errors.skills && (
              <p className="text-xs font-medium text-rose-400" role="alert">
                {errors.skills}
              </p>
            )}

            <SkillTagSelector
              label="Areas of Interest"
              description="Domains you want to explore with future teammates"
              options={AREAS_OF_INTEREST}
              selected={values.interests}
              onChange={(next) => updateField('interests', next)}
              accent="cyan"
              customPlaceholder="Add another interest (e.g., FinTech)..."
              error={errors.interests}
            />

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-slate-200">
                    Project &amp; Hackathon Availability <span className="text-blue-400">*</span>
                  </h4>
                  <p className="text-[11px] text-slate-400">
                    Choose all collaboration modes that fit your schedule
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {AVAILABILITY_OPTIONS.map((option) => {
                  const isSelected = values.availability.includes(option.id);
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => toggleAvailability(option.id)}
                      aria-pressed={isSelected}
                      className={`flex items-start gap-2.5 rounded-xl border p-2.5 text-left transition-all ${
                        isSelected
                          ? 'border-blue-400/70 bg-gradient-to-br from-blue-500/20 to-purple-500/15 text-white shadow-[0_0_16px_-6px_rgba(59,130,246,0.55)]'
                          : 'border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          isSelected
                            ? 'border-blue-400 bg-blue-500 text-white'
                            : 'border-slate-600 bg-slate-900'
                        }`}
                      >
                        {isSelected && <Check className="h-3 w-3" />}
                      </span>
                      <div>
                        <p className="text-xs font-semibold leading-tight">{option.label}</p>
                        <p className="mt-0.5 text-[11px] text-slate-400 leading-snug">
                          {option.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {errors.availability && (
                <p className="text-xs font-medium text-rose-400" role="alert">
                  {errors.availability}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2 border-t border-slate-800/80">
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-xs font-semibold text-slate-200 hover:border-slate-500 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="group flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-5 py-3 text-sm font-semibold text-white shadow-glow-purple hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 disabled:opacity-60 transition-all"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Creating Account...
                </>
              ) : (
                <>
                  Create SkillSync Account
                  <CheckCircle2 className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </div>
      )}

      <p className="text-center text-xs text-slate-400">
        Already have a SkillSync account?{' '}
        <button
          type="button"
          onClick={onSwitchToLogin}
          className="font-semibold text-blue-400 hover:text-blue-300 transition-colors"
        >
          Sign in instead
        </button>
      </p>
    </form>
  );
}

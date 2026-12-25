import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { siteConfig } from '../../data/siteConfig';
import { services } from '../../data/services';

const budgetOptions = [
  'Under ₹15,000',
  '₹15,000 – ₹35,000',
  '₹35,000 – ₹75,000',
  '₹75,000+',
  'Let’s discuss scope',
];

const projectTypeOptions = [
  ...services.map((s) => s.title),
  'Other Digital Product',
];

const initialForm = {
  name: '',
  email: '',
  projectType: 'Website Development',
  budget: '₹15,000 – ₹35,000',
  details: '',
};

export function ContactSection() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [copiedNotice, setCopiedNotice] = useState('');

  useEffect(() => {
    const requestedService = searchParams.get('service');
    if (requestedService && projectTypeOptions.includes(requestedService)) {
      setForm((prev) => ({ ...prev, projectType: requestedService }));
    }
  }, [searchParams]);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.projectType) {
      nextErrors.projectType = 'Please choose a project type.';
    }
    if (!form.budget) {
      nextErrors.budget = 'Please select an estimated budget.';
    }
    if (!form.details.trim() || form.details.trim().length < 20) {
      nextErrors.details = 'Please share a brief overview (at least 20 characters).';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const buildBriefText = () =>
    [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Project Type: ${form.projectType}`,
      `Budget: ${form.budget}`,
      `Project Details:\n${form.details.trim()}`,
    ].join('\n');

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopiedNotice('Brief copied to clipboard.');
      window.setTimeout(() => setCopiedNotice(''), 3000);
    } catch {
      setCopiedNotice('Could not access clipboard automatically.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please review the highlighted fields before submitting.',
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      if (siteConfig.contactEndpoint) {
        const res = await fetch(siteConfig.contactEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(form),
        });
        if (!res.ok) {
          throw new Error('Submission failed');
        }
        setStatus({
          type: 'success',
          message: 'Thank you! Your project inquiry has been sent successfully.',
        });
        setForm(initialForm);
      } else if (siteConfig.contact.email) {
        const subject = encodeURIComponent(
          `Project Inquiry (${form.projectType}) — ${form.name.trim()}`
        );
        const body = encodeURIComponent(buildBriefText());
        window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
        setStatus({
          type: 'success',
          message: 'Opening your email client with your validated project brief.',
        });
      } else {
        setStatus({
          type: 'success',
          message:
            'Your inquiry passed validation! Connect VITE_CONTACT_ENDPOINT or your email in src/data/siteConfig.js to route live submissions, or copy the brief below.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message:
          'Unable to reach the form endpoint right now. You can copy your brief below or use direct channels.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const { email, whatsappNumber, whatsappPrefill, linkedinUrl, githubUrl, instagramUrl } =
    siteConfig.contact;

  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappPrefill)}`
    : null;

  const socialChannels = [
    { label: 'LinkedIn', href: linkedinUrl, icon: Linkedin },
    { label: 'GitHub', href: githubUrl, icon: Github },
    { label: 'Instagram', href: instagramUrl, icon: Instagram },
  ];

  const handleUnconfiguredChannel = (channelName) => {
    setCopiedNotice(
      `${channelName} link isn't configured yet — add it in src/data/siteConfig.js.`
    );
    window.setTimeout(() => setCopiedNotice(''), 4000);
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Headline & Direct Channels */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <SectionHeading
              index="07"
              eyebrow="Start a Conversation"
              title="Have an Idea? Let's Build Something Extraordinary."
              subtitle="Whether you need a custom business website, a full-stack web application, or an e-commerce platform through Arvexa, share your goals below."
            />

            {/* Direct Action Cards */}
            <div className="space-y-3">
              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card rounded-2xl p-4 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      <MessageCircle className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display font-bold text-sm text-[var(--text-primary)]">
                        WhatsApp Direct
                      </p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        Quick chat about scope &amp; timeline
                      </p>
                    </div>
                  </div>
                  <span className="font-mono-label text-xs text-[var(--accent-bright)]">
                    Chat &rarr;
                  </span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleUnconfiguredChannel('WhatsApp')}
                  className="w-full text-left surface-card rounded-2xl p-4 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      <MessageCircle className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display font-bold text-sm text-[var(--text-primary)]">
                        WhatsApp CTA
                      </p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        Configure WhatsApp number in siteConfig.js
                      </p>
                    </div>
                  </div>
                  <span className="font-mono-label text-xs text-[var(--text-muted)]">
                    Setup
                  </span>
                </button>
              )}

              {email ? (
                <a
                  href={`mailto:${email}`}
                  className="surface-card rounded-2xl p-4 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-bright)] border border-[var(--border-accent)]">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display font-bold text-sm text-[var(--text-primary)]">
                        Email Direct
                      </p>
                      <p className="text-xs text-[var(--text-secondary)]">{email}</p>
                    </div>
                  </div>
                  <span className="font-mono-label text-xs text-[var(--accent-bright)]">
                    Write &rarr;
                  </span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleUnconfiguredChannel('Email')}
                  className="w-full text-left surface-card rounded-2xl p-4 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-bright)] border border-[var(--border-accent)]">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display font-bold text-sm text-[var(--text-primary)]">
                        Email CTA
                      </p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        Configure contact email in siteConfig.js
                      </p>
                    </div>
                  </div>
                  <span className="font-mono-label text-xs text-[var(--text-muted)]">
                    Setup
                  </span>
                </button>
              )}
            </div>

            {/* Social Links */}
            <div>
              <p className="font-mono-label text-xs uppercase tracking-[0.16em] text-[var(--text-muted)] mb-3">
                Connect
              </p>
              <div className="flex flex-wrap gap-2.5">
                {socialChannels.map(({ label, href, icon: Icon }) =>
                  href ? (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-accent)] transition-colors"
                    >
                      <Icon className="h-4 w-4" />
                      <span>{label}</span>
                    </a>
                  ) : (
                    <button
                      key={label}
                      type="button"
                      onClick={() => handleUnconfiguredChannel(label)}
                      className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-accent)] transition-colors"
                    >
                      <Icon className="h-4 w-4" />
                      <span>{label}</span>
                    </button>
                  )
                )}
              </div>
              {copiedNotice && (
                <p
                  role="status"
                  className="mt-3 text-xs font-mono-label text-[var(--accent-bright)]"
                >
                  {copiedNotice}
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Validated Project Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card rounded-3xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono-label uppercase tracking-[0.14em] text-[var(--text-secondary)] mb-2"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none transition-colors"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono-label uppercase tracking-[0.14em] text-[var(--text-secondary)] mb-2"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none transition-colors"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Project Type */}
                <div>
                  <label
                    htmlFor="contact-type"
                    className="block text-xs font-mono-label uppercase tracking-[0.14em] text-[var(--text-secondary)] mb-2"
                  >
                    Project Type *
                  </label>
                  <select
                    id="contact-type"
                    name="projectType"
                    value={form.projectType}
                    onChange={handleChange('projectType')}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none transition-colors"
                  >
                    {projectTypeOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.projectType && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.projectType}</p>
                  )}
                </div>

                {/* Budget */}
                <div>
                  <label
                    htmlFor="contact-budget"
                    className="block text-xs font-mono-label uppercase tracking-[0.14em] text-[var(--text-secondary)] mb-2"
                  >
                    Estimated Budget *
                  </label>
                  <select
                    id="contact-budget"
                    name="budget"
                    value={form.budget}
                    onChange={handleChange('budget')}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none transition-colors"
                  >
                    {budgetOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.budget && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.budget}</p>
                  )}
                </div>
              </div>

              {/* Project Details */}
              <div>
                <label
                  htmlFor="contact-details"
                  className="block text-xs font-mono-label uppercase tracking-[0.14em] text-[var(--text-secondary)] mb-2"
                >
                  Project Details *
                </label>
                <textarea
                  id="contact-details"
                  name="details"
                  rows={5}
                  required
                  value={form.details}
                  onChange={handleChange('details')}
                  placeholder="Tell me about your goals, target audience, features, or ideal timeline..."
                  aria-invalid={Boolean(errors.details)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none transition-colors resize-y"
                />
                {errors.details && (
                  <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{errors.details}</p>
                )}
              </div>

              {/* Feedback Banner */}
              {status.type !== 'idle' && (
                <div
                  role="alert"
                  className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
                    status.type === 'success'
                      ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'border-rose-500/35 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-[var(--accent-primary)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[var(--accent-deep)] disabled:opacity-60 transition-colors"
                >
                  <Send className="h-4 w-4" />
                  <span>{submitting ? 'Sending...' : 'Send Project Inquiry'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Brief</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

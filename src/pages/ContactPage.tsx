import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, Send, ShieldCheck } from 'lucide-react';
import type { ContactFormData, ContactValidationErrors } from '../types/speaker';
import { hasValidationErrors, validateContactForm } from '../utils/audioLogic';

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState<ContactFormData>({
    name: '',
    email: '',
    topic: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validateContactForm(form);
    setErrors(nextErrors);
    if (hasValidationErrors(nextErrors)) {
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 lg:py-16 animate-enter">
      <div className="mb-10">
        <p className="text-xs font-medium text-[#0B57D0] dark:text-[#60A5FA] mb-2">
          Contact Us
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          Contact Fix My Speaker
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300 max-w-2xl">
          Have a question about ejecting water from your phone speaker, reporting a browser audio
          bug, suggesting a new acoustic tool, or discussing partnerships? Send us a message below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7">
          {submitted ? (
            <div
              role="status"
              className="p-8 rounded-2xl bg-white dark:bg-[#0F172A] border border-emerald-200 dark:border-emerald-900 space-y-4"
            >
              <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Message ready to send
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Thank you, {form.name}. Your inquiry about <strong>{form.topic}</strong> has been
                validated. Click the link below to send it straight through your email app to{' '}
                <a
                  href={`mailto:durgeshkumarpatel6786@gmail.com?subject=${encodeURIComponent(
                    `[Fix My Speaker - ${form.topic}] from ${form.name}`
                  )}&body=${encodeURIComponent(`${form.message}\n\nReply email: ${form.email}`)}`}
                  className="text-[#0B57D0] dark:text-[#60A5FA] underline font-medium"
                >
                  durgeshkumarpatel6786@gmail.com
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => {
                  setForm({ name: '', email: '', topic: '', message: '' });
                  setSubmitted(false);
                }}
                className="px-4 py-2 text-sm font-semibold rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 cursor-pointer"
              >
                Write another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-5"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                >
                  Full name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => {
                    setForm({ ...form, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: undefined });
                  }}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                >
                  Email address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm({ ...form, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.email}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                >
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={form.topic}
                  onChange={(e) => {
                    setForm({ ...form, topic: e.target.value });
                    if (errors.topic) setErrors({ ...errors, topic: undefined });
                  }}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                >
                  <option value="">Select a topic</option>
                  <option value="Speaker Water Eject Help">Speaker Water Eject Help</option>
                  <option value="Tool Feedback">Tool Feedback</option>
                  <option value="Bug Report">Bug Report</option>
                  <option value="Privacy or Legal Request">Privacy or Legal Request</option>
                  <option value="Advertising & Partnerships">Advertising & Partnerships</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
                {errors.topic && (
                  <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.topic}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Share your device model, browser, or suggestion..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B57D0] hover:bg-[#0842A0] rounded-xl transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>

        <aside className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-3">
            <Mail className="w-5 h-5 text-[#0B57D0] dark:text-[#60A5FA]" />
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Direct support email
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Reach Fix My Speaker directly for audio troubleshooting, corrections, or policy
              inquiries:
            </p>
            <a
              href="mailto:durgeshkumarpatel6786@gmail.com"
              className="block text-sm font-semibold text-[#0B57D0] dark:text-[#60A5FA] hover:underline break-all"
            >
              durgeshkumarpatel6786@gmail.com
            </a>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-3">
            <Clock className="w-5 h-5 text-[#0B57D0] dark:text-[#60A5FA]" />
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Response window
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              We review tool bug reports, feature suggestions, and legal inquiries within 24–48
              business hours.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 space-y-3">
            <ShieldCheck className="w-5 h-5 text-[#0B57D0] dark:text-[#60A5FA]" />
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Before you email us
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              If a speaker emits crackling or has been submerged in saltwater or sugary liquid,
              power the device off and consult an authorized hardware repair center rather than
              relying on sound tools alone.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};

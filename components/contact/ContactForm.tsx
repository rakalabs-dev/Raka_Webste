'use client';

import { useState, useEffect } from 'react';

interface FormDataType {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
}

const ContactForm = () => {
  const [formData, setFormData] = useState<FormDataType>({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: 'Business Automation',
    message: ''
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  /* =========================
     AUTO RESET SUCCESS
  ========================= */
  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        setSuccess(false);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [success]);

  /* =========================
     EMAIL VALIDATION
  ========================= */
  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  /* =========================
     SUBMIT HANDLER
  ========================= */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isValidEmail(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (formData.message.trim() === '') {
      setError("Message cannot be empty.");
      return;
    }

    setError(null);
    setLoading(true);

    const formURL =
      "https://docs.google.com/forms/d/e/1FAIpQLSey5hnC6XKaulWdX4eFQpDuhwO7guMAYAKmXiYShvDwusLPug/formResponse";

    const googleFormData = new FormData();

    googleFormData.append("entry.1642493689", formData.name);
    googleFormData.append("entry.1370329063", formData.email);
    googleFormData.append("entry.80997870", formData.phone);
    googleFormData.append("entry.540305835", formData.company);
    googleFormData.append("entry.1156334194", formData.service);
    googleFormData.append("entry.1370887528", formData.message);

    try {
      await fetch(formURL, {
        method: "POST",
        mode: "no-cors",
        body: googleFormData,
      });

      setSuccess(true);

      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: 'Business Automation',
        message: ''
      });

    } catch {
      setError("Something went wrong. Please try again.");
    }

    setLoading(false);
  };

  /* =========================
     INPUT CHANGE
  ========================= */
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  /* =========================
     COMMON STYLES
  ========================= */
  const inputStyle =
    "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-gray-500 transition focus:border-blue-500 focus:bg-white/[0.05] focus:outline-none focus:ring-2 focus:ring-blue-500/30 sm:text-base";
  const labelStyle = "mb-2 block text-sm font-medium text-gray-200";

  return (
    <div className="rounded-3xl border border-white/10 bg-gray-950/80 p-6 shadow-[0_30px_80px_-30px_rgba(59,130,246,0.4)] sm:p-8 lg:p-10">
      <h2 className="mb-2 text-2xl font-bold tracking-tight text-white [font-family:var(--font-heading,ui-sans-serif,system-ui,sans-serif)] sm:text-3xl">
        Send Us a Message
      </h2>
      <p className="mb-8 text-sm leading-relaxed text-gray-400 sm:text-base">
        Tell us where time is being lost in your business. The more detail you share, the more useful our reply will be.
      </p>

      {/* SUCCESS MESSAGE */}
      {success ? (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-6 py-12 text-center" role="status">
          <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <p className="mb-2 text-lg font-semibold text-white">Thank you! Your message has been sent successfully.</p>
          <p className="text-gray-400">Our team will contact you shortly.</p>
        </div>
      ) : (
        <>
          {/* ERROR MESSAGE */}
          <div aria-live="polite">
            {error && (
              <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-300">
                {error}
              </div>
            )}
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">
              {/* NAME */}
              <div>
                <label htmlFor="cf-name" className={labelStyle}>Full Name</label>
                <input
                  id="cf-name"
                  type="text"
                  name="name"
                  required
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={inputStyle}
                  placeholder="John Doe"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label htmlFor="cf-email" className={labelStyle}>Email Address</label>
                <input
                  id="cf-email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={inputStyle}
                  placeholder="john@company.com"
                />
              </div>

              {/* PHONE */}
              <div>
                <label htmlFor="cf-phone" className={labelStyle}>Phone Number</label>
                <input
                  id="cf-phone"
                  type="tel"
                  name="phone"
                  required
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  className={inputStyle}
                  placeholder="+92 310 4737764"
                />
              </div>

              {/* COMPANY */}
              <div>
                <label htmlFor="cf-company" className={labelStyle}>Company Name</label>
                <input
                  id="cf-company"
                  type="text"
                  name="company"
                  autoComplete="organization"
                  value={formData.company}
                  onChange={handleChange}
                  className={inputStyle}
                  placeholder="Your Company"
                />
              </div>
            </div>

            {/* SERVICE (option text is sent to the Google Form as-is) */}
            <div>
              <label htmlFor="cf-service" className={labelStyle}>What can we help you with?</label>
              <div className="relative">
                <select
                  id="cf-service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={`${inputStyle} appearance-none pr-10 [&>option]:bg-gray-900`}
                >
                  <option>Business Automation</option>
                  <option>CRM Implementation</option>
                  <option>Website Development</option>
                  <option>Custom Workflows</option>
                  <option>AI Integration</option>
                  <option>General Inquiry</option>
                  <option>Others</option>
                </select>
                <svg className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4z" />
                </svg>
              </div>
            </div>

            {/* MESSAGE */}
            <div>
              <label htmlFor="cf-message" className={labelStyle}>Message</label>
              <textarea
                id="cf-message"
                name="message"
                rows={5}
                required
                value={formData.message}
                onChange={handleChange}
                className={`${inputStyle} resize-y`}
                placeholder="Tell us about your project..."
              />
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
            >
              {loading ? "Sending..." : <>Send Message <span aria-hidden="true">→</span></>}
            </button>
          </form>
        </>
      )}
    </div>
  );
};

export default ContactForm;

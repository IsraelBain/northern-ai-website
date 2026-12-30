import React, { useState } from 'react';
import Section from './Section';

const FORMSPREE_ID = 'xdaqvdpw';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    property: '',
    email: '',
    interest: '',
    message: '',
    _gotcha: '',
  });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          company: formData.company,
          property: formData.property,
          email: formData.email,
          interest: formData.interest,
          message: formData.message,
          _gotcha: formData._gotcha,
        }),
      });
      setStatus(res.ok ? 'success' : 'error');
    } catch {
      setStatus('error');
    }
  };

  const inputClass =
    'w-full px-4 py-3 bg-white border border-border text-ink placeholder-text-muted focus:outline-none focus:border-ink focus:ring-1 focus:ring-ink transition-colors text-base';

  return (
    <Section id="contact" title="Contact us">
      <div className="max-w-lg">
        <p className="mb-8">
          For a free scan, tell us the property. We reply within two working
          days with a count of the log and assay pages in its reports. You can
          also write to{' '}
          <a href="mailto:systemsnorthernai@gmail.com" className="text-ink underline underline-offset-4 hover:text-green break-words">
            systemsnorthernai@gmail.com
          </a>
          .
        </p>

        {status === 'success' ? (
          <div className="border-t-2 border-ink py-6">
            <p className="text-ink font-medium">
              Got it. We will reply within two working days.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="_gotcha"
              value={formData._gotcha}
              onChange={handleChange}
              style={{ display: 'none' }}
              tabIndex={-1}
              autoComplete="off"
            />

            <div>
              <label htmlFor="name" className="block text-sm text-ink mb-1.5 font-medium font-sans">
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="company" className="block text-sm text-ink mb-1.5 font-medium font-sans">
                Company
              </label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="property" className="block text-sm text-ink mb-1.5 font-medium font-sans">
                Property, township or report number
              </label>
              <input
                type="text"
                id="property"
                name="property"
                value={formData.property}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm text-ink mb-1.5 font-medium font-sans">
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="interest" className="block text-sm text-ink mb-1.5 font-medium font-sans">
                I am interested in
              </label>
              <select
                id="interest"
                name="interest"
                required
                value={formData.interest}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="" disabled>
                  Select one
                </option>
                <option value="Free scan">Free scan</option>
                <option value="One report">One report</option>
                <option value="The sample">The sample</option>
                <option value="A call">A call</option>
                <option value="Something else">Something else</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm text-ink mb-1.5 font-medium font-sans">
                Message (optional)
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                className={`${inputClass} resize-none`}
              />
            </div>

            {status === 'error' && (
              <p className="text-red-600 text-sm">
                Something went wrong. Please try again, or write to us at the address above.
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="button-dark w-full disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {status === 'submitting' ? 'Sending...' : 'Send'}
            </button>
          </form>
        )}
      </div>
    </Section>
  );
};

export default Contact;

import React, { useState } from 'react';
import { motion } from 'framer-motion';

const FORMSPREE_ID = 'xdaqvdpw';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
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
    'w-full px-4 py-3 bg-white border border-border rounded text-ink placeholder-text-muted focus:outline-none focus:border-green focus:ring-1 focus:ring-green/30 transition-all text-sm';

  return (
    <section id="contact" className="py-20 md:py-28 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="max-w-md mx-auto"
      >
        <h2 className="text-2xl md:text-3xl font-serif mb-3 text-center">
          Request a free scan
        </h2>
        <p className="text-sm text-text-muted mb-10 leading-relaxed max-w-sm mx-auto text-center">
          Tell us the property and the company. We reply within two working days
          with a count of what its reports hold.
        </p>

        {status === 'success' ? (
          <div className="border border-green/30 rounded p-8 bg-green/5">
            <p className="text-green text-base font-medium">
              Got it. We will reply within two business days.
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
                <option value="The example">The example</option>
                <option value="A call">A call</option>
                <option value="Something else">Something else</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm text-ink mb-1.5 font-medium font-sans">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                value={formData.message}
                onChange={handleChange}
                rows="4"
                className={`${inputClass} resize-none`}
              />
            </div>

            {status === 'error' && (
              <p className="text-red-600 text-sm">
                Something went wrong. Please try again.
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full px-8 py-3 bg-green hover:bg-green-dark text-white font-semibold rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm mt-2"
            >
              {status === 'submitting' ? 'Sending...' : 'Request a free scan'}
            </button>
          </form>
        )}
      </motion.div>
    </section>
  );
};

export default Contact;

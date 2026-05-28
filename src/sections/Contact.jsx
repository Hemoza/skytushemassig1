import { motion } from 'framer-motion';
import { FiMail, FiSend } from 'react-icons/fi';
import Button from '../components/Button.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import useContactForm from '../hooks/useContactForm.js';
import { profile } from '../data/profile.js';

export default function Contact() {
  const { values, errors, status, handleChange, handleSubmit } = useContactForm();

  return (
    <section id="contact" className="section-spacing bg-white dark:bg-slate-950">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Contact"
          title="Have a product idea or role in mind?"
          description="Send a note and I will get back with a practical next step."
        />

        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel rounded-3xl p-6 sm:p-8"
          >
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-slate-950 text-neon dark:bg-white/10">
              <FiMail aria-hidden="true" />
            </div>
            <h3 className="mt-6 font-display text-2xl font-bold text-slate-950 dark:text-white">Let's build something sharp.</h3>
            <p className="mt-4 text-slate-600 dark:text-slate-300">
              I am open to freelance projects, contract work, and collaborative product builds.
            </p>
            <a className="mt-6 block font-semibold text-neon" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="mt-8 flex gap-3">
              {profile.socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/70 text-slate-700 transition hover:-translate-y-1 hover:border-neon hover:text-neon dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                >
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </div>
          </motion.aside>

          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="glass-panel rounded-3xl p-6 sm:p-8"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" name="name" value={values.name} error={errors.name} onChange={handleChange} />
              <Field label="Email" name="email" type="email" value={values.email} error={errors.email} onChange={handleChange} />
            </div>
            <Field label="Subject" name="subject" value={values.subject} onChange={handleChange} className="mt-5" />
            <Field
              label="Message"
              name="message"
              value={values.message}
              error={errors.message}
              onChange={handleChange}
              className="mt-5"
              multiline
            />

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button as="button" type="submit" disabled={status === 'sending'} className="disabled:cursor-not-allowed disabled:opacity-70">
                <FiSend aria-hidden="true" />
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </Button>
              <p className="text-sm text-slate-500 dark:text-slate-400" role="status">
                {status === 'success' && 'Message sent successfully.'}
                {status === 'error' && 'Something went wrong. Please try again.'}
                {status === 'configured' && 'Add EmailJS keys in .env to send messages.'}
              </p>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = 'text', value, error, onChange, multiline = false, className = '' }) {
  const id = `contact-${name}`;
  const inputClass =
    'focus-ring mt-2 w-full rounded-2xl border border-slate-200 bg-white/75 px-4 py-3 text-slate-950 placeholder:text-slate-400 transition focus:border-neon dark:border-white/10 dark:bg-white/5 dark:text-white';

  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm font-semibold text-slate-700 dark:text-slate-200">
        {label}
      </label>
      {multiline ? (
        <textarea id={id} name={name} rows="6" value={value} onChange={onChange} className={inputClass} />
      ) : (
        <input id={id} name={name} type={type} value={value} onChange={onChange} className={inputClass} />
      )}
      {error && <p className="mt-2 text-sm font-medium text-coral">{error}</p>}
    </div>
  );
}

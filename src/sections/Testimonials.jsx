import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading.jsx';
import { testimonials } from '../data/profile.js';

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="section-spacing bg-mist dark:bg-slate-900"
      aria-labelledby="testimonials-heading"
    >
      <div className="container-shell">
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by product-minded collaborators"
          description="A few words from people who care about quality, momentum, and the small details."
        />
        <h2 id="testimonials-heading" className="sr-only">
          Testimonials
        </h2>

        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.figure
              key={testimonial.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="glass-panel rounded-3xl p-6"
            >
              <blockquote className="text-slate-600 dark:text-slate-300">"{testimonial.quote}"</blockquote>
              <figcaption className="mt-6">
                <p className="font-semibold text-slate-950 dark:text-white">{testimonial.name}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{testimonial.role}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "Gallop cut our SOP rollout time from weeks to days. Branch managers finally have clarity on what needs to be done, and HQ gets proof instantly.",
    name: "Afiq Rahman",
    role: "Head of Operations, Serai Group",
  },
  {
    quote:
      "Audits used to be a nightmare. With Gallop, we export digital evidence in minutes and regulators can see our compliance streak with confidence.",
    name: "Nurul Hazwani",
    role: "Compliance Lead, FinServe Malaysia",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-purple/5 py-20">
      <div className="mx-auto max-w-5xl px-6">
        <motion.h2
          className="section-title text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Teams trust Gallop to keep operations on track
        </motion.h2>
        <p className="section-subtitle text-center">
          Hear how Malaysian brands deliver consistent customer experiences with Gallop.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <motion.blockquote
              key={testimonial.name}
              className="h-full rounded-3xl border border-purple/10 bg-white p-8 shadow-sm"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <p className="text-lg text-navy">“{testimonial.quote}”</p>
              <footer className="mt-6 text-sm font-semibold text-purple">
                {testimonial.name} · <span className="font-normal text-grey">{testimonial.role}</span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

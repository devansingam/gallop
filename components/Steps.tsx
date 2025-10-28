import { motion } from "framer-motion";

const steps = [
  {
    title: "Map your SOPs",
    description:
      "Digitise every checklist, approval chain, and compliance policy so frontline teams always have the latest version.",
  },
  {
    title: "Automate accountability",
    description:
      "Assign owners, due dates, and escalation rules to make sure tasks never fall through the cracks again.",
  },
  {
    title: "Monitor outcomes",
    description:
      "Visualise performance, spot gaps instantly, and export audit trails for regulators in just a few clicks.",
  },
];

export default function Steps() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          SOP execution without the chaos
        </motion.h2>
        <p className="section-subtitle">
          Gallop connects HQ planning to on-the-ground execution with a clear, auditable trail of every action taken.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              className="rounded-3xl border border-purple/10 bg-purple/5 p-6 text-left"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-purple/10 text-lg font-semibold text-purple">
                {index + 1}
              </div>
              <h3 className="mb-2 text-xl font-semibold text-navy">{step.title}</h3>
              <p className="text-grey">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

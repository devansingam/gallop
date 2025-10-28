import { motion } from "framer-motion";

const industries = [
  {
    name: "Retail chains",
    description: "Roll out nationwide SOPs with certainty and measure branch-level compliance in real time.",
  },
  {
    name: "Food & beverage",
    description: "Keep kitchens audit-ready with digital hygiene logs, opening checklists, and temperature tracking.",
  },
  {
    name: "Financial services",
    description: "Protect customers with standardised onboarding, KYC, and risk processes that never skip a step.",
  },
  {
    name: "Logistics & warehousing",
    description: "Ensure every parcel and pallet follows documented procedures—no more missing proof-of-handovers.",
  },
];

export default function Industries() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <motion.h2
          className="section-title text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Built for operations teams that can't afford mistakes
        </motion.h2>
        <p className="section-subtitle text-center">
          Gallop adapts to your industry with configurable workflows, digital forms, and evidence capture.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.name}
              className="rounded-3xl border border-purple/10 bg-gradient-to-br from-white to-purple/5 p-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h3 className="mb-3 text-2xl font-semibold text-navy">{industry.name}</h3>
              <p className="text-grey">{industry.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

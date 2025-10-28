import { motion } from "framer-motion";
import Link from "next/link";

const plans = [
  {
    name: "Growth",
    price: "RM1,499/mo",
    description: "For multi-location teams getting started with SOP digitisation.",
    features: ["Up to 50 users", "Unlimited workflows", "Email & WhatsApp nudges", "Dedicated success manager"],
  },
  {
    name: "Scale",
    price: "Talk to us",
    description: "For enterprises needing advanced controls and integrations.",
    features: [
      "Unlimited users",
      "Advanced permissions",
      "API & data exports",
      "24/7 priority support",
    ],
    highlight: true,
  },
];

export default function Pricing() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Pricing that scales with your ambition
        </motion.h2>
        <p className="section-subtitle">
          Simple plans with concierge onboarding. Talk to us for customised enterprise deployments.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              className={`rounded-3xl border p-8 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${
                plan.highlight
                  ? "border-purple bg-purple/5"
                  : "border-grey/20 bg-white"
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <h3 className="text-2xl font-semibold text-navy">{plan.name}</h3>
              <p className="mt-3 text-3xl font-bold text-purple">{plan.price}</p>
              <p className="mt-2 text-grey">{plan.description}</p>
              <ul className="mt-6 space-y-3 text-sm text-grey">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <span className="text-teal">✔</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/demo"
                className={`mt-8 inline-flex w-full items-center justify-center rounded-2xl px-4 py-3 text-center font-semibold transition ${
                  plan.highlight
                    ? "bg-purple text-white hover:bg-purple/90"
                    : "border border-purple text-purple hover:bg-purple hover:text-white"
                }`}
              >
                Talk to sales
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";

const features = [
  {
    title: "Real-time dashboards",
    description: "Track completion, overdue tasks, and compliance breaches as they happen across every branch.",
    icon: "📊",
  },
  {
    title: "Automated reminders",
    description: "Send nudges on WhatsApp, email, or SMS so teams never forget critical SOP steps.",
    icon: "🔔",
  },
  {
    title: "Digital evidence locker",
    description: "Capture photos, notes, and signatures to create a complete audit trail that regulators trust.",
    icon: "🗂️",
  },
  {
    title: "Offline friendly",
    description: "Keep operations moving even with low connectivity—data syncs securely once teams are back online.",
    icon: "📶",
  },
];

export default function Features() {
  return (
    <section className="bg-navy py-20 text-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <motion.h2
            className="section-title text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Everything you need to operationalise SOPs
          </motion.h2>
          <p className="section-subtitle text-white/70">
            From HQ to the field, Gallop keeps every action accountable and measurable.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="mb-4 text-3xl">{feature.icon}</div>
              <h3 className="mb-3 text-2xl font-semibold" style={{ fontFamily: "Poppins, sans-serif" }}>
                {feature.title}
              </h3>
              <p className="text-white/70">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

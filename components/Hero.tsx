import Link from "next/link";
import { motion } from "framer-motion";
import { BrandTokens } from "../styles/BrandTokens";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-teal to-deepTeal text-white">
      <div className="absolute inset-0">
        <motion.div
          className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ repeat: Infinity, duration: 8 }}
        />
        <motion.div
          className="absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-white/5 blur-2xl"
          animate={{ opacity: [0.2, 0.5, 0.2], scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 10 }}
        />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 py-24 text-center md:flex-row md:text-left">
        <motion.div
          className="flex-1 space-y-6"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex items-center rounded-full bg-white/20 px-4 py-1 text-sm font-medium uppercase tracking-wide">
            Trusted by regulated teams across Malaysia
          </span>
          <h1
            className="text-4xl font-semibold leading-tight text-white md:text-5xl"
            style={{ fontFamily: BrandTokens.fonts.heading }}
          >
            Turn SOPs into Daily Action with Gallop
          </h1>
          <p className="text-lg text-white/80 md:text-xl">
            Gallop keeps your operations accountable, compliant, and audit-ready with real-time workflows that align every
            frontline action to your SOPs.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <Link
              href="/demo"
              className="inline-flex items-center justify-center rounded-2xl bg-white px-6 py-3 font-semibold text-purple shadow-lg transition hover:shadow-xl"
            >
              Book a live demo
            </Link>
            <a
              href="https://www.gallop.my/Gallop-Deck.pdf"
              className="inline-flex items-center justify-center rounded-2xl border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Download company deck
            </a>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-left text-sm text-white/70 md:justify-start">
            {[
              { label: "SOP Compliance", value: "98% completion" },
              { label: "Teams Powered", value: "40+ branches" },
              { label: "Time to Launch", value: "< 2 weeks" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-medium text-white/80">{stat.value}</p>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="flex-1"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <div className="relative mx-auto max-w-md overflow-hidden rounded-3xl bg-white/10 p-6 backdrop-blur">
            <div className="rounded-3xl bg-white/90 p-6 text-left text-navy shadow-xl">
              <h3 className="mb-3 text-xl font-semibold" style={{ fontFamily: BrandTokens.fonts.heading }}>
                Workflow in motion
              </h3>
              <p className="text-sm text-grey">
                Assign steps, monitor compliance, and notify teams instantly when SOPs change. Gallop turns paper manuals into
                digital, trackable actions.
              </p>
              <div className="mt-6 space-y-3">
                {["Branch Opening Checklist", "Daily Cash Audit", "Safety Rounds"].map((item, index) => (
                  <motion.div
                    key={item}
                    className="flex items-center justify-between rounded-2xl bg-purple/10 px-4 py-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.2 }}
                  >
                    <span className="font-medium text-purple">{item}</span>
                    <span className="text-xs font-semibold uppercase text-teal">On Track</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

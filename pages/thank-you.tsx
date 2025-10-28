import Link from "next/link";
import { motion } from "framer-motion";
import SeoHead from "../components/SeoHead";

export default function ThankYouPage() {
  return (
    <>
      <SeoHead
        title="Thanks for reaching out to Gallop"
        description="We received your request and will schedule your Gallop walkthrough soon."
        url="https://www.gallop.my/thank-you"
      />
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-teal/10 to-purple/10 px-6 py-20">
        <motion.div
          className="max-w-xl rounded-3xl bg-white p-10 text-center shadow-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-semibold text-navy" style={{ fontFamily: "Poppins, sans-serif" }}>
            Thank you!
          </h1>
          <p className="mt-4 text-lg text-grey">
            We've received your request. A Gallop specialist will reach out within one business day to schedule your demo.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center justify-center rounded-2xl bg-purple px-6 py-3 font-semibold text-white transition hover:bg-purple/90"
          >
            Back to homepage
          </Link>
        </motion.div>
      </div>
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import DemoForm from "../components/DemoForm";
import SeoHead from "../components/SeoHead";

export default function DemoPage() {
  return (
    <>
      <SeoHead
        title="Book a Gallop demo"
        description="See how Gallop keeps your SOPs compliant and teams accountable in real time."
        url="https://www.gallop.my/demo"
      />
      <div className="min-h-screen bg-gradient-to-br from-purple/5 to-white py-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 md:flex-row md:items-center">
          <motion.div
            className="flex-1 space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/" className="text-sm font-semibold text-purple hover:text-teal">
              ← Back to homepage
            </Link>
            <h1 className="text-4xl font-semibold text-navy md:text-5xl" style={{ fontFamily: "Poppins, sans-serif" }}>
              Let's create SOP clarity for your teams
            </h1>
            <p className="text-lg text-grey">
              Share your details and we'll set up a personalised walkthrough to show how Gallop fits into your operations.
            </p>
            <div className="relative mt-8 hidden md:block">
              <div className="relative overflow-hidden rounded-3xl bg-white p-6 shadow-lg">
                <Image
                  src="/illustrations/hero.svg"
                  alt="Gallop platform illustration"
                  width={480}
                  height={360}
                  className="w-full object-contain"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            className="flex-1 rounded-3xl bg-white p-8 shadow-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="mb-6 text-2xl font-semibold text-navy">Request your Gallop demo</h2>
            <DemoForm />
          </motion.div>
        </div>
      </div>
    </>
  );
}

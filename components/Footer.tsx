import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-navy py-12 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-3">
          <h3 className="text-2xl font-semibold" style={{ fontFamily: "Poppins, sans-serif" }}>
            Gallop
          </h3>
          <p className="max-w-md text-sm text-white/70">
            We help regulated teams transform SOP manuals into daily, trackable action. Based in Kuala Lumpur, serving teams
            across Southeast Asia.
          </p>
        </div>
        <div className="flex flex-col gap-3 text-sm text-white/70 md:text-right">
          <Link href="/demo" className="hover:text-teal">
            Request a demo
          </Link>
          <a href="mailto:hello@gallop.my" className="hover:text-teal">
            hello@gallop.my
          </a>
          <p>© {new Date().getFullYear()} Gallop Technologies Sdn Bhd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

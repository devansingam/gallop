import { FormEvent, useState } from "react";

interface FormState {
  name: string;
  email: string;
  company: string;
  teamSize: string;
  message: string;
}

const initialState: FormState = {
  name: "",
  email: "",
  company: "",
  teamSize: "",
  message: "",
};

export default function DemoForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setError(null);

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Unable to submit form");
      }

      setStatus("success");
      setForm(initialState);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col text-sm font-medium text-navy">
          Full name
          <input
            required
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            className="mt-1 rounded-2xl border border-grey/30 px-4 py-3 text-grey focus:border-purple focus:outline-none"
            placeholder="Afiq Rahman"
            type="text"
          />
        </label>
        <label className="flex flex-col text-sm font-medium text-navy">
          Work email
          <input
            required
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            className="mt-1 rounded-2xl border border-grey/30 px-4 py-3 text-grey focus:border-purple focus:outline-none"
            placeholder="afiq@gallop.my"
            type="email"
          />
        </label>
      </div>
      <label className="flex flex-col text-sm font-medium text-navy">
        Company
        <input
          required
          value={form.company}
          onChange={(event) => setForm({ ...form, company: event.target.value })}
          className="mt-1 rounded-2xl border border-grey/30 px-4 py-3 text-grey focus:border-purple focus:outline-none"
          placeholder="Serai Group"
          type="text"
        />
      </label>
      <label className="flex flex-col text-sm font-medium text-navy">
        Team size
        <select
          required
          value={form.teamSize}
          onChange={(event) => setForm({ ...form, teamSize: event.target.value })}
          className="mt-1 rounded-2xl border border-grey/30 px-4 py-3 text-grey focus:border-purple focus:outline-none"
        >
          <option value="">Select</option>
          <option value="1-50">1-50</option>
          <option value="51-200">51-200</option>
          <option value="201-500">201-500</option>
          <option value="500+">500+</option>
        </select>
      </label>
      <label className="flex flex-col text-sm font-medium text-navy">
        What should we know?
        <textarea
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
          className="mt-1 min-h-[120px] rounded-2xl border border-grey/30 px-4 py-3 text-grey focus:border-purple focus:outline-none"
          placeholder="We need to digitise branch opening checklists across 30 locations."
        />
      </label>
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-2xl bg-purple px-6 py-3 font-semibold text-white transition hover:bg-purple/90 disabled:cursor-not-allowed disabled:bg-purple/60"
      >
        {status === "loading" ? "Submitting…" : "Submit request"}
      </button>
      {status === "success" && <p className="text-sm text-teal">Thanks! We'll be in touch soon.</p>}
      {status === "error" && error && <p className="text-sm text-red-500">{error}</p>}
    </form>
  );
}

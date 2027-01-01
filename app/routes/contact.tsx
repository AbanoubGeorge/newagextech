import { useState } from "react";
import Reveal from "~/components/Reveal";
import type { Route } from "./+types/contact";

export function meta({ matches }: Route.MetaArgs) {
  return [
    ...matches.flatMap((m) => m?.meta ?? []),
    { title: "Contact | New A.G.E X Tech" },
    {
      name: "description",
      content:
        "Start a project with New A.G.E X Tech — tell me what you're building and how I'd ship it.",
    },
    { tagName: "link", rel: "canonical", href: "https://newagextech.com/contact" },
  ];
}

const PROJECT_TYPES = [
  { value: "web-app", label: "Web app" },
  { value: "api", label: "API / integration" },
  { value: "mobile", label: "Mobile app" },
  { value: "consulting", label: "Consulting" },
  { value: "other", label: "Other" },
];

const BUDGETS = [
  { value: "under-5k", label: "Under $5k" },
  { value: "5k-15k", label: "$5k – $15k" },
  { value: "15k-50k", label: "$15k – $50k" },
  { value: "50k-plus", label: "$50k+" },
  { value: "not-sure", label: "Not sure yet" },
];

const TIMELINES = [
  { value: "asap", label: "ASAP" },
  { value: "1-3-months", label: "1–3 months" },
  { value: "3-6-months", label: "3–6 months" },
  { value: "flexible", label: "Flexible" },
];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const form = e.currentTarget; // capture before await

  setStatus("sending");
  setError("");

  const data = new FormData(form);
  const payload = {
    name: data.get("name"),
    email: data.get("email"),
    company: data.get("company") || null,
    projectType: data.get("projectType") || null,
    budget: data.get("budget") || null,
    timeline: data.get("timeline") || null,
    message: data.get("message"),
  };

  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || "Something went wrong");
    }

    form.reset();          // reset before unmount
    setStatus("sent");
  } catch (err) {
    setStatus("error");
    setError(err instanceof Error ? err.message : "Something went wrong");
  }
}

  return (
    <main className="max-w-2xl mx-auto px-6 py-16">
      <Reveal>
        <h1 className="text-4xl font-bold tracking-tight">Start a project</h1>
        <p className="text-gray-400 mt-2">
          Tell me what you're building — I'll tell you how I'd ship it.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        {status === "sent" ? (
          <div className="mt-12 rounded-2xl border border-green-400/30 bg-green-400/5 p-8 text-center">
            <h2 className="text-xl font-semibold text-green-400 mb-2">
              Message received
            </h2>
            <p className="text-gray-400">
              Thanks — I'll get back to you within a couple of business days.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="mt-12 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block font-mono text-xs text-gray-400 mb-1.5">
                  Name *
                </label>
                <input
                  name="name"
                  required
                  className="w-full rounded-lg border border-white/10 bg-[#0e141b] px-3 py-2.5 text-sm text-gray-100 focus:border-teal-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-mono text-xs text-gray-400 mb-1.5">
                  Email *
                </label>
                <input
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-lg border border-white/10 bg-[#0e141b] px-3 py-2.5 text-sm text-gray-100 focus:border-teal-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs text-gray-400 mb-1.5">
                Company
              </label>
              <input
                name="company"
                className="w-full rounded-lg border border-white/10 bg-[#0e141b] px-3 py-2.5 text-sm text-gray-100 focus:border-teal-400 focus:outline-none"
              />
            </div>

            <div className="grid sm:grid-cols-3 gap-5">
              <div>
                <label className="block font-mono text-xs text-gray-400 mb-1.5">
                  Project type
                </label>
                <select
                  name="projectType"
                  className="w-full rounded-lg border border-white/10 bg-[#0e141b] px-3 py-2.5 text-sm text-gray-100 focus:border-teal-400 focus:outline-none"
                >
                  <option value="">Select…</option>
                  {PROJECT_TYPES.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-mono text-xs text-gray-400 mb-1.5">
                  Budget
                </label>
                <select
                  name="budget"
                  className="w-full rounded-lg border border-white/10 bg-[#0e141b] px-3 py-2.5 text-sm text-gray-100 focus:border-teal-400 focus:outline-none"
                >
                  <option value="">Select…</option>
                  {BUDGETS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-mono text-xs text-gray-400 mb-1.5">
                  Timeline
                </label>
                <select
                  name="timeline"
                  className="w-full rounded-lg border border-white/10 bg-[#0e141b] px-3 py-2.5 text-sm text-gray-100 focus:border-teal-400 focus:outline-none"
                >
                  <option value="">Select…</option>
                  {TIMELINES.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block font-mono text-xs text-gray-400 mb-1.5">
                What are you building? *
              </label>
              <textarea
                name="message"
                required
                rows={6}
                className="w-full rounded-lg border border-white/10 bg-[#0e141b] px-3 py-2.5 text-sm text-gray-100 focus:border-teal-400 focus:outline-none"
                placeholder="A few sentences about the problem, the users, and what success looks like."
              />
            </div>

            {status === "error" && (
              <p className="text-sm text-red-400">{error}</p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="font-mono text-sm px-6 py-3 rounded-lg bg-teal-400 text-[#04211c] font-semibold hover:shadow-[0_8px_30px_rgba(45,212,191,0.35)] transition disabled:opacity-50"
            >
              {status === "sending" ? "Sending…" : "Send message →"}
            </button>
          </form>
        )}
      </Reveal>
    </main>
  );
}
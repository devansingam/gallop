import type { NextApiRequest, NextApiResponse } from "next";

interface LeadPayload {
  name: string;
  email: string;
  company: string;
  teamSize: string;
  message?: string;
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, company, teamSize, message } = req.body as LeadPayload;

  if (!name || !email || !company || !teamSize) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  // In production you would push this to your CRM, Slack, or email provider.
  // For now we simply log to stdout so Vercel captures it.
  console.info("New Gallop lead", { name, email, company, teamSize, message });

  return res.status(200).json({ success: true });
}

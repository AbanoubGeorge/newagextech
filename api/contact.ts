import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Resend } from "resend";
import { z } from "zod";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL_POOLED ?? process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

const schema = z.object({
  name: z.string().min(1).max(200),
  email: z.string().email(),
  company: z.string().max(200).nullable().optional(),
  projectType: z.string().max(50).nullable().optional(),
  budget: z.string().max(50).nullable().optional(),
  timeline: z.string().max(50).nullable().optional(),
  message: z.string().min(10).max(5000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return Response.json(
        { error: "Invalid input", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const submission = await prisma.contactSubmission.create({
      data: parsed.data,
    });

    // Send notification email — failure here must not break the form
    if (resend && process.env.CONTACT_TO && process.env.CONTACT_FROM) {
      try {
        const { error } = await resend.emails.send({
          from: process.env.CONTACT_FROM,
          to: process.env.CONTACT_TO,
          replyTo: parsed.data.email,
          subject: `New project inquiry from ${parsed.data.name}`,
          text: [
            `Name: ${parsed.data.name}`,
            `Email: ${parsed.data.email}`,
            `Company: ${parsed.data.company ?? "—"}`,
            `Project type: ${parsed.data.projectType ?? "—"}`,
            `Budget: ${parsed.data.budget ?? "—"}`,
            `Timeline: ${parsed.data.timeline ?? "—"}`,
            "",
            parsed.data.message,
          ].join("\n"),
        });

        if (error) {
          console.error("Resend error:", error);
        }
      } catch (emailError) {
        console.error("Email send failed:", emailError);
      }
    }

    return Response.json({ ok: true, id: submission.id }, { status: 201 });
  } catch (error) {
    console.error("Contact submission error:", error);
    return Response.json({ error: "Failed to save submission" }, { status: 500 });
  }
}

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "https://newagextech.com",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
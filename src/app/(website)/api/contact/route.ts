import { NextResponse } from "next/server";
import { emailService } from "@/lib/email-service";

const LIMITS = {
  firstName: 100,
  lastName: 100,
  email: 200,
  phone: 30,
  company: 200,
  subject: 100,
  message: 5000,
} as const;

const SUBJECTS: Record<string, string> = {
  membership: "Membership Inquiry",
  events: "Events & Conferences",
  training: "Training Programs",
  policy: "Policy Advocacy",
  media: "Media & Press",
  technical: "Technical Support",
  other: "Other",
};

const MIN_SCORE = 0.5;

async function verifyRecaptcha(token: string): Promise<boolean> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) {
    // Allow local development without keys; never skip in production.
    if (process.env.NODE_ENV !== "production") return true;
    console.error("RECAPTCHA_SECRET_KEY is not set");
    return false;
  }
  if (!token) return false;
  try {
    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token }),
    });
    const data = await res.json();
    return (
      data.success === true &&
      data.action === "contact" &&
      typeof data.score === "number" &&
      data.score >= MIN_SCORE
    );
  } catch (error) {
    console.error("reCAPTCHA verification failed:", error);
    return false;
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill this hidden field. Pretend success.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ success: true });
  }

  const recaptchaToken =
    typeof body.recaptchaToken === "string" ? body.recaptchaToken : "";
  if (!(await verifyRecaptcha(recaptchaToken))) {
    return NextResponse.json(
      { error: "Security check failed. Please refresh and try again." },
      { status: 400 }
    );
  }

  const get = (key: keyof typeof LIMITS) =>
    typeof body[key] === "string"
      ? (body[key] as string).trim().slice(0, LIMITS[key])
      : "";

  const firstName = get("firstName");
  const lastName = get("lastName");
  const email = get("email");
  const phone = get("phone");
  const company = get("company");
  const subjectKey = get("subject");
  const message = get("message");

  if (!firstName || !lastName || !email || !subjectKey || !message) {
    return NextResponse.json(
      { error: "Please fill in all required fields." },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const sent = await emailService.sendContactMessage({
    firstName,
    lastName,
    email,
    phone,
    company,
    subject: SUBJECTS[subjectKey] || subjectKey,
    message,
  });

  if (!sent) {
    return NextResponse.json(
      { error: "We could not send your message. Please try again later." },
      { status: 500 }
    );
  }
  return NextResponse.json({ success: true });
}

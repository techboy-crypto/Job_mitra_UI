"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";
import {
  Button,
  FormField,
  Input,
  Select,
  Textarea,
} from "@/components/ui";
import { usePortalState } from "@/context/PortalStateContext";

export function ContactFormClient() {
  const { showToast } = usePortalState();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("General Support");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 15) {
      nextErrors.message = "Please enter at least 15 characters describing your query.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
    showToast(
      `Support inquiry noted under "${topic}" (frontend demo preview).`,
      "success"
    );
  };

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-8">
      <h2 className="font-heading text-xl font-bold text-slate-900">
        Send Us a Message
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Questions about job applications, employer verification, GST billing, or
        campus partnerships? Reach out below.
      </p>

      {submitted && (
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3.5 text-xs font-medium text-emerald-900 sm:text-sm">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          <span>
            Thank you! Your message preview was logged under <strong>{topic}</strong>.
            Live ticket routing will connect via Django REST in the backend phase.
          </span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            label="Full Name"
            htmlFor="contact-name"
            error={errors.name}
            required
          >
            <Input
              id="contact-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Aarav Mehta"
              hasError={Boolean(errors.name)}
            />
          </FormField>

          <FormField
            label="Email Address"
            htmlFor="contact-email"
            error={errors.email}
            required
          >
            <Input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.in"
              hasError={Boolean(errors.email)}
              leftIcon={<Mail className="h-4 w-4" />}
            />
          </FormField>
        </div>

        <FormField label="Inquiry Category" htmlFor="contact-topic" required>
          <Select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          >
            <option value="General Support">General Support</option>
            <option value="Job Seeker Account & Resume Help">
              Job Seeker Account &amp; Resume Help
            </option>
            <option value="Employer Verification & Hiring Plans">
              Employer Verification &amp; Hiring Plans
            </option>
            <option value="Report Suspicious Job Listing">
              Report Suspicious Job Listing
            </option>
            <option value="Campus Placement Partnerships">
              Campus Placement Partnerships
            </option>
          </Select>
        </FormField>

        <FormField
          label="How Can We Help?"
          htmlFor="contact-message"
          error={errors.message}
          required
        >
          <Textarea
            id="contact-message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Include any relevant job code (e.g., JM-2401), company name, or question details..."
            hasError={Boolean(errors.message)}
          />
        </FormField>

        <Button type="submit" variant="primary" size="lg" pill>
          <Send className="h-4 w-4" />
          Send Demo Message
        </Button>
      </form>
    </div>
  );
}

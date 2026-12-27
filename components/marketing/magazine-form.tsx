"use client";

import * as React from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Copy, Mail, Send } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FieldError } from "@/components/ui/field-error";
import { trackEvent } from "@/components/consent/consent-scripts";
import { magazineSchema, type MagazineValues } from "@/lib/validations";

/** Requests go to this inbox from the reader's own email, like the contact form. The PDF is sent by reply. */
const TO = "mbag@zahkpo.com";

function compose(v: MagazineValues) {
  return {
    subject: `PRACTICE / NEXT - copy for ${v.name}, ${v.firm}`,
    body: [
      "Please send me a free copy of PRACTICE / NEXT.",
      "",
      `Name: ${v.name}`,
      `Practice: ${v.firm}`,
      `Email: ${v.email}`,
      `Next issue and occasional notes: ${v.updates ? "Yes please" : "No thanks, just this copy"}`,
      "Sent from zahkpo.com/practice-next",
    ].join("\n"),
  };
}

export function MagazineForm() {
  const [sent, setSent] = React.useState<{ subject: string; body: string } | null>(null);
  const [copied, setCopied] = React.useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MagazineValues>({
    resolver: zodResolver(magazineSchema),
    defaultValues: { name: "", firm: "", email: "", updates: false, website: "" },
  });

  function onSubmit(values: MagazineValues) {
    if (values.website) return; // honeypot
    const mail = compose(values);
    trackEvent("generate_lead", { form: "practice_next" });
    setSent(mail);
    window.location.assign(`mailto:${TO}?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(mail.body)}`);
  }

  if (sent) {
    const su = encodeURIComponent(sent.subject);
    const body = encodeURIComponent(sent.body);
    return (
      <div role="status">
        <Mail className="size-6 text-[#2f8a57]" aria-hidden="true" />
        <h3 className="mt-3 font-serif text-2xl font-medium text-foreground">Your email is ready. Just press Send.</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          We will reply with the PDF within one working day.
        </p>
        <p className="mt-5 text-sm font-semibold text-foreground">Nothing opened? Send it this way:</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button asChild variant="secondary" size="sm">
            <a href={`https://outlook.office.com/mail/deeplink/compose?to=${TO}&subject=${su}&body=${body}`} target="_blank" rel="noreferrer">
              Outlook
            </a>
          </Button>
          <Button asChild variant="secondary" size="sm">
            <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${TO}&su=${su}&body=${body}`} target="_blank" rel="noreferrer">
              Gmail
            </a>
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(`To: ${TO}\nSubject: ${sent.subject}\n\n${sent.body}`);
                setCopied(true);
              } catch {
                setCopied(false);
              }
            }}
          >
            {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
            {copied ? "Copied" : "Copy the request"}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      {(
        [
          ["name", "Your name", "text", "name"],
          ["firm", "Your practice", "text", "organization"],
          ["email", "Email", "email", "email"],
        ] as const
      ).map(([id, label, type, autoComplete]) => (
        <div key={id} className="space-y-1.5">
          <Label htmlFor={`pn-${id}`}>{label}</Label>
          <Input
            id={`pn-${id}`}
            type={type}
            autoComplete={autoComplete}
            invalid={!!errors[id]}
            aria-describedby={errors[id] ? `pn-${id}-error` : undefined}
            {...register(id)}
          />
          <FieldError id={`pn-${id}-error`}>{errors[id]?.message}</FieldError>
        </div>
      ))}

      <div className="flex items-start gap-3">
        <input
          id="pn-updates"
          type="checkbox"
          className="mt-1 size-4 shrink-0 rounded border-input accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          {...register("updates")}
        />
        <Label htmlFor="pn-updates" className="font-normal leading-relaxed text-muted-foreground">
          Send me the next issue and the occasional useful note too. (Optional. You can stop any time.)
        </Label>
      </div>

      {/* Honeypot field - hidden from users, catches bots */}
      <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" {...register("website")} />

      <Button type="submit" size="lg" className="w-full">
        <Send className="size-4" aria-hidden="true" />
        Send me a copy
      </Button>
      <p className="text-xs leading-relaxed text-muted-foreground">
        This opens your email app with the request written for you. We use your details to send the magazine, as set out
        in our{" "}
        <Link href="/privacy" className="text-primary underline underline-offset-4">
          privacy notice
        </Link>
        .
      </p>
    </form>
  );
}

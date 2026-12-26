import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";

const description = "Questions about a TIMEPRO smartwatch or an order? Send us a message.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — TIMEPRO" },
      { name: "description", content: description },
      { property: "og:title", content: "Contact Us — TIMEPRO" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Contact,
});

type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

function Contact() {
  const send = useServerFn(submitContact);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [failed, setFailed] = useState(false);
  const [sent, setSent] = useState(false);

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => {
      if (result.ok) setSent(true);
      else setFailed(true);
    },
    onError: () => setFailed(true),
  });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mutation.isPending) return;
    setFailed(false);
    const form = new FormData(e.currentTarget);
    const parsed = contactSchema.safeParse({
      name: String(form.get("name") ?? ""),
      email: String(form.get("email") ?? ""),
      subject: String(form.get("subject") ?? ""),
      message: String(form.get("message") ?? ""),
      trap: String(form.get("company") ?? ""),
    });
    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if ((key === "name" || key === "email" || key === "message") && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  }

  return (
    <div className="relative overflow-hidden">
      <div className="animate-glow-pulse pointer-events-none absolute -right-40 top-10 size-[30rem] rounded-full bg-primary/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:px-8 lg:py-24">
        <div>
          <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">Contact Us</p>
          <h1 className="animate-fade-up mt-3 text-4xl font-bold leading-tight sm:text-6xl" style={{ animationDelay: "100ms" }}>
            Let's <span className="text-gradient-primary">talk.</span>
          </h1>
          <p className="animate-fade-up mt-6 max-w-md text-lg leading-relaxed text-muted-foreground" style={{ animationDelay: "200ms" }}>
            Have a question about a watch, an order or which model suits you? Send us a message and we'll reply by email.
          </p>
        </div>

        <div className="animate-fade-up rounded-3xl border border-border bg-card p-6 sm:p-8" style={{ animationDelay: "200ms" }}>
          {sent ? (
            <div className="py-10 text-center" role="status">
              <CheckCircle2 className="mx-auto size-14 text-primary-glow" />
              <h2 className="mt-5 text-2xl font-bold">Message sent</h2>
              <p className="mt-2 text-muted-foreground">Thank you. We've received your message.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" autoComplete="name" maxLength={100} aria-invalid={!!errors.name} className="h-11" />
                  {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" autoComplete="email" maxLength={200} aria-invalid={!!errors.email} className="h-11" />
                  {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject">Subject (optional)</Label>
                <Input id="subject" name="subject" maxLength={150} className="h-11" />
              </div>
              <div className="hidden" aria-hidden>
                <label htmlFor="company">Company</label>
                <input id="company" name="company" tabIndex={-1} autoComplete="off" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" name="message" rows={6} maxLength={3000} aria-invalid={!!errors.message} />
                {errors.message && <p className="text-sm text-destructive">{errors.message}</p>}
              </div>
              {failed && (
                <p role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm">
                  Your message could not be sent. Please try again.
                </p>
              )}
              <Button type="submit" variant="glow" size="xl" className="h-14 w-full" disabled={mutation.isPending}>
                {mutation.isPending ? <Loader2 className="animate-spin" /> : <Send />}
                {mutation.isPending ? "Sending…" : "Send message"}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: "Book a Table · The Coffee Concept, Jabalpur" },
      { name: "description", content: "Reserve your table at The Coffee Concept, Jabalpur. Online reservation in under a minute." },
      { property: "og:title", content: "Book a Table · The Coffee Concept" },
      { property: "og:description", content: "Reserve your table at Jabalpur's premium café." },
    ],
  }),
  component: BookPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z.string().trim().regex(/^[+0-9 -]{7,16}$/, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email").max(120).or(z.literal("")),
  date: z.string().min(1, "Pick a date"),
  time: z.string().min(1, "Pick a time"),
  guests: z.coerce.number().int().min(1).max(20),
  notes: z.string().max(400).optional().default(""),
});

function BookPage() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries(form.entries());
    const result = schema.safeParse(data);
    if (!result.success) {
      const errs: Record<string, string> = {};
      for (const issue of result.error.issues) {
        errs[issue.path[0] as string] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    // In a real build, post to server / send to WhatsApp.
    const phone = "919876543210";
    const msg = encodeURIComponent(
      `New reservation:\nName: ${result.data.name}\nPhone: ${result.data.phone}\nGuests: ${result.data.guests}\nDate: ${result.data.date} ${result.data.time}\nNotes: ${result.data.notes || "—"}`
    );
    window.open(`https://wa.me/${phone}?text=${msg}`, "_blank");
    setDone(true);
  }

  return (
    <>
      <section className="bg-[var(--espresso)] text-[var(--cream)]">
        <div className="container-page py-20 text-center md:py-28">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--gold)]">Reservations</p>
          <h1 className="mt-4 font-serif text-5xl md:text-7xl">Book a Table</h1>
          <p className="mx-auto mt-5 max-w-xl text-[var(--cream)]/70">
            Save your seat for a quiet espresso or a long brunch with friends. We'll confirm via WhatsApp.
          </p>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-card p-8 shadow-sm md:p-12">
          {done ? (
            <div className="text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[var(--accent)]" />
              <h2 className="mt-4 font-serif text-3xl">Reservation sent!</h2>
              <p className="mt-2 text-muted-foreground">We've opened WhatsApp so you can send your request. We'll confirm within a few minutes during opening hours.</p>
              <button onClick={() => setDone(false)} className="mt-6 rounded-full border border-foreground/20 px-5 py-2.5 text-sm font-medium hover:bg-foreground hover:text-background">
                Make another reservation
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" name="name" error={errors.name} placeholder="Aarav Sharma" required />
                <Field label="Phone" name="phone" error={errors.phone} placeholder="+91 98765 43210" required />
              </div>
              <Field label="Email (optional)" name="email" error={errors.email} placeholder="you@email.com" type="email" />
              <div className="grid gap-5 sm:grid-cols-3">
                <Field label="Date" name="date" type="date" error={errors.date} required />
                <Field label="Time" name="time" type="time" error={errors.time} required />
                <Field label="Guests" name="guests" type="number" defaultValue="2" min={1} max={20} error={errors.guests} required />
              </div>
              <div>
                <label className="text-sm font-medium">Special requests</label>
                <textarea
                  name="notes"
                  rows={4}
                  maxLength={400}
                  placeholder="Window seat, birthday, dietary needs…"
                  className="mt-1.5 w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none focus:border-[var(--accent)]"
                />
                {errors.notes && <p className="mt-1 text-xs text-destructive">{errors.notes}</p>}
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-[var(--espresso)] px-6 py-3.5 text-sm font-semibold text-[var(--cream)] transition hover:bg-[var(--espresso)]/90"
              >
                Reserve Table
              </button>
              <p className="text-center text-xs text-muted-foreground">
                For parties over 8, please call us at +91 98765 43210.
              </p>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

function Field({
  label, name, error, type = "text", ...rest
}: { label: string; name: string; error?: string; type?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <input
        name={name}
        type={type}
        {...rest}
        className="mt-1.5 w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none focus:border-[var(--accent)]"
      />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}

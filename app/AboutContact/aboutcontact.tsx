"use client";

import React, { useState } from "react";

export default function AboutContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<null | "idle" | "sending" | "success" | "error">(
    "idle"
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (res.ok) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
    setTimeout(() => setStatus("idle"), 3000);
  }

  return (
    <>
      <section className="border-t border-muted/30 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-3xl font-extrabold tracking-tight">About us</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              We help you stay consistent and reach your fitness goals with
              simple, effective plans and a supportive community. Our app
              focuses on progress you can maintain — clear workouts, tracking,
              and small habits that add up.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            <div className="p-6 bg-card rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold">Our Mission</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Make fitness accessible, enjoyable, and measurable for everyone.
              </p>
            </div>
            <div className="p-6 bg-card rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold">How we work</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Focus on small daily wins, progressive plans, and tracking to
                help you build lasting habits.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight">Contact</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Have a question or feedback? Reach out and we'll get back to you.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                <li>
                  <strong>Email:</strong> hello@fitness.example
                </li>
                <li>
                  <strong>Phone:</strong> +1 (555) 123-4567
                </li>
                <li>
                  <strong>Address:</strong> 123 Fitness Ave, Wellness City
                </li>
              </ul>
            </div>

            <div>
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-sm font-medium">Name</label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 block w-full rounded-md border p-2"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 block w-full rounded-md border p-2"
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium">Message</label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1 block w-full rounded-md border p-2"
                    rows={4}
                    placeholder="How can we help?"
                    required
                  />
                </div>
                <div>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex items-center px-4 py-2 bg-primary text-white rounded-md disabled:opacity-60"
                  >
                    {status === "sending" ? "Sending..." : "Send message"}
                  </button>
                  {status === "success" && (
                    <span className="ml-3 text-sm text-green-500">Sent!</span>
                  )}
                  {status === "error" && (
                    <span className="ml-3 text-sm text-destructive">Error. Try again.</span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

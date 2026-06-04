"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function NewsletterForm() {
  const [newsletterName, setNewsletterName] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    setFormStatus("loading");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newsletterName, email: newsletterEmail }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to subscribe right now. Please try again.");
      }

      setFormStatus("success");
      setNewsletterName("");
      setNewsletterEmail("");
    } catch (error: unknown) {
      setFormStatus("error");
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Unable to subscribe right now. Please try again.");
      }
    }
  };

  return (
    <div className="mx-auto max-w-md px-6 text-center">
      <h2 className="font-serif text-xl tracking-wider text-text-primary md:text-2xl">
        Stay Close To Future Works
      </h2>
      <p className="mt-2 text-xs tracking-wide text-text-secondary leading-relaxed">
        Receive quiet updates and early reflections when new stories are painted.
      </p>

      <form onSubmit={handleSubscribe} className="mt-8 space-y-4">
        <div>
          <label htmlFor="name" className="sr-only">Name</label>
          <input
            type="text"
            name="name"
            id="name"
            value={newsletterName}
            onChange={(e) => setNewsletterName(e.target.value)}
            placeholder="Your Name"
            className="w-full luxury-input px-4 py-3 text-xs tracking-widest uppercase focus:outline-none bg-white/5 border border-white/10 rounded-sm text-text-primary placeholder:text-text-secondary/50"
            disabled={formStatus === "loading" || formStatus === "success"}
          />
        </div>
        <div>
          <label htmlFor="email" className="sr-only">Email Address</label>
          <input
            type="email"
            name="email"
            id="email"
            value={newsletterEmail}
            onChange={(e) => setNewsletterEmail(e.target.value)}
            placeholder="Your Email"
            required
            className="w-full luxury-input px-4 py-3 text-xs tracking-widest uppercase focus:outline-none bg-white/5 border border-white/10 rounded-sm text-text-primary placeholder:text-text-secondary/50"
            disabled={formStatus === "loading" || formStatus === "success"}
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          className="w-full justify-center"
          disabled={formStatus === "loading" || formStatus === "success"}
        >
          {formStatus === "loading" ? "Subscribing..." : formStatus === "success" ? "Subscribed" : "Subscribe"}
        </Button>

        {formStatus === "success" && (
          <p className="text-xs text-success-green mt-3">
            Thank you. You have been added to the private circle.
          </p>
        )}

        {formStatus === "error" && (
          <p className="text-xs text-error-red mt-3">
            {errorMessage}
          </p>
        )}
      </form>
    </div>
  );
}

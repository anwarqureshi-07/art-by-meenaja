"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function OfferForm({ paintingId }: { paintingId: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/offers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ painting_id: paintingId, name, email, amount, message }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      setName("");
      setEmail("");
      setAmount("");
      setMessage("");
    } catch (error: unknown) {
      setStatus("error");
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Something went wrong. Please try again.");
      }
    }
  };

  if (status === "success") {
    return (
      <div className="bg-bg-secondary p-8 border border-border-subtle text-center">
        <p className="font-serif text-lg text-text-primary">Your offer has been submitted.</p>
        <p className="mt-2 text-xs text-text-secondary">The artist will review it quietly. You will be contacted via email if accepted.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-bg-secondary p-6 md:p-8 border border-border-subtle">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="sr-only">Your Name</label>
          <input
            type="text"
            id="name"
            placeholder="Your Name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-bg-primary border border-border-subtle px-4 py-3 text-xs tracking-widest uppercase focus:outline-none focus:border-accent-gold/50 text-text-primary placeholder:text-text-secondary/50"
            disabled={status === "loading"}
          />
        </div>
        <div>
          <label htmlFor="email" className="sr-only">Your Email</label>
          <input
            type="email"
            id="email"
            placeholder="Your Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-bg-primary border border-border-subtle px-4 py-3 text-xs tracking-widest uppercase focus:outline-none focus:border-accent-gold/50 text-text-primary placeholder:text-text-secondary/50"
            disabled={status === "loading"}
          />
        </div>
      </div>
      
      <div>
        <label htmlFor="amount" className="sr-only">Offer Amount (₹)</label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs text-text-secondary">₹</span>
          <input
            type="number"
            id="amount"
            placeholder="Offer Amount"
            required
            min="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full bg-bg-primary border border-border-subtle pl-8 pr-4 py-3 text-xs tracking-widest uppercase focus:outline-none focus:border-accent-gold/50 text-text-primary placeholder:text-text-secondary/50"
            disabled={status === "loading"}
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="sr-only">Message (Optional)</label>
        <textarea
          id="message"
          placeholder="Why does this piece speak to you? (Optional)"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full bg-bg-primary border border-border-subtle px-4 py-3 text-xs tracking-wide focus:outline-none focus:border-accent-gold/50 text-text-primary placeholder:text-text-secondary/50 resize-none"
          disabled={status === "loading"}
        />
      </div>

      <Button
        type="submit"
        variant="primary"
        className="w-full justify-center"
        disabled={status === "loading"}
      >
        {status === "loading" ? "Submitting..." : "Pitch Your Offer"}
      </Button>

      {status === "error" && (
        <p className="text-xs text-error-red mt-2 text-center">
          {errorMessage}
        </p>
      )}
    </form>
  );
}

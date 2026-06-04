"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function ReflectionForm({ paintingId }: { paintingId: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [reflection, setReflection] = useState("");
  
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reflection.trim()) return;

    setStatus("loading");

    try {
      const response = await fetch("/api/reflections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ painting_id: paintingId, name, email, reflection }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      setName("");
      setEmail("");
      setReflection("");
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
        <p className="font-serif text-lg text-text-primary italic">&ldquo;Your reflection has been received. Thank you.&rdquo;</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="ref-name" className="sr-only">Name (Optional)</label>
          <input
            type="text"
            id="ref-name"
            placeholder="Name (Optional)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-transparent border-b border-border-subtle pb-2 text-xs tracking-widest uppercase focus:outline-none focus:border-accent-gold/50 text-text-primary placeholder:text-text-secondary/50"
            disabled={status === "loading"}
          />
        </div>
        <div>
          <label htmlFor="ref-email" className="sr-only">Email (Optional)</label>
          <input
            type="email"
            id="ref-email"
            placeholder="Email (Optional)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-transparent border-b border-border-subtle pb-2 text-xs tracking-widest uppercase focus:outline-none focus:border-accent-gold/50 text-text-primary placeholder:text-text-secondary/50"
            disabled={status === "loading"}
          />
        </div>
      </div>
      
      <div>
        <label htmlFor="reflection" className="sr-only">Your Reflection</label>
        <textarea
          id="reflection"
          placeholder="What do you see?"
          required
          rows={5}
          value={reflection}
          onChange={(e) => setReflection(e.target.value)}
          className="w-full bg-transparent border-b border-border-subtle pb-2 text-sm tracking-wide focus:outline-none focus:border-accent-gold/50 text-text-primary placeholder:text-text-secondary/50 resize-none font-serif italic"
          disabled={status === "loading"}
        />
      </div>

      <Button
        type="submit"
        variant="ghost"
        className="w-full justify-center hover:text-text-primary hover:bg-white/5"
        disabled={status === "loading" || !reflection.trim()}
      >
        {status === "loading" ? "Submitting..." : "Leave Your Reflection"}
      </Button>

      {status === "error" && (
        <p className="text-xs text-error-red mt-2 text-center">
          {errorMessage}
        </p>
      )}
    </form>
  );
}

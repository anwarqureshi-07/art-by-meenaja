"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Mail, MessageSquare, Send } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      setName("");
      setEmail("");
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

  return (
    <>
      <Header />

      <main className="flex-1 bg-bg-primary pt-24 pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Header Section */}
          <div className="mx-auto max-w-3xl text-center border-b border-border-subtle pb-10">
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-serif text-3xl font-light tracking-wider text-text-primary sm:text-4xl md:text-5xl"
            >
              Reach Out
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mt-3 font-sans text-xs tracking-[0.2em] uppercase text-text-secondary"
            >
              Share your thoughts, questions, or inquiries.
            </motion.p>
          </div>

          <div className="mx-auto mt-16 max-w-4xl grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            {/* Contact Details Column */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="md:col-span-5 space-y-8"
            >
              <div className="space-y-4">
                <h2 className="font-serif text-xl tracking-wider text-text-primary">
                  The Studio Space
                </h2>
                <p className="text-xs text-text-secondary leading-relaxed max-w-xs">
                  While Meenaja is currently painting from a private studio, we welcome questions about future viewings, series previews, and specific commissions.
                </p>
              </div>

              <div className="space-y-6 pt-4">
                <div className="flex items-center gap-4 text-text-secondary">
                  <div className="p-3 bg-white/5 border border-white/10 rounded-full text-accent-gold">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xxs uppercase tracking-widest text-gray-500">General Inquiries</div>
                    <a href="mailto:meenajamorri@gmail.com" className="text-xs text-text-primary hover:text-accent-gold transition-colors">
                      meenajamorri@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-text-secondary">
                  <div className="p-3 bg-white/5 border border-white/10 rounded-full text-accent-gold">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xxs uppercase tracking-widest text-gray-500">Collector Support</div>
                    <div className="text-xs text-text-primary">
                      Managed via private dashboard
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Form Column */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="md:col-span-7 bg-bg-secondary p-8 border border-border-subtle rounded-lg"
            >
              {status === "success" ? (
                <div className="py-12 text-center space-y-4">
                  <div className="mx-auto w-12 h-12 rounded-full bg-success-green/10 border border-success-green/30 flex items-center justify-center text-success-green">
                    <Send className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-lg text-text-primary">Message Received</h3>
                  <p className="text-xs text-text-secondary max-w-xs mx-auto leading-relaxed">
                    Thank you for writing. Your message has been sent to Meenaja&apos;s studio, and we will follow up shortly.
                  </p>
                  <Button
                    onClick={() => setStatus("idle")}
                    variant="ghost"
                    className="mt-4 text-xs tracking-widest uppercase hover:text-text-primary hover:bg-white/5"
                  >
                    Send another message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="contact-name" className="sr-only">Name</label>
                    <input
                      type="text"
                      id="contact-name"
                      placeholder="Your Name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-bg-primary border border-border-subtle px-4 py-3 text-xs tracking-widest uppercase focus:outline-none focus:border-accent-gold/50 text-text-primary placeholder:text-text-secondary/50 rounded-sm"
                      disabled={status === "loading"}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="sr-only">Email</label>
                    <input
                      type="email"
                      id="contact-email"
                      placeholder="Your Email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-bg-primary border border-border-subtle px-4 py-3 text-xs tracking-widest uppercase focus:outline-none focus:border-accent-gold/50 text-text-primary placeholder:text-text-secondary/50 rounded-sm"
                      disabled={status === "loading"}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="sr-only">Message</label>
                    <textarea
                      id="contact-message"
                      placeholder="Your thoughts or inquiries..."
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-bg-primary border border-border-subtle px-4 py-3 text-xs tracking-wide focus:outline-none focus:border-accent-gold/50 text-text-primary placeholder:text-text-secondary/50 resize-none rounded-sm"
                      disabled={status === "loading"}
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    className="w-full justify-center gap-2"
                    disabled={status === "loading"}
                  >
                    {status === "loading" ? "Sending..." : "Submit Message"}
                  </Button>

                  {status === "error" && (
                    <p className="text-xs text-error-red mt-2 text-center">
                      {errorMessage}
                    </p>
                  )}
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

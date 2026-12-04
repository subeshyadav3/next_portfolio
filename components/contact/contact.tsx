"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { BsCopy } from "react-icons/bs";
import { Send, Mail, MapPin, Clock } from "lucide-react";
import Toast from "../toast/toast";
import {
  prefersReducedMotion,
  registerScrollBatch,
} from "@/lib/animations/scroll-reveal";

export default function ContactPage() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });
  const [toast, setToast] = useState({ message: "", visible: false });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      registerScrollBatch(sectionRef.current!, ".contact-reveal", {
        y: 22,
        duration: 0.6,
        stagger: 0.08,
      });

      registerScrollBatch(sectionRef.current!, ".contact-form", {
        x: 20,
        y: 18,
        scale: 0.98,
        duration: 0.65,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const showToast = (message: string) => setToast({ message, visible: true });
  const hideToast = () => setToast((prev) => ({ ...prev, visible: false }));

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = { name: "", email: "", message: "" };
    let valid = true;
    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
      valid = false;
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
      valid = false;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Invalid email format.";
      valid = false;
    }
    if (!formData.message.trim()) {
      newErrors.message = "Message is required.";
      valid = false;
    }
    setErrors(newErrors);
    if (!valid) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error("Failed");
      showToast("Message sent successfully.");
      setFormData({ name: "", email: "", message: "" });
      setErrors({ name: "", email: "", message: "" });
    } catch {
      showToast("Failed to submit message. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEmail = () => {
    navigator.clipboard.writeText("subeshgaming@gmail.com");
    showToast("Email copied to clipboard.");
  };

  const inputStyle = (field: string) => ({
    backgroundColor: "rgba(13, 17, 23, 0.7)",
    border: `1px solid ${focusedField === field ? "rgba(61,214,140,0.4)" : "var(--border)"}`,
    fontFamily: "var(--font-inter), sans-serif",
  });

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="px-4 sm:px-6 md:px-16 py-14 sm:py-20 lg:py-24 relative"
    >
      <div className="max-w-[1040px] mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left column: details */}
          <div className="lg:col-span-5">
            <p className="contact-reveal mono text-xs text-orange uppercase tracking-widest mb-2.5 sm:mb-3">
              06 / contact
            </p>
            <h2 className="contact-reveal text-2xl sm:text-4xl font-bold text-primary tracking-tight mb-3 sm:mb-4">
              Let&apos;s build together.
            </h2>
            <p className="contact-reveal text-sm sm:text-base text-secondary leading-relaxed mb-6 sm:mb-8">
              Open to full-stack engineering internships, contract builds, and
              technical collaborations. Send a message or reach out directly via email.
            </p>

            <div className="space-y-2.5 sm:space-y-3">
              <button
                type="button"
                onClick={handleEmail}
                className="contact-reveal w-full flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-left transition-colors hover:border-green/50"
                style={{
                  backgroundColor: "rgba(13, 17, 23, 0.7)",
                  border: "1px solid var(--border)",
                }}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Mail size={16} className="text-green shrink-0" />
                  <span className="mono text-xs text-primary truncate">
                    subeshgaming@gmail.com
                  </span>
                </span>
                <BsCopy className="h-3.5 w-3.5 text-muted shrink-0" />
              </button>

              <div
                className="contact-reveal flex items-center gap-3 rounded-xl px-4 py-3"
                style={{
                  backgroundColor: "rgba(13, 17, 23, 0.7)",
                  border: "1px solid var(--border)",
                }}
              >
                <MapPin size={16} className="text-blue shrink-0" />
                <span className="mono text-xs text-secondary">
                  Kathmandu / Lalitpur, Nepal (UTC+5:45)
                </span>
              </div>

              <div
                className="contact-reveal flex items-center gap-3 rounded-xl px-4 py-3"
                style={{
                  backgroundColor: "rgba(13, 17, 23, 0.7)",
                  border: "1px solid var(--border)",
                }}
              >
                <Clock size={16} className="text-orange shrink-0" />
                <span className="mono text-xs text-secondary">
                  Typically replies within 24 hours
                </span>
              </div>
            </div>
          </div>

          {/* Right column: form */}
          <form
            onSubmit={handleSubmit}
            className="contact-form lg:col-span-7 rounded-2xl p-4 sm:p-8 space-y-4"
            style={{
              backgroundColor: "rgba(13, 17, 23, 0.75)",
              border: "1px solid var(--border)",
            }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label
                  htmlFor="name"
                  className="mono text-[11px] uppercase tracking-wider text-muted mb-1.5"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("name")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Your name"
                  className="w-full rounded-lg text-primary text-sm px-4 py-3 focus:outline-none transition-colors"
                  style={inputStyle("name")}
                  autoComplete="off"
                />
                {errors.name && (
                  <span className="text-red-400 text-xs mt-1 mono">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="flex flex-col">
                <label
                  htmlFor="email"
                  className="mono text-[11px] uppercase tracking-wider text-muted mb-1.5"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg text-primary text-sm px-4 py-3 focus:outline-none transition-colors"
                  style={inputStyle("email")}
                  autoComplete="off"
                />
                {errors.email && (
                  <span className="text-red-400 text-xs mt-1 mono">
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="message"
                className="mono text-[11px] uppercase tracking-wider text-muted mb-1.5"
              >
                Message
              </label>
              <textarea
                id="message"
                value={formData.message}
                onChange={handleChange}
                onFocus={() => setFocusedField("message")}
                onBlur={() => setFocusedField(null)}
                placeholder="Tell me about your project or role..."
                rows={5}
                className="w-full rounded-lg text-primary text-sm px-4 py-3 focus:outline-none resize-none transition-colors"
                style={inputStyle("message")}
              />
              {errors.message && (
                <span className="text-red-400 text-xs mt-1 mono">
                  {errors.message}
                </span>
              )}
            </div>

            <div className="pt-2 flex items-center justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="btn-glow w-full sm:w-auto justify-center mono text-xs uppercase tracking-wider px-7 py-3 rounded-lg inline-flex items-center gap-2 disabled:opacity-50"
                style={{
                  backgroundColor: "var(--accent-green)",
                  color: "var(--bg-base)",
                  fontWeight: 600,
                }}
              >
                <Send size={14} />
                {submitting ? "Sending..." : "Send Message"}
              </button>
            </div>
          </form>
        </div>
      </div>

      <Toast message={toast.message} visible={toast.visible} onClose={hideToast} />
    </section>
  );
}

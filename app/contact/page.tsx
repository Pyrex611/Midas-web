"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, CheckCircle2, Mail, Phone, AlertCircle } from "lucide-react";
import IconTile from "@/components/ui/IconTile";
import PageHeader from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { BOOK_DEMO_HREF, SITE } from "@/lib/site";
import { submitContactAction } from "@/app/actions/contact";

const CHANNELS = [
  { icon: Mail, title: "Direct Inquiries", detail: SITE.email, href: `mailto:${SITE.email}` },
  { icon: Phone, title: "Support Telephone", detail: SITE.phone, href: SITE.phoneHref },
  { icon: Calendar, title: "Strategy Session", detail: "Book 15-Minute Demo", href: BOOK_DEMO_HREF },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    volume: "10,000 - 25,000",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    const data = new FormData(e.currentTarget);
    const result = await submitContactAction(data);

    setLoading(false);
    if (result.success) {
      setSubmitted(true);
    } else {
      setErrorMessage(result.message || "Failed to submit inquiry. Please try again.");
    }
  };

  return (
    <>
      <PageHeader
        trail={[{ name: "Contact", path: "/contact" }]}
        eyebrow="Contact MIDAS"
        title={
          <>
            Let&apos;s Scale Your <br />
            <span className="brand-wordmark">Outbound Deliverability.</span>
          </>
        }
      >
        Whether you are scaling agency outreach, configuring BYO Mailgun/SMTP infrastructure, or migrating domains,
        our deliverability architects are available to evaluate your stack.
      </PageHeader>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Direct Communication Channels */}
          <div className="lg:col-span-5 space-y-4" data-reveal>
            <h2 className="text-xl font-bold text-midas-ink">Direct Channels</h2>
            <div className="space-y-3">
              {CHANNELS.map((c) => {
                const isInternal = c.href.startsWith("/");
                const Wrapper = isInternal ? Link : "a";
                return (
                  <Wrapper
                    key={c.title}
                    href={c.href}
                    className="card flex items-center gap-4 hover:border-midas-purple transition-colors"
                  >
                    <IconTile icon={c.icon} tone="violet" />
                    <div>
                      <b className="block text-sm text-midas-ink">{c.title}</b>
                      <span className="text-xs text-midas-muted">{c.detail}</span>
                    </div>
                  </Wrapper>
                );
              })}
            </div>
            <p className="text-xs text-midas-muted pt-2">
              Serving Enterprise Revenue Teams &amp; Growth Agencies Worldwide.
            </p>
          </div>

          {/* Contact Inquiry Form */}
          <div className="lg:col-span-7 card" data-reveal>
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-midas-ink">Inquiry Successfully Received</h3>
                <p className="text-xs text-midas-muted max-w-sm mx-auto leading-relaxed">
                  Our deliverability architecture team has logged your requirements and will reach out within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      company: "",
                      volume: "10,000 - 25,000",
                      message: "",
                    });
                  }}
                  className="btn btn--ghost text-xs font-bold"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-bold text-midas-ink">Send us an Inquiry</h3>

                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  style={{ display: "none" }}
                  aria-hidden="true"
                />

                {errorMessage && (
                  <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-midas-muted uppercase mb-1">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Alex Mercer"
                      className="w-full px-3.5 py-2.5 bg-midas-canvas border border-midas-line rounded-xl text-xs focus:outline-none focus:border-midas-purple"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-midas-muted uppercase mb-1">Work Email *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full px-3.5 py-2.5 bg-midas-canvas border border-midas-line rounded-xl text-xs focus:outline-none focus:border-midas-purple"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-midas-muted uppercase mb-1">Company Name</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Acme Growth Inc."
                      className="w-full px-3.5 py-2.5 bg-midas-canvas border border-midas-line rounded-xl text-xs focus:outline-none focus:border-midas-purple"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-midas-muted uppercase mb-1">Monthly Sending Volume</label>
                    <select
                      name="volume"
                      value={formData.volume}
                      onChange={(e) => setFormData({ ...formData, volume: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-midas-canvas border border-midas-line rounded-xl text-xs focus:outline-none focus:border-midas-purple"
                    >
                      <option value="10,000 - 25,000">10,000 - 25,000 emails/mo</option>
                      <option value="25,000 - 75,000">25,000 - 75,000 emails/mo</option>
                      <option value="75,000 - 250,000+">75,000 - 250,000+ emails/mo</option>
                      <option value="Setup & Warmup Phase">Setup &amp; Warmup Phase</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-midas-muted uppercase mb-1">Project Scope &amp; Deliverability Goals *</label>
                  <textarea
                    rows={4}
                    name="message"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your current domain setup, mailbox counts, and goals..."
                    className="w-full p-3.5 bg-midas-canvas border border-midas-line rounded-xl text-xs focus:outline-none focus:border-midas-purple resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn--primary btn--block text-xs font-bold"
                >
                  {loading ? "Submitting Inquiry..." : "Submit Inquiry &rarr;"}
                </button>
              </form>
            )}
          </div>

        </div>
      </Section>
    </>
  );
}
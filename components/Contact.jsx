'use client';

import { useState } from 'react';
import { Mail, Phone, Send, Github, Linkedin, ArrowUpRight } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setStatus({
          type: 'success',
          message: 'Message sent successfully! I will get back to you soon.',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({
          type: 'error',
          message: 'Failed to send message. Try again later.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Something went wrong. Please try again.',
      });
    }

    setIsSubmitting(false);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'kartikkanzode@gmail.com',
      href: 'mailto:kartikkanzode@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 9356851845',
      href: 'tel:+919356851845',
    },
  ];

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/kartik-560',
      username: '@kartik-560',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/kartik-kanzode',
      username: '/in/kartik-kanzode',
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 bg-[#FAF6F0] text-[#1C1917] border-t border-[#E2DAD0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-block -rotate-1 bg-[#22408C] text-white font-mono text-[11px] font-semibold tracking-[0.18em] px-3 py-1 mb-4 uppercase">
            CONTACT // 04
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#1C1917] mb-5">
            Let&apos;s build something together.
          </h2>
          <p className="text-base sm:text-lg text-[#57534E] leading-relaxed">
            Available for freelance projects, collaborations, and internships. Send a brief or
            reach out directly.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 md:gap-12 items-start">
          {/* Contact Form (7/12) */}
          <div className="lg:col-span-7 bg-white border border-[#E2DAD0] rounded-2xl p-6 sm:p-10">
            <h3 className="font-display text-2xl font-bold text-[#1C1917] mb-8">
              Send a message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#57534E] mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Alex Morgan"
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF6F0] border border-[#DFD6C9] text-[#1C1917] placeholder:text-[#A89F91] focus:outline-none focus:border-[#1C1917] transition-colors text-base"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#57534E] mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="alex@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF6F0] border border-[#DFD6C9] text-[#1C1917] placeholder:text-[#A89F91] focus:outline-none focus:border-[#1C1917] transition-colors text-base"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#57534E] mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Project inquiry or internship opportunity"
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF6F0] border border-[#DFD6C9] text-[#1C1917] placeholder:text-[#A89F91] focus:outline-none focus:border-[#1C1917] transition-colors text-base"
                />
              </div>

              <div>
                <label className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#57534E] mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell me about your project, timeline, and goals..."
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF6F0] border border-[#DFD6C9] text-[#1C1917] placeholder:text-[#A89F91] focus:outline-none focus:border-[#1C1917] transition-colors text-base resize-none"
                />
              </div>

              {status && (
                <div
                  className={`p-4 rounded-xl border font-mono text-xs ${
                    status.type === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                      : 'bg-red-50 border-red-200 text-red-800'
                  }`}
                >
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FF8A00] hover:bg-[#E67A00] disabled:opacity-60 text-[#1C1917] font-mono text-xs sm:text-sm font-bold tracking-wider uppercase transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98]"
              >
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Direct Channels & Socials (5/12) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E2DAD0] rounded-2xl p-6 sm:p-8 space-y-6">
              <h3 className="font-display text-xl font-bold text-[#1C1917]">
                Direct Channels
              </h3>

              <div className="space-y-4">
                {contactInfo.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-4 p-4 rounded-xl bg-[#FAF6F0] border border-[#E2DAD0] hover:border-[#1C1917] transition-colors group"
                  >
                    <div className="w-11 h-11 rounded-lg bg-white border border-[#E2DAD0] flex items-center justify-center text-[#1C1917] group-hover:bg-[#FF8A00] group-hover:border-[#FF8A00] transition-colors">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#78716C]">
                        {item.label}
                      </p>
                      <p className="text-sm sm:text-base font-medium text-[#1C1917]">
                        {item.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#E2DAD0] rounded-2xl p-6 sm:p-8 space-y-5">
              <h3 className="font-display text-xl font-bold text-[#1C1917]">
                Elsewhere
              </h3>

              <div className="space-y-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 rounded-xl bg-[#FAF6F0] border border-[#E2DAD0] hover:border-[#1C1917] transition-colors group"
                  >
                    <div className="flex items-center gap-3.5">
                      <social.icon className="w-5 h-5 text-[#1C1917]" />
                      <div>
                        <p className="text-sm font-semibold text-[#1C1917]">
                          {social.label}
                        </p>
                        <p className="font-mono text-xs text-[#78716C]">
                          {social.username}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#78716C] group-hover:text-[#1C1917] transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

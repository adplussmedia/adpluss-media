import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle, Mail, Phone, MapPin, Send } from 'lucide-react';
import { submitLead, getSettings } from '../services/api';

const SERVICE_OPTIONS = [
  'Google Ads',
  'Meta Ads',
  'SEO',
  'Social Media Marketing',
  'Creative & Reels',
  'Web Development',
  'Branding & Strategy',
];

const BUDGET_OPTIONS = [
  'Under ₹25,000',
  '₹25,000 – ₹50,000',
  '₹50,000 – ₹1,00,000',
  '₹1,00,000+',
  'Not sure yet',
];

export default function InquiryForm({ sectionId = 'start-a-project' }) {
  const [settings, setSettings] = useState({
    email: 'mohitsalvi227@gmail.com',
    phone: '+91 99747 37469',
    whatsapp: '+91 99747 37469',
    address: 'Ahmedabad, India',
  });

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    website: '',
    budget: '',
    message: '',
    consent: true,
  });
  const [selectedServices, setSelectedServices] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getSettings()
      .then((r) => {
        if (r.data) setSettings((prev) => ({ ...prev, ...r.data }));
      })
      .catch(() => {});
  }, []);

  const toggleService = (srv) => {
    setSelectedServices((prev) =>
      prev.includes(srv) ? prev.filter((item) => item !== srv) : [...prev, srv]
    );
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.message.trim()) {
      setError('Please fill in all required fields marked with *.');
      return;
    }
    if (!form.consent) {
      setError('Please confirm consent so our team can reach out regarding your project.');
      return;
    }

    setSubmitting(true);
    try {
      await submitLead({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        company: form.company.trim(),
        website: form.website.trim(),
        service: selectedServices.join(', ') || 'General Inquiry',
        budget: form.budget || 'Not sure yet',
        message: form.website.trim()
          ? `${form.message.trim()}\n\nWebsite: ${form.website.trim()}`
          : form.message.trim(),
      });
      setSubmitted(true);
      setForm({
        name: '',
        email: '',
        phone: '',
        company: '',
        website: '',
        budget: '',
        message: '',
        consent: true,
      });
      setSelectedServices([]);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to submit right now. Please try WhatsApp or email.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id={sectionId} className="py-24 sm:py-28 border-t border-[#302A37] relative overflow-hidden">
      <div
        className="absolute -bottom-32 -left-24 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at center, rgba(133,0,255,0.16), rgba(255,128,87,0.06) 55%, transparent 75%)',
          filter: 'blur(90px)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Intro + Direct Contact */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <div className="eyebrow mb-4">Start A Project</div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.05em] leading-[1.05] text-white mb-5">
              Tell Us Where You <span className="gradient-text">Want to Go.</span>
            </h2>
            <p className="text-[#B9B2C2] text-base leading-relaxed">
              Share your goals, timeline and channels of interest. We&apos;ll review your brand and come back within 24 hours with a clear growth roadmap.
            </p>
          </div>

          <div className="space-y-4 pt-4 border-t border-[#302A37]">
            <a
              href={`mailto:${settings.email}`}
              className="group flex items-center gap-4 p-4 rounded-2xl bg-[#111116] border border-[#302A37] hover:border-[#8500FF]/70 transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-[#19151F] border border-[#302A37] flex items-center justify-center text-[#C026FF]">
                <Mail size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] uppercase tracking-[0.2em] text-[#B9B2C2]">Email</div>
                <div className="text-white text-sm font-medium truncate group-hover:text-[#C026FF] transition-colors">
                  {settings.email}
                </div>
              </div>
              <ArrowUpRight size={16} className="text-[#B9B2C2] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>

            <a
              href={`tel:${settings.phone}`}
              className="group flex items-center gap-4 p-4 rounded-2xl bg-[#111116] border border-[#302A37] hover:border-[#8500FF]/70 transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-[#19151F] border border-[#302A37] flex items-center justify-center text-[#FF8057]">
                <Phone size={18} />
              </div>
              <div className="flex-1">
                <div className="text-[11px] uppercase tracking-[0.2em] text-[#B9B2C2]">Phone</div>
                <div className="text-white text-sm font-medium group-hover:text-[#FF8057] transition-colors">
                  {settings.phone}
                </div>
              </div>
              <ArrowUpRight size={16} className="text-[#B9B2C2] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </a>

            <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#111116] border border-[#302A37]">
              <div className="w-11 h-11 rounded-xl bg-[#19151F] border border-[#302A37] flex items-center justify-center text-[#8500FF] shrink-0">
                <MapPin size={18} />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-[0.2em] text-[#B9B2C2] mb-0.5">Studio</div>
                <p className="text-sm text-white font-medium">
                  Based in {settings.address}, working with brands everywhere.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Form */}
        <div className="lg:col-span-7">
          {submitted ? (
            <div className="p-10 rounded-3xl bg-[#111116] border border-[#8500FF]/50 text-center shadow-[0_0_50px_rgba(133,0,255,0.18)]">
              <div className="w-16 h-16 rounded-full bg-[#19151F] border border-[#C026FF]/50 flex items-center justify-center mx-auto mb-5">
                <CheckCircle size={30} className="text-[#C026FF]" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white mb-2">Inquiry Received!</h3>
              <p className="text-[#B9B2C2] text-sm max-w-md mx-auto mb-7">
                Thanks for reaching out to AdPluss Media. We&apos;ll review your details and reply within 24 hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 rounded-full border border-[#302A37] bg-[#19151F] text-sm text-white hover:border-[#C026FF] transition-colors cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="p-7 sm:p-9 rounded-3xl bg-[#111116] border border-[#302A37] space-y-6"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B9B2C2] mb-2">
                    Name *
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-[#302A37] text-white text-sm placeholder:text-[#B9B2C2]/45 focus:outline-none focus:border-[#8500FF] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B9B2C2] mb-2">
                    Business Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-[#302A37] text-white text-sm placeholder:text-[#B9B2C2]/45 focus:outline-none focus:border-[#8500FF] transition-colors"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B9B2C2] mb-2">
                    Phone / WhatsApp *
                  </label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 99747 37469"
                    className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-[#302A37] text-white text-sm placeholder:text-[#B9B2C2]/45 focus:outline-none focus:border-[#8500FF] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B9B2C2] mb-2">
                    Company Name
                  </label>
                  <input
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Brand or company"
                    className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-[#302A37] text-white text-sm placeholder:text-[#B9B2C2]/45 focus:outline-none focus:border-[#8500FF] transition-colors"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B9B2C2] mb-2">
                    Website
                  </label>
                  <input
                    name="website"
                    value={form.website}
                    onChange={handleChange}
                    placeholder="https://yourbrand.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-[#302A37] text-white text-sm placeholder:text-[#B9B2C2]/45 focus:outline-none focus:border-[#8500FF] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B9B2C2] mb-2">
                    Marketing Budget
                  </label>
                  <select
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-[#302A37] text-white text-sm focus:outline-none focus:border-[#8500FF] transition-colors"
                  >
                    <option value="">Select monthly budget</option>
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Selectable Service Pill Toggles */}
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B9B2C2] mb-3">
                  Service Required
                </label>
                <div className="flex flex-wrap gap-2">
                  {SERVICE_OPTIONS.map((srv) => {
                    const active = selectedServices.includes(srv);
                    return (
                      <button
                        type="button"
                        key={srv}
                        onClick={() => toggleService(srv)}
                        className={`px-3.5 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                          active
                            ? 'bg-gradient-to-r from-[#8500FF] to-[#C026FF] border-[#C026FF] text-white shadow-[0_0_18px_rgba(133,0,255,0.45)]'
                            : 'bg-[#19151F] border-[#302A37] text-[#B9B2C2] hover:border-[#8500FF]/60 hover:text-white'
                        }`}
                      >
                        {srv}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B9B2C2] mb-2">
                  Project Details *
                </label>
                <textarea
                  rows={4}
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your business, current marketing, and growth goals..."
                  className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-[#302A37] text-white text-sm placeholder:text-[#B9B2C2]/45 focus:outline-none focus:border-[#8500FF] transition-colors resize-none"
                />
              </div>

              <label className="flex items-start gap-3 text-xs text-[#B9B2C2] cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="consent"
                  checked={form.consent}
                  onChange={handleChange}
                  className="mt-0.5 accent-[#8500FF] rounded"
                />
                <span>
                  I agree to let AdPluss Media contact me via email, phone or WhatsApp regarding this inquiry.
                </span>
              </label>

              {error && <p className="text-red-400 text-sm">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="group btn-gradient-pill w-full py-4 rounded-full text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <Send size={15} />
                <span>{submitting ? 'Sending Inquiry...' : 'Send My Inquiry'}</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

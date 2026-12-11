import React, { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  Send,
  Copy,
  Download,
} from 'lucide-react';
import { AGENCY_DETAILS } from '../data/agencyData';

interface InquirySectionProps {
  preselectedService?: string;
  prefilledAuditData?: {
    url: string;
    industry: string;
    painPoint: string;
    score: number;
  } | null;
  isStandalonePage?: boolean;
}

export const InquirySection: React.FC<InquirySectionProps> = ({
  preselectedService,
  prefilledAuditData,
  isStandalonePage = false,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    website: '',
    services: [] as string[],
    budget: '$6,000 – $12,000',
    timeline: '1 – 2 Months',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [inquiryId, setInquiryId] = useState('');

  useEffect(() => {
    if (preselectedService && !formData.services.includes(preselectedService)) {
      setFormData((prev) => ({
        ...prev,
        services: Array.from(new Set([...prev.services, preselectedService])),
      }));
    }
  }, [preselectedService]);

  useEffect(() => {
    if (prefilledAuditData) {
      setFormData((prev) => ({
        ...prev,
        website: prefilledAuditData.url,
        services: Array.from(new Set([...prev.services, 'Website Audits'])),
        message: `Preliminary Heuristic Score: ${prefilledAuditData.score}/100. Sector: ${prefilledAuditData.industry}. Identified Friction: ${prefilledAuditData.painPoint}. Requesting full forensic review from Aura Studio.`,
      }));
    }
  }, [prefilledAuditData]);

  const availableServices = [
    'Website Audits',
    'Content Creation',
    'Digital Strategy',
    'Search Engine Optimization',
  ];

  const budgetTiers = [
    '$3,000 – $6,000',
    '$6,000 – $12,000',
    '$12,000 – $25,000',
    '$25,000+',
  ];

  const timelines = [
    'Immediate (Next 2 Weeks)',
    '1 – 2 Months',
    'Q1 / Q2 Strategic Planning',
    'Exploratory Discovery',
  ];

  const handleServiceToggle = (srv: string) => {
    setFormData((prev) => {
      const exists = prev.services.includes(srv);
      return {
        ...prev,
        services: exists
          ? prev.services.filter((s) => s !== srv)
          : [...prev.services, srv],
      };
    });
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please provide your full name.';
    if (!formData.email.trim() || !formData.email.includes('@')) {
      errs.email = 'Please provide a valid work email address.';
    }
    if (!formData.company.trim()) errs.company = 'Please specify your brand or organization.';
    if (formData.services.length === 0) {
      errs.services = 'Please select at least one discipline.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const randomId = `AUR-ADL-${Math.floor(1000 + Math.random() * 9000)}`;
    setInquiryId(randomId);
    setSubmitted(true);
  };

  const handleCopySummary = () => {
    const text = `AURA STUDIO INQUIRY SUMMARY
Reference ID: ${inquiryId}
Client: ${formData.name} (${formData.company})
Email: ${formData.email}
Phone: ${formData.phone || 'N/A'}
Website: ${formData.website || 'N/A'}
Requested Services: ${formData.services.join(', ')}
Budget: ${formData.budget}
Timeline: ${formData.timeline}
Brief: ${formData.message || 'Standard consultation requested'}
Studio: ${AGENCY_DETAILS.location}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadSummary = () => {
    const text = `AURA STUDIO INQUIRY SUMMARY
Reference ID: ${inquiryId}
Client: ${formData.name} (${formData.company})
Email: ${formData.email}
Phone: ${formData.phone || 'N/A'}
Website: ${formData.website || 'N/A'}
Requested Services: ${formData.services.join(', ')}
Budget: ${formData.budget}
Timeline: ${formData.timeline}
Brief: ${formData.message || 'Standard consultation requested'}
Studio: ${AGENCY_DETAILS.location}`;

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Aura-Studio-Inquiry-${inquiryId}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="inquiry"
      className={`${
        isStandalonePage ? 'pt-32 pb-24 md:pt-48' : 'py-24 border-t border-[#181d2c]/10'
      } bg-white`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Adelaide Studio Context */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-[#522D60] font-semibold mb-3">
                Direct Dialogue · Intake Open
              </div>
              {isStandalonePage ? (
                <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#181d2c] font-bold tracking-tight mb-6 leading-tight">
                  Initiate a conversation with our <span className="text-[#522D60]">principals</span>.
                </h1>
              ) : (
                <h2 className="font-display text-3xl sm:text-5xl text-[#181d2c] font-bold tracking-tight mb-6 leading-tight">
                  Initiate a conversation with our <span className="text-[#522D60]">principals</span>.
                </h2>
              )}
              <p className="text-sm sm:text-base text-[#3e4452] leading-relaxed mb-8">
                Every project begins with an unhurried, transparent diagnostic discussion.
                Tell us about your brand, your current commercial bottlenecks, and where you aspire to be.
              </p>

              {/* Contact Credentials */}
              <div className="space-y-4 mb-8 text-xs text-[#181d2c]">
                <div className="flex items-start gap-3 p-3.5 bg-[#f6f7fa] border border-[#181d2c]/12">
                  <MapPin className="w-4 h-4 text-[#2b5c84] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold uppercase tracking-wider text-[11px]">
                      Adelaide Studio Location
                    </div>
                    <div className="text-[#3e4452] mt-0.5">{AGENCY_DETAILS.location}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 bg-[#f6f7fa] border border-[#181d2c]/12">
                  <Mail className="w-4 h-4 text-[#522D60] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold uppercase tracking-wider text-[11px]">
                      Direct Dispatch (Fictional Demo)
                    </div>
                    <span className="text-[#522D60] font-medium mt-0.5 block">
                      {AGENCY_DETAILS.email}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 bg-[#f6f7fa] border border-[#181d2c]/12">
                  <Phone className="w-4 h-4 text-[#2b5c84] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold uppercase tracking-wider text-[11px]">
                      Telephone (Fictional Demo)
                    </div>
                    <span className="text-[#181d2c] font-medium mt-0.5 block">
                      {AGENCY_DETAILS.phone}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 bg-[#f6f7fa] border border-[#181d2c]/12">
                  <Clock className="w-4 h-4 text-[#522D60] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold uppercase tracking-wider text-[11px]">
                      Studio Hours
                    </div>
                    <div className="text-[#3e4452] mt-0.5">{AGENCY_DETAILS.hours}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#f6f2f8] border border-[#522D60]/20 text-xs text-[#181d2c] leading-relaxed">
              <span className="font-bold">Confidentiality Note:</span> All proprietary
              commercial metrics, vintage release data, and architectural tenders shared with
              Aura Studio remain strictly protected under Australian professional non-disclosure standards.
            </div>
          </div>

          {/* Right Column: Inquiry Form or Confirmed State */}
          <div
            id="inquiry-form"
            className="lg:col-span-7 bg-white border border-[#181d2c]/15 p-6 sm:p-10 shadow-xs scroll-mt-28 md:scroll-mt-44"
          >
            {submitted ? (
              <div className="animate-in fade-in duration-300 py-6">
                <div className="flex items-center gap-3 text-[#181d2c] mb-4">
                  <CheckCircle2 className="w-8 h-8 text-[#522D60]" />
                  <div>
                    <div className="text-xs uppercase tracking-widest text-[#522D60] font-semibold">
                      Demo Inquiry Preview Generated
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#181d2c]">
                      Thank you, {formData.name}.
                    </h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#3e4452] leading-relaxed mb-6">
                  Demonstration reference{' '}
                  <strong className="text-[#522D60] font-mono">{inquiryId}</strong> has been
                  generated locally in your browser. This form serves demonstration purposes only—no
                  emails have been sent and no personal data is transmitted or stored externally.
                </p>

                {/* Structured Brief Snapshot */}
                <div className="p-5 bg-[#f6f7fa] border border-[#181d2c]/10 mb-8 space-y-3 text-xs">
                  <div className="flex justify-between py-1 border-b border-[#181d2c]/8">
                    <span className="text-[#3e4452]">Brand:</span>
                    <span className="font-semibold text-[#181d2c]">{formData.company}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#181d2c]/8">
                    <span className="text-[#3e4452]">Selected Disciplines:</span>
                    <span className="font-semibold text-[#181d2c]">
                      {formData.services.join(', ')}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#181d2c]/8">
                    <span className="text-[#3e4452]">Budget Range:</span>
                    <span className="font-semibold text-[#181d2c]">{formData.budget}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#181d2c]/8">
                    <span className="text-[#3e4452]">Target Timeline:</span>
                    <span className="font-semibold text-[#181d2c]">{formData.timeline}</span>
                  </div>
                  {formData.website && (
                    <div className="flex justify-between py-1 border-b border-[#181d2c]/8">
                      <span className="text-[#3e4452]">Website:</span>
                      <span className="font-semibold text-[#181d2c]">{formData.website}</span>
                    </div>
                  )}
                  {formData.message && (
                    <div className="pt-2">
                      <span className="text-[#3e4452] block mb-1">Brief Overview:</span>
                      <p className="text-[#181d2c]">{formData.message}</p>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#522D60] text-white text-xs uppercase tracking-wider font-semibold rounded-sm hover:bg-[#3e2049] transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copied ? 'Copied to Clipboard' : 'Copy Brief Summary'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadSummary}
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#181d2c]/25 text-[#181d2c] text-xs uppercase tracking-wider font-semibold rounded-sm hover:border-[#522D60] hover:text-[#522D60] transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download TXT Record</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        company: '',
                        website: '',
                        services: [],
                        budget: '$6,000 – $12,000',
                        timeline: '1 – 2 Months',
                        message: '',
                      });
                    }}
                    className="text-xs text-[#3e4452] hover:text-[#522D60] underline ml-auto py-2"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="font-display text-2xl text-[#181d2c] font-bold mb-1">
                    Partner Inquiry Brief
                  </h3>
                  <p className="text-xs text-[#3e4452]">
                    Fields marked with an asterisk (*) are required. Demonstration only — submissions
                    remain in your browser and are never emailed or transmitted externally.
                  </p>
                </div>

                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#181d2c] font-semibold mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Thomas Avery"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full px-4 py-2.5 bg-[#f6f7fa] border text-xs text-[#181d2c] focus:outline-hidden transition-colors ${
                        errors.name
                          ? 'border-[#2b5c84]'
                          : 'border-[#181d2c]/20 focus:border-[#522D60]'
                      }`}
                    />
                    {errors.name && <p className="text-[11px] text-[#1e4363] mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#181d2c] font-semibold mb-1.5">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      placeholder="t.avery@winery.com.au"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-4 py-2.5 bg-[#f6f7fa] border text-xs text-[#181d2c] focus:outline-hidden transition-colors ${
                        errors.email
                          ? 'border-[#2b5c84]'
                          : 'border-[#181d2c]/20 focus:border-[#522D60]'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[11px] text-[#1e4363] mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Company & Phone Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#181d2c] font-semibold mb-1.5">
                      Brand / Organization *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Barossa Reserve Vintners"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className={`w-full px-4 py-2.5 bg-[#f6f7fa] border text-xs text-[#181d2c] focus:outline-hidden transition-colors ${
                        errors.company
                          ? 'border-[#2b5c84]'
                          : 'border-[#181d2c]/20 focus:border-[#522D60]'
                      }`}
                    />
                    {errors.company && (
                      <p className="text-[11px] text-[#1e4363] mt-1">{errors.company}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#181d2c] font-semibold mb-1.5">
                      Phone Number (Optional)
                    </label>
                    <input
                      type="tel"
                      placeholder="+61 400 000 000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#f6f7fa] border border-[#181d2c]/20 text-xs text-[#181d2c] focus:outline-hidden focus:border-[#522D60] transition-colors"
                    />
                  </div>
                </div>

                {/* Website URL */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#181d2c] font-semibold mb-1.5">
                    Current Website URL
                  </label>
                  <input
                    type="text"
                    placeholder="https://www.yourbrand.com.au"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#f6f7fa] border border-[#181d2c]/20 text-xs text-[#181d2c] focus:outline-hidden focus:border-[#522D60] transition-colors"
                  />
                </div>

                {/* Services Checkboxes */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#181d2c] font-semibold mb-2">
                    Disciplines Required *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {availableServices.map((srv) => {
                      const isChecked = formData.services.includes(srv);
                      return (
                        <button
                          key={srv}
                          type="button"
                          onClick={() => handleServiceToggle(srv)}
                          className={`p-3 text-left border flex items-center justify-between text-xs transition-all ${
                            isChecked
                              ? 'bg-[#522D60] text-white border-[#522D60]'
                              : 'bg-[#f6f7fa] text-[#181d2c] border-[#181d2c]/15 hover:border-[#2b5c84]'
                          }`}
                        >
                          <span className="font-semibold">{srv}</span>
                          <span
                            className={`w-4 h-4 rounded-xs border flex items-center justify-center text-[10px] font-bold ${
                              isChecked
                                ? 'bg-[#2b5c84] text-white border-[#2b5c84]'
                                : 'border-[#181d2c]/30 bg-white'
                            }`}
                          >
                            {isChecked && '✓'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.services && (
                    <p className="text-[11px] text-[#1e4363] mt-1.5">{errors.services}</p>
                  )}
                </div>

                {/* Budget & Timeline */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#181d2c] font-semibold mb-1.5">
                      Estimated Investment
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#f6f7fa] border border-[#181d2c]/20 text-xs text-[#181d2c] focus:outline-hidden focus:border-[#522D60] transition-colors"
                    >
                      {budgetTiers.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#181d2c] font-semibold mb-1.5">
                      Target Launch Window
                    </label>
                    <select
                      value={formData.timeline}
                      onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#f6f7fa] border border-[#181d2c]/20 text-xs text-[#181d2c] focus:outline-hidden focus:border-[#522D60] transition-colors"
                    >
                      {timelines.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message Brief */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#181d2c] font-semibold mb-1.5">
                    Project Context or Ambitions
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Outline your current challenges, key milestones, or specific audit goals..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#f6f7fa] border border-[#181d2c]/20 text-xs text-[#181d2c] focus:outline-hidden focus:border-[#522D60] transition-colors resize-y"
                  />
                </div>

                {/* Submit Action */}
                <div className="space-y-2.5">
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#2b5c84] text-white text-xs uppercase tracking-widest font-semibold rounded-sm hover:bg-[#1e4363] transition-colors flex items-center justify-center gap-2 shadow-xs"
                  >
                    <Send className="w-3.5 h-3.5 text-white" />
                    <span>Preview Demo Inquiry Summary</span>
                  </button>
                  <p className="text-[11px] text-[#626878] text-center">
                    Academic prototype notice: No email is linked to this form; all entries remain
                    client-side for demonstration only.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

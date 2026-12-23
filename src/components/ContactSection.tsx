import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ExternalLink,
  Instagram,
  Facebook,
  Clock,
  Sparkles,
} from 'lucide-react';
import { StudioSettings } from '../types';
import { getGeneralQuoteUrl } from '../services/whatsapp';
import { trackEvent } from '../services/analytics';

interface ContactSectionProps {
  settings: StudioSettings;
  onRequestQuote: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ settings, onRequestQuote }) => {
  const whatsAppGeneralUrl = getGeneralQuoteUrl(settings.whatsAppNumber);

  return (
    <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Editorial Header */}
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="text-xs uppercase tracking-[0.25em] text-[#7A6335] font-semibold block mb-2">
          Get in Touch
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#141414] tracking-tight mb-4">
          Let&apos;s Create Something Beautiful
        </h2>
        <p className="text-sm sm:text-base text-[#554E42] font-light leading-relaxed">
          We invite you to reach out via WhatsApp, phone, or visit our studio in Nairobi to view our physical material samples, acrylic suites, and foiled papers.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Card: Location & Physical Studio */}
        <div className="lg:col-span-5 bg-[#FAF8F5] border border-[#E8DFC9] p-8 sm:p-10 flex flex-col justify-between">
          <div>
            <div className="mb-6">
              <span className="font-serif text-2xl sm:text-3xl text-[#141414] font-medium block">
                {settings.businessName}
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-[#7A6335] font-medium">
                {settings.tagline}
              </span>
            </div>

            <div className="space-y-6 pt-4 border-t border-[#E8DFC9] text-sm text-[#4A453C]">
              {/* Location */}
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#C5A869] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-xs uppercase tracking-wider text-[#141414] font-semibold mb-0.5">
                    Studio Location
                  </strong>
                  <p className="text-sm font-serif text-[#141414]">{settings.address}</p>
                  <p className="text-xs text-[#7A7265]">{settings.floor}</p>
                  <p className="text-xs text-[#7A7265]">{settings.city}, {settings.country}</p>
                  <a
                    href={settings.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[#9E8046] hover:text-[#141414] font-medium mt-2 underline"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Working hours */}
              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#C5A869] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-xs uppercase tracking-wider text-[#141414] font-semibold mb-0.5">
                    Studio Consultation Hours
                  </strong>
                  <p className="text-xs text-[#5C5549]">{settings.workingHours}</p>
                  <p className="text-[11px] text-[#8A8275] italic">Studio visits by appointment recommended for dedicated consultation.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="pt-8 mt-8 border-t border-[#E8DFC9]">
            <span className="text-xs uppercase tracking-wider font-semibold text-[#141414] block mb-3">
              Follow Our Studio
            </span>
            <div className="flex items-center gap-3">
              {settings.instagram && (
                <a
                  href={settings.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-[#F5F2EB] text-[#141414] hover:bg-[#C5A869] hover:text-white transition-colors"
                  title="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {settings.facebook && (
                <a
                  href={settings.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-[#F5F2EB] text-[#141414] hover:bg-[#C5A869] hover:text-white transition-colors"
                  title="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
              {settings.tiktok && (
                <a
                  href={settings.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 bg-[#F5F2EB] text-[#141414] hover:bg-[#C5A869] hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                  title="TikTok"
                >
                  TikTok
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Right Card: Direct Contact Channels & Instant Quotation */}
        <div className="lg:col-span-7 bg-[#FAF8F5] border border-[#E8DFC9] p-8 sm:p-10 flex flex-col justify-between">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#7A6335] font-semibold block mb-2">
              Primary Enquiries
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#141414] font-medium mb-6">
              Connect Directly with Our Design Team
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {/* WhatsApp card */}
              <a
                href={whatsAppGeneralUrl}
                onClick={() => trackEvent('whatsapp_click', { placement: 'contact_section' })}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 bg-[#FAF8F5] border border-[#25D366]/40 hover:border-[#25D366] transition-all group flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-[#141414]">
                    WhatsApp Chat
                  </span>
                  <MessageCircle className="w-5 h-5 text-[#25D366] group-hover:scale-110 transition-transform" />
                </div>
                <p className="font-serif text-lg text-[#141414] font-medium mb-1">
                  +{settings.whatsAppNumber}
                </p>
                <span className="text-[11px] text-[#25D366] font-semibold flex items-center gap-1">
                  Fastest Response Time &rarr;
                </span>
              </a>

              {/* Phone card */}
              <a
                href={`tel:${settings.phone}`}
                onClick={() => trackEvent('contact', { method: 'phone', placement: 'contact_section' })}
                className="p-5 bg-[#FAF8F5] border border-[#E8DFC9] hover:border-[#141414] transition-all group flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-[#141414]">
                    Direct Call
                  </span>
                  <Phone className="w-4 h-4 text-[#C5A869]" />
                </div>
                <p className="font-serif text-lg text-[#141414] font-medium mb-1">
                  {settings.phone}
                </p>
                <span className="text-[11px] text-[#7A7265]">Mon - Sat, 9am - 6pm</span>
              </a>

              {/* Email card */}
              <a
                href={`mailto:${settings.email}`}
                onClick={() => trackEvent('contact', { method: 'email', placement: 'contact_section' })}
                className="p-5 bg-[#FAF8F5] border border-[#E8DFC9] hover:border-[#141414] transition-all group flex flex-col justify-between sm:col-span-2"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-[#141414]">
                    Email Inquiries &amp; Specifications
                  </span>
                  <Mail className="w-4 h-4 text-[#C5A869]" />
                </div>
                <p className="font-serif text-lg text-[#141414] font-medium">
                  {settings.email}
                </p>
                <span className="text-[11px] text-[#7A7265]">Send moodboards, guest lists, and inspiration photos</span>
              </a>
            </div>
          </div>

          {/* Big CTA */}
          <div className="p-6 bg-[#141414] text-[#FAF8F5] text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="font-serif text-xl sm:text-2xl text-[#FAF8F5] block font-light">
                Ready to begin your bespoke suite?
              </span>
              <span className="text-xs text-[#E8DFC9] font-light">
                Get a personalized quotation sheet tailored to your event requirements.
              </span>
            </div>
            <button
              onClick={onRequestQuote}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#C5A869] text-[#141414] text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#D4BC82] transition-colors shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              <span>Request a Quote</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useEffect } from 'react';
import { ArrowRight, Globe2, HeartHandshake, Images, QrCode, CalendarCheck, MessageCircle } from 'lucide-react';
import { trackEvent } from '../services/analytics';

interface WeddingMinisiteCampaignPageProps {
  onRequestQuote: () => void;
}

const benefits = [
  { icon: Globe2, title: 'One elegant wedding link', text: 'Bring your wedding information together in one easy-to-share online destination.' },
  { icon: CalendarCheck, title: 'Guest details and RSVP', text: 'Help guests find the important details and respond online.' },
  { icon: Images, title: 'Memories in one place', text: 'Give guests a place to view and share the moments around your celebration.' },
  { icon: QrCode, title: 'Optional QR guest experience', text: 'Add a QR-based guest experience where it suits your event.' },
];

export const WeddingMinisiteCampaignPage: React.FC<WeddingMinisiteCampaignPageProps> = ({ onRequestQuote }) => {
  useEffect(() => {
    document.title = 'Wedding Minisites in Kenya | Chartis & Donis';
    const description = 'A beautiful online home for your wedding details, guest RSVP and memories. Explore bespoke wedding minisites by Chartis & Donis in Kenya.';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', description);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', 'https://www.chartisanddonis.co.ke/wedding-minisites');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', 'Wedding Minisites in Kenya | Chartis & Donis');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute('content', description);
    trackEvent('view_campaign_landing', { campaign: 'wedding_minisites' });
  }, []);

  const requestQuote = () => {
    trackEvent('campaign_cta_click', { campaign: 'wedding_minisites', cta: 'request_quote' });
    onRequestQuote();
  };

  return (
    <main className="min-h-screen bg-[#FAF8F5] text-[#302426]">
      <header className="border-b border-[#E8DFC9] bg-[#FAF8F5]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <a href="/" className="font-serif text-xl font-semibold tracking-[0.08em] sm:text-2xl">CHARTIS &amp; DONIS</a>
          <a href="/#showroom" onClick={() => trackEvent('campaign_cta_click', { campaign: 'wedding_minisites', cta: 'view_showroom' })} className="text-xs font-semibold uppercase tracking-[0.12em] text-[#80633B] hover:text-[#302426]">View real projects ↗</a>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#302426] text-[#FAF8F5]">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 78% 22%, #D7BD8D 0, transparent 32%), radial-gradient(circle at 10% 90%, #8B5360 0, transparent 35%)' }} />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.05fr_.95fr] lg:py-28">
          <div>
            <span className="mb-5 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#DCC79F]"><Globe2 size={14}/> Digital wedding experiences</span>
            <h1 className="max-w-3xl font-serif text-4xl font-normal leading-[1.08] sm:text-5xl lg:text-6xl">Your wedding story, <em className="text-[#DCC79F]">beautifully brought online.</em></h1>
            <p className="mt-6 max-w-xl text-sm leading-8 text-[#E5DAD5] sm:text-base">Give your guests one elegant link for your wedding details, online RSVP and memories. We design a personal wedding minisite that feels like your celebration.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button onClick={requestQuote} className="inline-flex items-center justify-center gap-2 bg-[#DCC79F] px-7 py-4 text-xs font-bold uppercase tracking-[0.13em] text-[#302426] transition hover:bg-[#F0DFBC]">Request your minisite quote <ArrowRight size={16}/></button>
              <a href="/#showroom" onClick={() => trackEvent('campaign_cta_click', { campaign: 'wedding_minisites', cta: 'view_showroom' })} className="inline-flex items-center justify-center border border-white/35 px-7 py-4 text-xs font-semibold uppercase tracking-[0.13em] text-white transition hover:border-[#DCC79F] hover:text-[#DCC79F]">Explore real weddings</a>
            </div>
            <p className="mt-5 text-[11px] tracking-wide text-[#C7B8B1]">Designed by Chartis &amp; Donis · Nairobi, Kenya</p>
          </div>
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-4 rounded-[2rem] border border-[#DCC79F]/25" />
            <div className="relative overflow-hidden border-[10px] border-[#171316] bg-[#F4EDE4] shadow-2xl">
              <img src="https://fiber-ai-images.s3.amazonaws.com/screenshots/Ova34OP3FBN8H1aI.png" alt="Example of a bespoke Chartis and Donis wedding minisite" className="aspect-[4/5] w-full object-cover object-top" fetchPriority="high" decoding="async" />
            </div>
            <div className="absolute -bottom-5 -left-2 flex items-center gap-3 bg-[#FAF8F5] px-4 py-3 text-[#302426] shadow-xl sm:-left-8"><HeartHandshake className="text-[#987948]" size={22}/><div><strong className="block font-serif text-base">Made for your story</strong><span className="text-[10px] text-[#766D66]">Personalised from first click to RSVP</span></div></div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto mb-10 max-w-2xl text-center"><span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#92713E]">More than an invitation link</span><h2 className="mt-3 font-serif text-3xl sm:text-4xl">Everything guests need, in one place.</h2><p className="mt-4 text-sm leading-7 text-[#766D66]">A thoughtfully designed digital experience that keeps your celebration details easy to find and share.</p></div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, text }) => <article key={title} className="border border-[#E8DFC9] bg-white p-6"><Icon size={24} className="mb-5 text-[#987948]"/><h3 className="font-serif text-xl">{title}</h3><p className="mt-3 text-xs leading-6 text-[#766D66]">{text}</p></article>)}
        </div>
      </section>

      <section className="bg-[#F1ECE4]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1fr_1fr] md:items-center sm:py-20">
          <div><span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#92713E]">A simple process</span><h2 className="mt-3 font-serif text-3xl sm:text-4xl">From your idea to a link you love.</h2><p className="mt-4 max-w-lg text-sm leading-7 text-[#766D66]">Tell us about your celebration and the experience you want guests to have. We’ll help shape the details and create a minisite around your wedding style.</p></div>
          <ol className="space-y-5">
            {['Share your wedding details and preferred style.', 'We design and build your personalised minisite.', 'Review the details, then share your link with guests.'].map((step, index) => <li key={step} className="flex items-start gap-4 border-b border-[#D9CEB8] pb-5"><span className="font-serif text-2xl text-[#987948]">0{index + 1}</span><span className="pt-1 text-sm leading-6">{step}</span></li>)}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16 text-center sm:px-8 sm:py-20">
        <MessageCircle className="mx-auto mb-4 text-[#987948]" size={28}/><h2 className="font-serif text-3xl sm:text-4xl">Let’s create your wedding’s online home.</h2><p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#766D66]">Share your date, wedding style and the features you have in mind. We’ll help you plan the right experience.</p><button onClick={requestQuote} className="mt-8 inline-flex items-center gap-2 bg-[#302426] px-8 py-4 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-[#6B2638]">Start your enquiry <ArrowRight size={16}/></button>
        <p className="mt-5 text-[11px] text-[#8B7B6B]">Already exploring? <a className="font-semibold text-[#80633B] underline" href="/#showroom" onClick={() => trackEvent('campaign_cta_click', { campaign: 'wedding_minisites', cta: 'view_showroom' })}>See our wedding minisite showroom</a>.</p>
      </section>
      <footer className="border-t border-[#E8DFC9] px-5 py-6 text-center text-[10px] tracking-wide text-[#8B7B6B]">© {new Date().getFullYear()} Chartis &amp; Donis · Nairobi, Kenya · <a href="/" className="underline">Main website</a></footer>
    </main>
  );
};

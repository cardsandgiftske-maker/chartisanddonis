import React, { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Filter, MessageCircle, Sparkles, X } from 'lucide-react';
import { StudioSettings } from '../types';
import { getProductInquiryUrl } from '../services/whatsapp';

type CollectionKey = 'all' | 'classic' | 'luxe' | 'botanical' | 'contemporary';
type Design = {
  id: string; name: string; collection: Exclude<CollectionKey, 'all'>; description: string;
  materials: string; finish: string; palette: string[]; price: string; priceNote: string;
  image: string; format: string;
};

const photos = {
  paper: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=1200&auto=format&fit=crop',
  florals: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=1200&auto=format&fit=crop',
  box: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=1200&auto=format&fit=crop',
  passport: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?q=80&w=1200&auto=format&fit=crop',
  wedding: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
  keepsake: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=1200&auto=format&fit=crop',
};

const designs: Design[] = [
  { id:'CD-01', name:'The Heirloom', collection:'classic', description:'A refined invitation with generous white space, elegant serif typography and a timeless monogram.', materials:'Premium textured artcard', finish:'Champagne foil detail and optional wax seal', palette:['Warm ivory','Champagne gold','Soft taupe'], price:'KSh 250', priceNote:'per card · minimum 50', image:photos.paper, format:'14 × 20 cm flat or custom folded' },
  { id:'CD-02', name:'The Gilded Frame', collection:'classic', description:'A formal framed layout with delicate rules and a classic centred composition.', materials:'Premium artcard', finish:'Gold foil border and printed envelope', palette:['Ivory','Antique gold','Charcoal'], price:'KSh 250', priceNote:'per card · minimum 50', image:photos.paper, format:'Flat or folded invitation' },
  { id:'CD-03', name:'The Monogram Suite', collection:'classic', description:'A personalised initials-led suite for couples who love understated elegance.', materials:'Heavyweight artcard', finish:'Custom monogram, ribbon and envelope liner', palette:['Cream','Black','Gold'], price:'KSh 250', priceNote:'per card · minimum 50', image:photos.florals, format:'Invitation suite' },
  { id:'CD-04', name:'The Champagne Script', collection:'classic', description:'Soft calligraphy paired with clean editorial typography and subtle metallic accents.', materials:'Ivory cardstock', finish:'Script lettering and metallic accents', palette:['Champagne','Ivory','Warm grey'], price:'KSh 250', priceNote:'per card · minimum 50', image:photos.paper, format:'Flat or folded invitation' },
  { id:'CD-05', name:'The Wax-Sealed Letter', collection:'classic', description:'A romantic letter-style invitation finished with a custom seal and a tactile envelope.', materials:'Textured cardstock and premium envelope', finish:'Wax seal and satin ribbon', palette:['Oatmeal','Burgundy','Gold'], price:'Custom quote', priceNote:'depends on finishing', image:photos.florals, format:'Invitation with envelope' },
  { id:'CD-06', name:'The Editorial Fold', collection:'classic', description:'A contemporary folded invitation with a carefully structured information hierarchy.', materials:'Premium 300–400gsm cardstock', finish:'Printed detail with optional foil', palette:['Ivory','Stone','Black'], price:'Custom quote', priceNote:'depends on size and finish', image:photos.paper, format:'Folded invitation' },

  { id:'CD-07', name:'The Crystal Edit', collection:'luxe', description:'A clear acrylic invitation with refined typography and a clean, modern silhouette.', materials:'3mm clear acrylic', finish:'UV print or laser engraving', palette:['Clear','White','Gold'], price:'KSh 400', priceNote:'per card · minimum 50', image:photos.box, format:'Acrylic panel with envelope' },
  { id:'CD-08', name:'The Frosted Luxe', collection:'luxe', description:'A soft frosted finish gives this acrylic invitation a quiet, contemporary presence.', materials:'3mm frosted acrylic', finish:'White or metallic print', palette:['Frosted clear','Champagne','Ivory'], price:'KSh 400', priceNote:'per card · minimum 50', image:photos.box, format:'Acrylic panel' },
  { id:'CD-09', name:'The Mirror Monogram', collection:'luxe', description:'A statement acrylic suite with a dimensional mirror monogram as its focal point.', materials:'Clear acrylic and mirror acrylic', finish:'Laser-cut raised monogram', palette:['Clear','Gold mirror','Ivory'], price:'Custom quote', priceNote:'based on acrylic layers', image:photos.keepsake, format:'Layered acrylic invitation' },
  { id:'CD-10', name:'The Black-Tie Acrylic', collection:'luxe', description:'A dramatic dark invitation direction with high-contrast lettering and metallic detail.', materials:'Black or smoked acrylic', finish:'Gold or white UV print', palette:['Black','Gold','Smoke'], price:'Custom quote', priceNote:'based on material and finish', image:photos.box, format:'Acrylic panel' },
  { id:'CD-11', name:'The Keepsake Box Suite', collection:'luxe', description:'An invitation presented as a keepsake, with a personalised box and coordinated inserts.', materials:'Custom acrylic or paperboard box', finish:'Personalised lid branding and insert cards', palette:['Ivory','Gold','Burgundy'], price:'From KSh 3,500', priceNote:'paperboard box; acrylic box KSh 7,000', image:photos.box, format:'Boxed invitation suite' },
  { id:'CD-12', name:'The Gold-Edge Statement', collection:'luxe', description:'A premium invitation concept with metallic edging and a restrained luxury layout.', materials:'Heavyweight board or acrylic', finish:'Metallic edge detail and custom typography', palette:['Ivory','Gold','Sand'], price:'Custom quote', priceNote:'depends on material', image:photos.florals, format:'Premium invitation' },

  { id:'CD-13', name:'The Garden Vows', collection:'botanical', description:'Fine botanical linework frames the invitation without overpowering the wording.', materials:'Textured ivory cardstock', finish:'Botanical illustration and optional foil', palette:['Sage','Ivory','Soft gold'], price:'KSh 250', priceNote:'artcard starting price · minimum 50', image:photos.florals, format:'Flat or folded invitation' },
  { id:'CD-14', name:'The Wildflower Note', collection:'botanical', description:'Loose wildflower artwork and gentle colour create an intimate garden-inspired look.', materials:'Premium matte cardstock', finish:'Full-colour floral artwork', palette:['Blush','Sage','Cream'], price:'KSh 250', priceNote:'artcard starting price · minimum 50', image:photos.florals, format:'Flat invitation' },
  { id:'CD-15', name:'The Olive Branch', collection:'botanical', description:'Minimal olive branches and a warm neutral palette for a naturally elegant celebration.', materials:'Warm white artcard', finish:'Botanical illustration and envelope liner', palette:['Olive','Oat','Ivory'], price:'KSh 250', priceNote:'artcard starting price · minimum 50', image:photos.paper, format:'Flat or folded invitation' },
  { id:'CD-16', name:'The Blush Garden', collection:'botanical', description:'Romantic blush florals with graceful typography and a soft, feminine finish.', materials:'Matte artcard', finish:'Watercolour floral print', palette:['Blush pink','Beige','Ivory'], price:'KSh 250', priceNote:'artcard starting price · minimum 50', image:photos.florals, format:'Invitation suite' },
  { id:'CD-17', name:'The Terracotta Bloom', collection:'botanical', description:'Warm earth tones and botanical shapes bring a modern, organic character.', materials:'Natural textured cardstock', finish:'Earth-tone print and optional ribbon', palette:['Terracotta','Clay','Cream'], price:'Custom quote', priceNote:'depends on paper and finish', image:photos.florals, format:'Flat or folded invitation' },
  { id:'CD-18', name:'The Meadow Suite', collection:'botanical', description:'A coordinated floral stationery family designed to carry the same artwork across the event.', materials:'Premium cardstock', finish:'Matching RSVP, menu and place cards', palette:['Sage','Butter yellow','Ivory'], price:'Custom quote', priceNote:'suite pricing by quantity', image:photos.wedding, format:'Coordinated stationery suite' },

  { id:'CD-19', name:'The Passport Journal', collection:'contemporary', description:'A travel-inspired invitation designed as a miniature passport with coordinated information inserts.', materials:'Textured cover stock and inner pages', finish:'Foil title and eyelet or thread binding', palette:['Burgundy','Ivory','Gold'], price:'KSh 350', priceNote:'per card · minimum 50', image:photos.passport, format:'Passport invitation' },
  { id:'CD-20', name:'The Boarding Pass', collection:'contemporary', description:'A playful destination-wedding invitation inspired by boarding passes and travel tickets.', materials:'Premium cardstock', finish:'Ticket-style layout and perforation effect', palette:['Navy','Ivory','Gold'], price:'Custom quote', priceNote:'depends on inserts and finishing', image:photos.passport, format:'Ticket-style invitation' },
  { id:'CD-21', name:'The Gatefold Reveal', collection:'contemporary', description:'A multi-panel invitation that opens to reveal the celebration details in a considered sequence.', materials:'Heavyweight cardstock', finish:'Gatefold construction and ribbon closure', palette:['Burgundy','Blush','Cream'], price:'Custom quote', priceNote:'based on construction', image:photos.paper, format:'Gatefold invitation' },
  { id:'CD-22', name:'The Modern Pocket', collection:'contemporary', description:'A practical pocket-style suite that keeps the invitation, RSVP and event information together.', materials:'Premium cardstock and pocket envelope', finish:'Layered inserts and custom belly band', palette:['Charcoal','Ivory','Gold'], price:'Custom quote', priceNote:'depends on inserts', image:photos.paper, format:'Pocketfold invitation' },
  { id:'CD-23', name:'The Arch Minimalist', collection:'contemporary', description:'An architectural arch shape with minimal typography for a clean modern statement.', materials:'Acrylic or shaped cardstock', finish:'Precision cut and restrained print', palette:['Ivory','Sage','Champagne'], price:'Custom quote', priceNote:'depends on material and size', image:photos.keepsake, format:'Custom arch shape' },
  { id:'CD-24', name:'The Story Card', collection:'contemporary', description:'A modern multi-card set that tells guests everything they need to know, beautifully.', materials:'Layered artcard suite', finish:'Coordinated inserts and custom envelope', palette:['Burgundy','Sand','Ivory'], price:'Custom quote', priceNote:'based on suite contents', image:photos.wedding, format:'Multi-card invitation suite' },
];

const collections: { id: CollectionKey; name: string; subtitle: string; description: string; image: string }[] = [
  { id:'classic', name:'The Classic Collection', subtitle:'01 / TIMELESS ELEGANCE', description:'Refined typography, beautiful paper and details that never date.', image:photos.paper },
  { id:'luxe', name:'The Luxe Collection', subtitle:'02 / MATERIAL & FORM', description:'Acrylic, mirror accents and statement presentation for a lasting first impression.', image:photos.box },
  { id:'botanical', name:'The Botanical Collection', subtitle:'03 / ROMANTIC ARTISTRY', description:'Soft florals, organic shapes and considered colour palettes.', image:photos.florals },
  { id:'contemporary', name:'The Contemporary Collection', subtitle:'04 / DISTINCTIVE FORMAT', description:'Creative formats and modern layouts for couples who want something different.', image:photos.passport },
];

const collectionLabel: Record<Exclude<CollectionKey, 'all'>, string> = {
  classic:'Classic', luxe:'Luxe', botanical:'Botanical', contemporary:'Contemporary'
};

export const SignatureCollection: React.FC<{ settings: StudioSettings; onRequestQuote: (title?: string) => void }> = ({ settings, onRequestQuote }) => {
  const [filter, setFilter] = useState<CollectionKey>('all');
  const [selected, setSelected] = useState<Design | null>(null);
  const [query, setQuery] = useState('');
  const visible = useMemo(() => designs.filter(d => (filter === 'all' || d.collection === filter) && `${d.name} ${d.description} ${d.id}`.toLowerCase().includes(query.toLowerCase())), [filter, query]);
  const whatsapp = (d: Design) => getProductInquiryUrl(settings.whatsAppNumber, `${d.id} ${d.name}`, 'Signature Wedding Collection 2027');

  return <div className="bg-[#F8F5EF] text-[#28231F]">
    <section className="relative overflow-hidden bg-[#21191A] text-[#F8F4ED]">
      <div className="absolute inset-0 opacity-35"><img src="/assets/collections/signature-hero.png" alt="Chartis and Donis luxury wedding stationery" className="w-full h-full object-cover" /></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#21191A] via-[#21191A]/80 to-[#21191A]/20" />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-28 lg:py-32 grid lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-2xl">
          <div className="text-[10px] tracking-[0.35em] uppercase text-[#D6BD8A] mb-6 flex items-center gap-3"><span className="w-10 h-px bg-[#D6BD8A]"/> Chartis & Donis / 2027</div>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl leading-[0.98] font-light">An invitation<br/><em className="text-[#D6BD8A]">to remember.</em></h1>
          <p className="mt-7 text-sm sm:text-base leading-7 text-[#E6DED3] max-w-lg">Discover 24 signature wedding invitation concepts, thoughtfully designed across four distinct collections. Personalised for your story, palette and celebration.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#signature-designs" className="inline-flex items-center gap-3 px-6 py-3.5 bg-[#D6BD8A] text-[#241C1D] text-[10px] uppercase tracking-[0.2em] font-semibold hover:bg-[#E6D4AE] transition">Explore the designs <ArrowRight size={14}/></a>
            <button onClick={() => onRequestQuote('Signature Wedding Collection 2027')} className="px-6 py-3.5 border border-white/35 text-white text-[10px] uppercase tracking-[0.2em] hover:bg-white/10 transition">Request a consultation</button>
          </div>
        </div>
        <div className="hidden lg:block"><div className="ml-auto max-w-md border border-[#D6BD8A]/50 p-3"><img src="/assets/collections/signature-hero.png" alt="Ivory and burgundy wedding invitation suite with gold details" className="w-full aspect-[4/5] object-cover"/><div className="flex justify-between pt-3 text-[9px] uppercase tracking-[0.2em] text-[#D6BD8A]"><span>Signature Series</span><span>01 — 24</span></div></div></div>
      </div>
    </section>

    <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
      <div className="max-w-2xl mb-10"><div className="text-[10px] tracking-[0.3em] uppercase text-[#9A7845] mb-3">A considered collection</div><h2 className="font-serif text-4xl md:text-5xl font-normal">Four expressions of <em>your day.</em></h2><p className="mt-4 text-sm leading-7 text-[#766D63]">Choose a design direction, then make it yours. Every concept can be adapted to your names, wedding colours, wording and preferred finish.</p></div>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {collections.map((c, i) => <button key={c.id} onClick={() => {setFilter(c.id); document.getElementById('signature-designs')?.scrollIntoView({behavior:'smooth'});}} className="group text-left bg-white border border-[#E8E0D5] hover:border-[#B99B65] transition overflow-hidden">
          <div className="aspect-[4/3] overflow-hidden"><img src={c.image} alt={c.name} className="w-full h-full object-cover group-hover:scale-[1.04] transition duration-700"/></div>
          <div className="p-5"><div className="text-[9px] tracking-[0.2em] text-[#A17F4C] mb-2">{c.subtitle}</div><h3 className="font-serif text-2xl">{c.name}</h3><p className="mt-2 text-xs leading-5 text-[#766D63]">{c.description}</p><span className="mt-4 inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] font-semibold">Explore collection <ArrowUpRight size={13}/></span></div>
        </button>)}
      </div>
    </section>

    <section id="signature-designs" className="bg-[#F0EBE2] border-y border-[#E2D9CB]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9"><div><div className="text-[10px] tracking-[0.3em] uppercase text-[#9A7845] mb-3">The 2027 design library</div><h2 className="font-serif text-4xl md:text-5xl">Find your <em>signature.</em></h2><p className="text-sm text-[#766D63] mt-3">24 concepts · Four collections · Made personal in Nairobi</p></div><div className="relative w-full lg:w-72"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search designs..." className="w-full bg-transparent border-b border-[#BFB3A2] py-3 pr-3 text-sm outline-none focus:border-[#8B6D40] placeholder:text-[#968B7E]"/><Filter className="absolute right-0 top-3 text-[#8B6D40]" size={16}/></div></div>
        <div className="flex flex-wrap gap-2 mb-9">{([{id:'all',name:'All 24 designs'},...collections.map(c=>({id:c.id,name:c.name.replace('The ','')}))] as {id:CollectionKey;name:string}[]).map(c=><button key={c.id} onClick={()=>setFilter(c.id)} className={`px-4 py-2 text-[9px] uppercase tracking-[0.15em] border transition ${filter===c.id?'bg-[#2B2221] text-white border-[#2B2221]':'bg-transparent text-[#655B50] border-[#CFC5B8] hover:border-[#8B6D40]'}`}>{c.name}</button>)}</div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-9">
          {visible.map((d, i)=><article key={d.id} className="group">
            <button onClick={()=>setSelected(d)} className="block w-full text-left relative overflow-hidden bg-white">
              <div className="aspect-[4/4.7] overflow-hidden"><img src={d.image} alt={`${d.name} wedding invitation concept`} loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.035] transition duration-700"/></div>
              <span className="absolute top-4 left-4 bg-[#F8F5EF]/95 px-3 py-1.5 text-[9px] tracking-[0.18em] uppercase text-[#5D4B35]">{d.id}</span>
              <span className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-[#F8F5EF] text-[#2B2221] grid place-items-center opacity-0 group-hover:opacity-100 transition"><ArrowUpRight size={17}/></span>
            </button>
            <div className="pt-4 flex items-start justify-between gap-3"><div><div className="text-[9px] uppercase tracking-[0.18em] text-[#9A7845]">{collectionLabel[d.collection]}</div><h3 className="font-serif text-2xl mt-1">{d.name}</h3><p className="text-xs text-[#766D63] mt-1">{d.format}</p></div><div className="text-right shrink-0"><div className="text-xs font-semibold text-[#6D5130]">{d.price}</div><div className="text-[9px] text-[#8A8075] mt-1">{d.priceNote}</div></div></div>
            <div className="mt-4 flex gap-2"><button onClick={()=>setSelected(d)} className="flex-1 border border-[#CFC5B8] py-2.5 text-[9px] uppercase tracking-[0.16em] hover:border-[#8B6D40] transition">View details</button><a href={whatsapp(d)} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-4 bg-[#2B2221] text-white text-[9px] uppercase tracking-[0.12em] hover:bg-[#51383A] transition"><MessageCircle size={13}/> Enquire</a></div>
          </article>)}
        </div>
        {visible.length===0 && <div className="py-16 text-center text-sm text-[#766D63]">No designs match that search. Try another name or collection.</div>}
      </div>
    </section>

    <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20 grid lg:grid-cols-2 gap-12 items-center">
      <div><div className="text-[10px] tracking-[0.3em] uppercase text-[#9A7845] mb-3">Made for your celebration</div><h2 className="font-serif text-4xl md:text-5xl">Your palette.<br/><em>Your story.</em></h2><p className="mt-5 text-sm leading-7 text-[#766D63]">Use these designs as a starting point. We can personalise names, dates, wording, colours, sizes and finishing details, then coordinate matching stationery for your wedding day.</p><ul className="mt-6 space-y-3 text-xs text-[#5E554B]">{['Personalised names, dates and invitation wording','Choice of paper, acrylic and finishing options','Matching RSVP cards, menus and table details','Production guidance and a quotation before approval'].map(x=><li key={x} className="flex gap-3"><Check size={15} className="text-[#9A7845] shrink-0"/>{x}</li>)}</ul><button onClick={()=>onRequestQuote('Custom Signature Wedding Collection enquiry')} className="mt-8 inline-flex items-center gap-3 bg-[#2B2221] text-white px-6 py-3.5 text-[10px] uppercase tracking-[0.18em] hover:bg-[#51383A]">Create your invitation suite <ArrowRight size={14}/></button></div>
      <div className="relative"><img src="/assets/collections/signature-hero.png" alt="Burgundy and ivory invitation suite" className="w-full aspect-[5/4] object-cover"/><div className="absolute -bottom-5 -left-4 sm:-left-7 bg-[#D8C49D] text-[#2A211F] p-5 sm:p-7 max-w-[220px]"><Sparkles size={18}/><p className="font-serif text-2xl mt-3">The details make the memory.</p><p className="text-[9px] tracking-[0.15em] uppercase mt-3">Chartis & Donis · Nairobi</p></div></div>
    </section>

    {selected && <div className="fixed inset-0 z-[70] bg-[#171313]/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6" onClick={()=>setSelected(null)}><div role="dialog" aria-modal="true" className="bg-[#F8F5EF] w-full max-w-4xl max-h-[92vh] overflow-y-auto grid md:grid-cols-2 relative" onClick={e=>e.stopPropagation()}><button onClick={()=>setSelected(null)} aria-label="Close details" className="absolute top-3 right-3 z-10 bg-white/90 p-2"><X size={18}/></button><img src={selected.image} alt={selected.name} className="w-full h-full min-h-[300px] max-h-[600px] object-cover"/><div className="p-7 sm:p-10 flex flex-col"><div className="text-[10px] uppercase tracking-[0.2em] text-[#9A7845]">{selected.id} / {collectionLabel[selected.collection]}</div><h3 className="font-serif text-4xl mt-3">{selected.name}</h3><p className="text-sm leading-7 text-[#766D63] mt-5">{selected.description}</p><div className="border-t border-[#DED5C8] mt-7 pt-5 space-y-4 text-xs"><div><div className="uppercase tracking-[0.15em] text-[9px] text-[#9A7845] mb-1">Material</div>{selected.materials}</div><div><div className="uppercase tracking-[0.15em] text-[9px] text-[#9A7845] mb-1">Finishing</div>{selected.finish}</div><div><div className="uppercase tracking-[0.15em] text-[9px] text-[#9A7845] mb-1">Format</div>{selected.format}</div><div><div className="uppercase tracking-[0.15em] text-[9px] text-[#9A7845] mb-2">Colour direction</div><div className="flex flex-wrap gap-2">{selected.palette.map(p=><span key={p} className="px-3 py-1.5 border border-[#D4C9B9] text-[10px]">{p}</span>)}</div></div></div><div className="mt-auto pt-8"><div className="font-serif text-2xl">{selected.price}</div><p className="text-[10px] text-[#8A8075] mt-1">{selected.priceNote}. Final pricing confirmed after your brief.</p><a href={whatsapp(selected)} target="_blank" rel="noreferrer" className="mt-5 flex items-center justify-center gap-2 w-full bg-[#2B2221] text-white py-4 text-[10px] uppercase tracking-[0.16em]"><MessageCircle size={15}/> Enquire about this design</a><button onClick={()=>{onRequestQuote(`${selected.id} – ${selected.name}`);setSelected(null);}} className="w-full mt-3 py-3 border border-[#CFC5B8] text-[10px] uppercase tracking-[0.16em]">Request a formal quotation</button></div></div></div></div>}
  </div>;
};

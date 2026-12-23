import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Search, MessageCircle, Sparkles, ChevronRight, Package, ShieldCheck, Truck, Heart } from 'lucide-react';
import { Category, Project, StudioSettings } from '../types';
import { getProductInquiryUrl, formatWhatsAppNumber } from '../services/whatsapp';
import { trackEvent } from '../services/analytics';

interface StorefrontHomeProps {
  projects: Project[]; categories: Category[]; settings: StudioSettings;
  onSelectCategory: (id: string) => void; onSelectProject: (project: Project) => void;
  onOpenCollection: () => void; onRequestQuote: () => void;
}

const heroSlides = [
  { image: '/assets/portfolio/carole-john-pearl-acrylic-welcome-sign.jpg', title: 'A beautiful first impression', label: 'ACRYLIC WELCOME SIGN' },
  { image: '/assets/portfolio/apostolic-willis-frosted-invitation-suite.jpg', title: 'An invitation to remember', label: 'FROSTED INVITATION SUITE' },
  { image: '/assets/portfolio/sharon-owen-acrylic-wedding-card-box.jpg', title: 'Keepsakes made to last', label: 'PERSONALISED GIFT BOX' },
  { image: '/assets/portfolio/wedding-table-menu-number-3.jpg', title: 'Every detail, considered', label: 'WEDDING DAY STATIONERY' },
  { image: '/assets/portfolio/diana-charles-burgundy-invitation-suite.jpg', title: 'Your story, beautifully told', label: 'SIGNATURE INVITATION' },
  { image: '/assets/portfolio/bride-groom-floral-signage.jpg', title: 'Details that bring it together', label: 'EVENT SIGNAGE' },
  { image: '/assets/portfolio/olive-green-pampas-invitation-suite.jpg', title: 'A touch of natural elegance', label: 'BOTANICAL INVITATION' },
  { image: '/assets/portfolio/minimal-gold-table-number-1.jpg', title: 'The finishing touches', label: 'TABLE NUMBER' },
  { image: '/assets/instagram/gold-blue-invitation.webp', title: 'An invitation with presence', label: 'BESPOKE INVITATION SUITE' },
  { image: '/assets/instagram/acrylic-card-box.webp', title: 'A keepsake worth keeping', label: 'PERSONALISED ACRYLIC BOX' },
];

const instagramHighlights = [
  { image: '/assets/instagram/minisite-promo.webp', alt: 'Chartis and Donis wedding minisite promotion', category: 'WEDDING MINISITES', title: 'A wedding experience beyond the invite', href: 'https://showroom.chartisanddonis.co.ke/' },
  { image: '/assets/instagram/ring-holder.webp', alt: 'Personalised wedding ring holder keepsake', category: 'PERSONALISED KEEPSAKES', title: 'A little detail for the rings', href: 'https://www.instagram.com/p/DhFI42ZxhN6/' },
  { image: '/assets/instagram/gold-blue-invitation.webp', alt: 'Blue and gold bespoke wedding invitation suite', category: 'INVITATION SUITES', title: 'An invitation with presence', href: 'https://www.instagram.com/p/DgmeBIqKgkW/' },
  { image: '/assets/instagram/bride-groom-signage.webp', alt: 'Matching bride and groom wedding signs', category: 'WEDDING SIGNAGE', title: 'Details that guide the day', href: 'https://www.instagram.com/p/DghDUtWKElQ/' },
  { image: '/assets/instagram/nikkah-stationery.webp', alt: 'Nikkah ceremony stationery and certificate design', category: 'CEREMONY STATIONERY', title: 'A keepsake for a meaningful ceremony', href: 'https://www.instagram.com/p/DgZcsDLRonK/' },
  { image: '/assets/instagram/wedding-gift-boxes.webp', alt: 'Wedding gift box designs by Chartis and Donis', category: 'GIFT BOXES', title: 'Personalised gift presentation', href: 'https://www.instagram.com/p/DgX9vmUx663/' },
  { image: '/assets/instagram/acrylic-card-box.webp', alt: 'White personalised acrylic wedding card box', category: 'ACRYLIC KEEPSAKES', title: 'A keepsake worth keeping', href: 'https://www.instagram.com/p/DgMacpCxUGX/' },
  { image: '/assets/instagram/brown-invitation.webp', alt: 'Layered brown and gold wedding invitation suite', category: 'WEDDING INVITATIONS', title: 'A layered invitation suite', href: 'https://www.instagram.com/p/DgK5ui2xEGI/' },
  { image: '/assets/instagram/passport-invitation.webp', alt: 'Black and gold passport-style wedding invitation', category: 'PASSPORT INVITATIONS', title: 'An invitation with a twist', href: 'https://www.instagram.com/p/Df61fUsR9UJ/' },
];

export const StorefrontHome: React.FC<StorefrontHomeProps> = ({ projects, categories, settings, onSelectCategory, onSelectProject, onOpenCollection, onRequestQuote }) => {
  const [query, setQuery] = useState('');
  const [heroIndex, setHeroIndex] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setHeroIndex(index => (index + 1) % heroSlides.length), 5000);
    return () => window.clearInterval(timer);
  }, []);

  const [activeCategory, setActiveCategory] = useState('all');
  const [basket, setBasket] = useState<Project[]>(() => { try { return JSON.parse(localStorage.getItem('cd-enquiry-basket') || '[]'); } catch { return []; } });
  const [favourites, setFavourites] = useState<string[]>(() => { try { return JSON.parse(localStorage.getItem('cd-favourites') || '[]'); } catch { return []; } });
  const [basketOpen, setBasketOpen] = useState(false);
  const toggleFavourite = (id: string) => setFavourites(prev => { const next = prev.includes(id) ? prev.filter(x=>x!==id) : [...prev,id]; localStorage.setItem('cd-favourites', JSON.stringify(next)); return next; });
  const addToBasket = (project: Project) => {
    trackEvent('add_to_enquiry_basket', { item_name: project.title });
    setBasket(prev => { const next = prev.some(x=>x.id===project.id) ? prev : [...prev,project]; localStorage.setItem('cd-enquiry-basket', JSON.stringify(next)); return next; });
  };
  const removeFromBasket = (id: string) => setBasket(prev => { const next=prev.filter(x=>x.id!==id); localStorage.setItem('cd-enquiry-basket', JSON.stringify(next)); return next; });
  const sendBasket = () => { trackEvent('generate_lead', { method: 'whatsapp', form_name: 'enquiry_basket', item_count: basket.length }); const lines = basket.map(p=>`• ${p.title}${p.price ? ` — KSh ${p.price.toLocaleString()} ${p.priceUnit || ''}` : ' — quotation requested'}`); const msg = `Hello Chartis & Donis, I would like a quotation for these items:\n\n${lines.join('\n')}\n\nPlease advise on customisation, quantities and lead time.`; window.open(`https://wa.me/${formatWhatsAppNumber(settings.whatsAppNumber)}?text=${encodeURIComponent(msg)}`,'_blank','noopener,noreferrer'); };
  const publishedCategories = categories.filter(c => c.published).sort((a,b) => a.displayOrder-b.displayOrder);
  const featured = projects.filter(p => p.published).slice(0, 8);
  const filtered = useMemo(() => featured.filter(p => {
    const matchesText = `${p.title} ${p.description} ${p.tags.join(' ')}`.toLowerCase().includes(query.toLowerCase());
    return matchesText && (activeCategory === 'all' || p.categoryId === activeCategory);
  }), [featured, query, activeCategory]);
  const whatsapp = (p: Project) => getProductInquiryUrl(settings.whatsAppNumber, p.title, 'Website catalogue');

  return <div className="storefront">
    <div className="store-shop-tools"><button onClick={()=>setBasketOpen(!basketOpen)}>Enquiry basket ({basket.length})</button><span>{favourites.length} saved favourites</span></div>
    {basketOpen && <aside className="store-basket-panel"><button className="store-basket-close" onClick={()=>setBasketOpen(false)}>Close ×</button><h3>Your enquiry basket</h3>{basket.length===0?<p>Your basket is empty. Add products to request one combined quotation.</p>:<>{basket.map(item=><div className="store-basket-item" key={item.id}><span>{item.title}</span><button onClick={()=>removeFromBasket(item.id)}>Remove</button></div>)}<button className="store-btn store-btn-dark" onClick={sendBasket}>Send combined enquiry via WhatsApp</button></>}</aside>}
    <div className="store-benefits"><span><Package size={14}/> Custom-made in Nairobi</span><span><ShieldCheck size={14}/> Personalised designs</span><span><Truck size={14}/> Delivery arrangements available</span></div>
    <section className="store-hero">
      <div className="store-hero-copy"><div className="store-eyebrow"><Sparkles size={13}/> THE ART OF THOUGHTFUL DETAILS</div>
        <h1>Make every moment<br/><em>beautifully yours.</em></h1>
        <p>Discover wedding invitations, keepsake boxes, celebration stationery and personalised details, thoughtfully created for your special moments.</p>
        <div className="store-hero-actions"><button onClick={onOpenCollection} className="store-btn store-btn-dark">Explore signature designs <ArrowRight size={16}/></button><button onClick={onRequestQuote} className="store-btn store-btn-outline">Request a quotation</button></div>
        <div className="store-hero-note"><span></span> Designed and crafted with care in Nairobi, Kenya</div>
      </div>
      <div className="store-hero-image store-hero-slideshow">
        <img key={heroSlides[heroIndex].image} className="store-hero-slide-image" src={heroSlides[heroIndex].image} alt={heroSlides[heroIndex].label} fetchPriority={heroIndex === 0 ? "high" : "auto"} decoding="async"/>
        <div className="store-image-caption"><span>{heroSlides[heroIndex].label}</span><strong>{heroSlides[heroIndex].title}</strong></div>
        <div className="store-slide-controls">
          <button aria-label="Previous product" onClick={()=>setHeroIndex(index=>(index-1+heroSlides.length)%heroSlides.length)}>‹</button>
          <div className="store-slide-dots">{heroSlides.map((slide,index)=><button key={slide.image} aria-label={`Show slide ${index+1}`} className={index===heroIndex?'active':''} onClick={()=>setHeroIndex(index)}/>)}</div>
          <button aria-label="Next product" onClick={()=>setHeroIndex(index=>(index+1)%heroSlides.length)}>›</button>
        </div>
      </div>
    </section>

    <section className="store-section store-category-section"><div className="store-section-heading"><div><span className="store-kicker">SHOP BY CATEGORY</span><h2>Find just what you’re looking for.</h2></div><button className="store-text-link" onClick={() => onSelectCategory('all')}>View all categories <ArrowUpRight size={15}/></button></div>
      <div className="store-category-grid">{publishedCategories.slice(0,8).map((cat,i)=><button key={cat.id} className="store-category-card" onClick={()=>onSelectCategory(cat.id)}><div className="store-category-image"><img src={cat.coverImage} alt={cat.name} loading="lazy" decoding="async"/><span>0{i+1}</span></div><div className="store-category-meta"><div><h3>{cat.name}</h3><p>{cat.description}</p></div><ArrowUpRight size={17}/></div></button>)}</div>
    </section>

    <section className="store-promo"><div className="store-promo-image"><img src="/assets/collections/signature-hero.png" alt="Ivory and burgundy invitation suite" loading="lazy" decoding="async"/></div><div className="store-promo-copy"><span className="store-kicker">INTRODUCING · 2027</span><h2>The Signature<br/><em>Wedding Collection.</em></h2><p>Twenty-four design concepts across four distinct styles. Choose your favourite starting point, then personalise the details to tell your story.</p><button onClick={onOpenCollection} className="store-btn store-btn-light">Discover the collection <ArrowRight size={16}/></button></div></section>

    <section className="store-section store-products-section"><div className="store-section-heading store-products-heading"><div><span className="store-kicker">A FEW FAVOURITES</span><h2>Made to make an impression.</h2><p>Explore selected creations from our studio. Every detail can be tailored to your event.</p></div><div className="store-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search invitations, boxes, signage..."/></div></div>
      <div className="store-filter-row"><button className={activeCategory==='all'?'active':''} onClick={()=>setActiveCategory('all')}>All creations</button>{publishedCategories.slice(0,5).map(c=><button key={c.id} className={activeCategory===c.id?'active':''} onClick={()=>setActiveCategory(c.id)}>{c.name}</button>)}</div>
      <div className="store-product-grid">{filtered.slice(0,8).map((p,i)=>{const cat=categories.find(c=>c.id===p.categoryId);return <article className="store-product-card" key={p.id}><button className="store-product-image" onClick={()=>onSelectProject(p)}><img src={p.coverImage||p.images[0]} alt={p.title} loading="lazy" decoding="async"/><span className="store-product-tag">{i===0?'FEATURED':'MADE TO ORDER'}</span><span className="store-product-quick"><ArrowUpRight size={17}/></span></button><div className="store-product-info"><span>{cat?.name||'Custom creation'}</span><h3>{p.title}</h3><div className="store-product-bottom"><strong>{p.price ? `KSh ${p.price.toLocaleString()} ${p.priceUnit || ''}` : 'Price on request'}</strong><a href={whatsapp(p)} onClick={() => trackEvent('whatsapp_click', { placement: 'product_card', item_name: p.title })} target="_blank" rel="noreferrer"><MessageCircle size={15}/> Enquire</a></div><div className="store-card-actions"><button onClick={()=>addToBasket(p)}>Add to enquiry basket</button><button aria-label="Save favourite" onClick={()=>toggleFavourite(p.id)} className={favourites.includes(p.id)?'saved':''}><Heart size={15} fill={favourites.includes(p.id)?'currentColor':'none'}/>{favourites.includes(p.id)?'Saved':'Save'}</button></div></div></article>})}{filtered.length===0&&<div className="store-empty">No matching creations found. Try another search or browse all categories.</div>}</div>
      <div className="store-centre-action"><button onClick={onOpenCollection} className="store-btn store-btn-dark">Browse all signature designs <ArrowRight size={16}/></button></div>
    </section>
    <section className="store-section bg-[#F5F2EB] border-y border-[#E8DFC9]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="store-section-heading mb-8">
          <div><span className="store-kicker">FRESH FROM THE STUDIO</span><h2>Real work. Beautiful details.</h2><p>A closer look at recent invitations, keepsakes and wedding-day details created by Chartis &amp; Donis.</p></div>
          <a className="store-text-link" href="https://www.instagram.com/chartisanddoniske/" target="_blank" rel="noopener noreferrer">Follow our Instagram <ArrowUpRight size={15}/></a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {instagramHighlights.map((item) => (
            <a key={item.image} href={item.href} target="_blank" rel="noopener noreferrer" className="group block bg-[#FAF8F5] border border-[#E8DFC9] overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#EAE6DD]">
                <img src={item.image} alt={item.alt} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"/>
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 bg-gradient-to-t from-black/80 via-black/25 to-transparent text-white">
                  <span className="block text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-white/80 mb-1">{item.category}</span>
                  <h3 className="font-serif text-sm sm:text-base leading-snug">{item.title}</h3>
                </div>
              </div>
            </a>
          ))}
        </div>
        <div className="store-centre-action"><a href="https://www.instagram.com/chartisanddoniske/" target="_blank" rel="noopener noreferrer" className="store-btn store-btn-outline">See more studio work <ArrowUpRight size={16}/></a></div>
      </div>
    </section>
    <section className="store-service-strip"><div><Heart size={20}/><strong>Made personal</strong><span>Your names, colours and story.</span></div><div><Sparkles size={20}/><strong>Thoughtful finishing</strong><span>Paper, acrylic, foil and more.</span></div><div><MessageCircle size={20}/><strong>Personal assistance</strong><span>We help you choose the details.</span></div></section>
    <section className="store-bottom-cta"><span className="store-kicker">LET’S CREATE SOMETHING MEANINGFUL</span><h2>Have an idea in mind?</h2><p>Tell us about your celebration and we’ll help bring it to life.</p><button onClick={onRequestQuote} className="store-btn store-btn-dark">Start your enquiry <ChevronRight size={16}/></button></section>
  </div>;
};

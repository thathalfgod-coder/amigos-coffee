import { Analytics } from '@vercel/analytics/react';
import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, ArrowUpRight, Menu as MenuIcon, X, Instagram, MapPin, Clock3, Phone, Coffee, Star, Navigation, ChevronUp, Sparkles } from 'lucide-react';
import { cafe, menu } from './config';
import heroImage from './assets/amigos-hero.png';
import amigosLogo from './assets/amigos-logo.png';
import './style.css';

const photos = [
  { src: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1300&q=85', alt: 'Warm café interior with inviting tables', label: 'YOUR CORNER OF THE WORLD' },
  { src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=85', alt: 'Barista preparing a coffee by hand', label: 'MADE WITH A LITTLE CARE' },
  { src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=85', alt: 'Coffee shop seating and natural light', label: 'STAY A LITTLE LONGER' },
];

function App() {
  const featuredItems = [
    { category: 'CAFÉS', ...menu['CAFÉS'][0] },
    { category: 'CAFÉS', ...menu['CAFÉS'][2] },
    { category: 'MOJITOS', ...menu['MOJITOS'][3] },
    { category: 'MILKSHAKES', ...menu['MILKSHAKES'][1] },
    { category: 'FRAPPUCCINO', ...menu['FRAPPUCCINO'][3] },
    { category: 'CRÊPES', ...menu['CRÊPES'][2] },
  ];
  const [query, setQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const filteredMenu = useMemo(() => Object.entries(menu).map(([category, items]) => ({ category, items: items.filter(item => `${item.name} ${item.description}`.toLowerCase().includes(query.toLowerCase())) })).filter(group => group.items.length), [query]);
  React.useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const go = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMobileOpen(false); };
  const whatsappUrl = cafe.whatsapp ? `https://wa.me/${cafe.whatsapp}` : '';
  const mapsUrl = cafe.mapsUrl || (cafe.address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cafe.address)}` : '');

  return <>
    <div className="topline"><span>GOOD COFFEE. BETTER COMPANY.</span><span className="topline-right"><Sparkles size={12}/> MADE FOR THE MOMENTS THAT MATTER</span></div>
    <header className="header">
      <a className="brand" href="#home" onClick={e => { e.preventDefault(); go('home'); }} aria-label="AMIGOS home"><img className="brand-logo" src={amigosLogo} alt="Amigos Coffee official logo" /></a>
      <nav className={mobileOpen ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
        <button onClick={() => go('menu')}>Menu</button><button onClick={() => go('story')}>Our story</button><button onClick={() => go('gallery')}>The space</button><button onClick={() => go('visit')}>Find us</button>
        <button className="nav-cta" onClick={() => go('visit')}>Plan a visit <ArrowUpRight size={15}/></button>
      </nav>
      <button className="mobile-toggle" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <MenuIcon/>}</button>
    </header>

    <main>
      <section className="hero" id="home">
        <img className="hero-bg" src={heroImage} alt="Latte on a marble counter in a warmly lit coffee shop" />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="eyebrow"><span className="eyebrow-line"/> YOUR NEW FAVOURITE COFFEE SPOT</div>
          <h1>Good coffee.<br/><em>Better company.</em></h1>
          <p>For the slow mornings, the long conversations, and everything in between. Pull up a chair. You're among friends.</p>
          <div className="hero-actions"><button className="button button-gold" onClick={() => go('menu')}>Explore the menu <ArrowUpRight size={17}/></button><button className="button button-quiet" onClick={() => go('story')}>A little about us <ArrowRight size={16}/></button></div>
          <div className="hero-signoff"><span className="signoff-star">✳</span><span>MADE WITH CARE.<br/>SERVED WITH A SMILE.</span></div>
        </div>
        <div className="hero-index"><span>01</span><i/> GOOD THINGS TAKE TIME</div>
        <button className="scroll-cue" onClick={() => go('menu')}><ArrowDown size={15}/> SCROLL TO EXPLORE</button>
      </section>

      <div className="marquee" aria-label="Good coffee, good people, no rush"><div>GOOD COFFEE <b>✳</b> GOOD PEOPLE <b>✳</b> NO RUSH <b>✳</b> STAY A LITTLE LONGER <b>✳</b> GOOD COFFEE <b>✳</b> GOOD PEOPLE <b>✳</b></div></div>

      <section className="menu-preview-section section-wrap" id="menu">
        <div className="section-heading"><div><div className="eyebrow">A FIRST TASTE</div><h2>Something good<br/><em>is waiting.</em></h2></div><p>From the first espresso to a sweet little treat, here's a taste of what you'll find at AMIGOS.</p></div>
        <div className="featured-menu-grid">{featuredItems.map((item, i) => <article className="featured-menu-card" key={`${item.category}-${item.name}`}><div className="featured-menu-meta"><span>{item.category}</span><span>0{i + 1}</span></div><h3>{item.name}</h3><p>{item.description}</p><div className="featured-menu-bottom"><span>{item.price}</span><span>✳</span></div></article>)}</div>
        <div className="menu-preview-footer"><span>JUST A FEW FAVOURITES. THERE'S MORE TO DISCOVER.</span><button className="button button-gold" onClick={() => go('full-menu')}>Explore full menu <ArrowUpRight size={17}/></button></div>
      </section>

      <section className="menu-section section-wrap full-menu-section" id="full-menu">
        <div className="section-heading"><div><div className="eyebrow">THE COMPLETE LINE-UP</div><h2>Explore the<br/><em>full menu.</em></h2></div><p>Every category, every drink, every price. Just scroll through and find your next favourite.</p></div>
        <div className="menu-tools menu-tools-stacked"><label className="menu-search"><span className="sr-only">Search menu</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Find your favourite…"/><span>⌕</span></label><span className="menu-hint">{Object.values(menu).reduce((total, items) => total + items.length, 0)} GOOD THINGS TO CHOOSE FROM</span></div>
        <div className="menu-categories">{filteredMenu.length ? filteredMenu.map(({ category, items }) => <section className="menu-category" key={category}><div className="menu-category-heading"><span className="menu-category-mark">✳</span><h3>{category}</h3><span className="menu-category-count">{String(items.length).padStart(2, '0')} ITEMS</span></div><div className="menu-grid">{items.map((item, i) => <article className="menu-card" key={`${category}-${item.name}`}><div className="menu-card-top"><span className="menu-num">{String(i + 1).padStart(2, '0')}</span>{item.tag && <span className="menu-tag">{item.tag}</span>}<span className="menu-icon"><Coffee size={18}/></span></div><h4>{item.name}</h4><p>{item.description}</p><div className="menu-card-bottom"><span>{item.price}</span><span className="item-rule"/><span className="menu-star">✳</span></div></article>)}</div></section>) : <div className="empty-state">No menu items match that search. Try another name.</div>}</div>
        <p className="menu-note">Menu and prices are transcribed from the AMIGOS printed menu.</p>
      </section>

      <section className="story-section" id="story"><div className="story-visual"><img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=85" alt="Coffee being carefully prepared by a barista"/><div className="image-seal"><span>✳</span><small>MADE FOR<br/>GOOD COMPANY</small></div></div><div className="story-copy"><div className="eyebrow">A PLACE TO FEEL AT HOME</div><h2>Not just a coffee.<br/><em>A little ritual.</em></h2><p>We believe the best moments aren't always the big ones. Sometimes they're a familiar face behind the counter, a perfectly made coffee, or one more story before you head out.</p><p>AMIGOS is about making room for those moments. Come as you are, bring your people, and make yourself at home.</p><button className="text-link" onClick={() => go('visit')}>Come meet us <ArrowRight size={16}/></button><div className="handwritten">see you soon <span>♡</span></div></div></section>

      <section className="gallery-section section-wrap" id="gallery"><div className="section-heading gallery-heading"><div><div className="eyebrow">YOUR TABLE IS WAITING</div><h2>Stay for<br/><em>another one.</em></h2></div><p>A corner to catch up, a table to get things done, or simply somewhere to enjoy doing nothing at all.</p></div><div className="gallery-grid">{photos.map((photo, i) => <figure className={`gallery-card gallery-${i + 1}`} key={photo.src}><img src={photo.src} alt={photo.alt} loading="lazy"/><figcaption><span>0{i + 1}</span>{photo.label}</figcaption></figure>)}</div></section>

      <section className="quote-section"><div className="quote-ornament">✳</div><div className="quote-label">A LITTLE REMINDER</div><blockquote>Life is too short<br/>for <em>bad coffee</em><br/>and rushed mornings.</blockquote><div className="quote-foot"><span>THE AMIGOS WAY</span><span>✳ MADE FOR GOOD COMPANY</span></div></section>

      <section className="visit-section section-wrap" id="visit"><div className="visit-copy"><div className="eyebrow">COME FIND YOUR PEOPLE</div><h2>There's a seat<br/><em>with your name on it.</em></h2><p>Drop by for your daily coffee, meet a friend, or make a new one. We'd love to see you.</p><div className="visit-list"><div className="visit-row"><MapPin/><span><b>FIND US</b><small>{cafe.address || 'Café address to be added'}{!cafe.address && <em> Update before publishing</em>}</small></span></div>{cafe.hours.length > 0 && <div className="visit-row"><Clock3/><span><b>WHEN WE'RE OPEN</b><small>{cafe.hours.map(h => `${h[0]} · ${h[1]}`).join(' / ')}</small></span></div>}{cafe.phoneDisplay && <div className="visit-row"><Phone/><span><b>GIVE US A CALL</b><small>{cafe.phoneDisplay}</small></span></div>}</div><div className="visit-actions">{mapsUrl ? <a className="button button-gold" href={mapsUrl} target="_blank" rel="noreferrer">Get directions <Navigation size={16}/></a> : <span className="button button-disabled" title="Add the café address in src/config.js">Directions coming soon <MapPin size={16}/></span>}{whatsappUrl && <a className="button button-outline" href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp us <ArrowUpRight size={16}/></a>}</div></div><div className="visit-map">
          <iframe
            title="AMIGOS Café location on Google Maps"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3240.7694784461796!2d10.08802007629165!3d35.68267772989373!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fdc55cbfc7fb31%3A0x5fd039fe07a85458!2samigos%20caf%C3%A9!5e0!3m2!1sen!2stn!4v1796916102187!5m2!1sen!2stn"
            width="600"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
          <a className="map-caption" href={cafe.mapsUrl} target="_blank" rel="noreferrer">
            OPEN IN GOOGLE MAPS <ArrowUpRight size={14}/>
          </a>
        </div></section>
    </main>

    <footer className="footer"><div className="footer-main"><a className="brand footer-brand" href="#home" onClick={e => {e.preventDefault(); go('home');}}><img className="brand-logo footer-logo" src={amigosLogo} alt="Amigos Coffee official logo" /></a><div className="footer-promise">GOOD COFFEE.<br/><em>BETTER COMPANY.</em></div><div className="footer-social">{cafe.instagram ? <a href={cafe.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram/></a> : <span className="social-pending" title="Add Instagram URL in src/config.js"><Instagram/></span>}{whatsappUrl ? <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="WhatsApp"><Phone/></a> : <span className="social-pending" title="Add WhatsApp number in src/config.js"><Phone/></span>}</div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} AMIGOS COFFEE & COMPANY</span><span>MADE FOR THE LOVE OF COFFEE <Star size={11}/></span><button onClick={() => go('home')}>BACK TO TOP <ChevronUp size={13}/></button></div></footer>
    {showTop && <button className="back-top" aria-label="Back to top" onClick={() => go('home')}><ChevronUp/></button>}
  </>;
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <Analytics />
  </React.StrictMode>
);

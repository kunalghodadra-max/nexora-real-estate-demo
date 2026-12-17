
import { useState } from 'react';
import {
  ArrowRight, ArrowUpRight, Menu, X, MapPin,
  BedDouble, Bath, Maximize, Instagram, Facebook,
  Linkedin, Mail, Phone
} from 'lucide-react';

const properties = [
  {
    name: 'The Modern Estate',
    location: 'Beverly Hills, California',
    price: '$2,450,000',
    beds: 5,
    baths: 4,
    area: '4,200',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000'
  },
  {
    name: 'Oceanview Residence',
    location: 'Malibu, California',
    price: '$3,800,000',
    beds: 4,
    baths: 3,
    area: '3,600',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000'
  },
  {
    name: 'The Grand Retreat',
    location: 'Palm Springs, California',
    price: '$1,950,000',
    beds: 6,
    baths: 5,
    area: '5,100',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000'
  }
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#10100f]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#home" className="text-2xl font-bold tracking-[0.18em]">
            NEXORA<span className="text-[#c8a96b]">.</span>
            <span className="ml-2 text-xs font-normal tracking-[0.3em] text-stone-400">REALTY</span>
          </a>

          <nav className="hidden items-center gap-9 text-xs uppercase tracking-[0.18em] text-stone-300 md:flex">
            <a href="#home" className="hover:text-[#c8a96b]">Home</a>
            <a href="#properties" className="hover:text-[#c8a96b]">Properties</a>
            <a href="#about" className="hover:text-[#c8a96b]">About</a>
            <a href="#contact" className="hover:text-[#c8a96b]">Contact</a>
          </nav>

          <a href="#contact" className="hidden border border-[#c8a96b] px-5 py-3 text-xs uppercase tracking-widest text-[#c8a96b] transition hover:bg-[#c8a96b] hover:text-black md:block">
            Let's Talk <ArrowUpRight className="ml-2 inline" size={15}/>
          </a>

          <button className="text-white md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X/> : <Menu/>}
          </button>
        </div>

        {menuOpen && (
          <nav className="flex flex-col gap-5 border-t border-white/10 bg-[#10100f] px-6 py-6 text-sm uppercase tracking-widest md:hidden">
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#properties" onClick={closeMenu}>Properties</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </nav>
        )}
      </header>

      <section id="home" className="relative flex min-h-[750px] items-center overflow-hidden pt-24">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2000"
            alt="Luxury contemporary property"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/20"/>
          <div className="absolute inset-0 bg-black/20"/>
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-6 py-28">
          <p className="mb-7 text-xs uppercase tracking-[0.4em] text-[#d4b77d]">
            Exceptional properties · Extraordinary living
          </p>
          <h1 className="max-w-4xl font-['Playfair_Display'] text-5xl leading-tight md:text-7xl lg:text-8xl">
            Find Your Place
            <br/>
            <span className="italic text-[#d4b77d]">Beyond Ordinary.</span>
          </h1>
          <p className="mt-8 max-w-lg text-base leading-8 text-stone-300">
            Discover exceptional homes and remarkable spaces, curated for those who appreciate the art of fine living.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#properties" className="bg-[#c8a96b] px-7 py-4 text-xs font-bold uppercase tracking-widest text-black transition hover:bg-white">
              Explore Properties <ArrowRight className="ml-3 inline" size={16}/>
            </a>
            <a href="#about" className="border border-white/50 px-7 py-4 text-xs uppercase tracking-widest text-white transition hover:bg-white hover:text-black">
              Discover Nexora
            </a>
          </div>
          <div className="mt-20 flex gap-12 border-t border-white/20 pt-7">
            <div><p className="font-['Playfair_Display'] text-3xl">120+</p><p className="mt-2 text-[10px] uppercase tracking-widest text-stone-400">Properties</p></div>
            <div><p className="font-['Playfair_Display'] text-3xl">15+</p><p className="mt-2 text-[10px] uppercase tracking-widest text-stone-400">Years Experience</p></div>
            <div><p className="font-['Playfair_Display'] text-3xl">98%</p><p className="mt-2 text-[10px] uppercase tracking-widest text-stone-400">Client Satisfaction</p></div>
          </div>
        </div>
      </section>

      <section id="properties" className="bg-[#f2eee6] px-6 py-24 text-[#171714]">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#a17c3f]">A curated collection</p>
              <h2 className="font-['Playfair_Display'] text-4xl md:text-6xl">Featured Properties</h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-stone-600">
              Explore distinctive residences selected for their architecture, location and timeless character.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
              <article key={property.name} className="group bg-white">
                <div className="relative h-72 overflow-hidden">
                  <img src={property.image} alt={property.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/>
                  <span className="absolute left-5 top-5 bg-[#c8a96b] px-4 py-2 text-[10px] uppercase tracking-widest text-black">Exclusive</span>
                </div>
                <div className="p-7">
                  <p className="mb-3 flex items-center gap-2 text-xs text-stone-500"><MapPin size={14}/>{property.location}</p>
                  <h3 className="font-['Playfair_Display'] text-2xl">{property.name}</h3>
                  <p className="mt-4 text-xl font-semibold text-[#a17c3f]">{property.price}</p>
                  <div className="mt-6 flex flex-wrap gap-5 border-t border-stone-200 pt-5 text-xs text-stone-600">
                    <span><BedDouble className="mr-1 inline" size={15}/>{property.beds} Beds</span>
                    <span><Bath className="mr-1 inline" size={15}/>{property.baths} Baths</span>
                    <span><Maximize className="mr-1 inline" size={15}/>{property.area} Sq Ft</span>
                  </div>
                  <a href="#contact" className="mt-7 flex items-center justify-between border-t border-stone-200 pt-5 text-xs font-bold uppercase tracking-widest">
                    Enquire Now <ArrowUpRight size={17}/>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="grid bg-[#171714] md:grid-cols-2">
        <div className="min-h-[450px]">
          <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200" alt="Elegant luxury interior" className="h-full w-full object-cover"/>
        </div>
        <div className="flex flex-col justify-center px-8 py-20 md:px-16 lg:px-24">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#c8a96b]">The Nexora difference</p>
          <h2 className="font-['Playfair_Display'] text-4xl leading-tight md:text-5xl">Real Estate, <span className="italic text-[#c8a96b]">Reimagined.</span></h2>
          <p className="mt-7 text-sm leading-8 text-stone-400">
            We believe finding a home should be as remarkable as the home itself. Our approach combines local insight, thoughtful guidance and a commitment to exceptional service.
          </p>
          <a href="#contact" className="mt-9 w-fit border-b border-[#c8a96b] pb-3 text-xs uppercase tracking-widest text-[#c8a96b]">
            Get to know us <ArrowRight className="ml-3 inline" size={15}/>
          </a>
        </div>
      </section>

      <section className="bg-[#c8a96b] px-6 py-20 text-center text-[#171714]">
        <p className="text-xs uppercase tracking-[0.3em]">Your next chapter starts here</p>
        <h2 className="mx-auto mt-5 max-w-3xl font-['Playfair_Display'] text-4xl md:text-6xl">A Remarkable Home Awaits.</h2>
        <a href="#contact" className="mt-9 inline-flex items-center gap-3 border border-black px-7 py-4 text-xs font-bold uppercase tracking-widest transition hover:bg-black hover:text-white">
          Begin Your Journey <ArrowUpRight size={16}/>
        </a>
      </section>

      <footer id="contact" className="bg-[#10100f] px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-[0.15em]">NEXORA<span className="text-[#c8a96b]">.</span></h2>
            <p className="mt-3 text-xs uppercase tracking-[0.3em] text-stone-500">Realty · Exceptional Living</p>
            <p className="mt-7 max-w-sm text-sm leading-7 text-stone-400">
              A thoughtful approach to discovering exceptional properties and extraordinary living.
            </p>
            <div className="mt-7 flex gap-5 text-stone-400">
              <a href="#contact" aria-label="Instagram"><Instagram/></a>
              <a href="#contact" aria-label="Facebook"><Facebook/></a>
              <a href="#contact" aria-label="LinkedIn"><Linkedin/></a>
            </div>
          </div>
          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[#c8a96b]">Let's connect</p>
            <a href="mailto:hello@nexorarealty.com" className="mb-5 flex items-center gap-4 text-sm text-stone-300"><Mail className="text-[#c8a96b]"/> hello@nexorarealty.com</a>
            <a href="tel:+12125550100" className="flex items-center gap-4 text-sm text-stone-300"><Phone className="text-[#c8a96b]"/> +1 (212) 555-0100</a>
            <p className="mt-8 text-xs leading-6 text-stone-500">Demo contact details only. Replace with the client's real business information before delivery.</p>
          </div>
        </div>
        <div className="mx-auto mt-16 max-w-7xl border-t border-white/10 pt-7 text-xs text-stone-500">
          © {new Date().getFullYear()} NEXORA REALTY. Demo concept by NEXORA.
        </div>
      </footer>
    </main>
  );
}

import * as DialogPrimitive from "@radix-ui/react-dialog";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Clock3,
  Copy,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Share2,
  Sparkles,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";

import heroMaggi from "@/assets/jinus-hero-maggi.jpg";
import momosImage from "@/assets/jinus-momos.jpg";
import bhelImage from "@/assets/jinus-bhel.jpg";
import friendsImage from "@/assets/jinus-friends.jpg";
import counterImage from "@/assets/jinus-counter.jpg";
import { Button } from "@/components/ui/button";
import { type MenuCategory, restaurantConfig as config } from "@/lib/restaurant-config";
import { cn } from "@/lib/utils";

const categories: Array<{ id: MenuCategory; label: string }> = [
  { id: "maggi", label: "Maggi" },
  { id: "momos", label: "Momos" },
  { id: "bhel", label: "Chinese Bhel" },
  { id: "drinks", label: "Drinks / BYOB" },
];

const gallery = [
  { src: momosImage, alt: "A shared plate of steamed and pan-seared momos with red chutney", caption: "Hands off the last momo", shape: "portrait" },
  { src: counterImage, alt: "Noodles being tossed in a steaming wok at a warm street-food counter", caption: "Hot wok, late clock", shape: "tall" },
  { src: bhelImage, alt: "A steel plate piled with crunchy Chinese bhel", caption: "Crunch level: serious", shape: "wide" },
  { src: friendsImage, alt: "Friends sharing noodles and momos around a casual table", caption: "Good company required", shape: "wide" },
  { src: heroMaggi, alt: "Spicy masala Maggi in a red enamel bowl", caption: "The midnight bowl", shape: "square" },
  { src: momosImage, alt: "Friends dipping hot momos into spicy red chutney", caption: "Dip. Bite. Repeat.", shape: "wide" },
] as const;

function BadgeLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className={cn("brand-badge", compact && "brand-badge-small")} aria-label="Jinu's Corner temporary badge">
      <span className="brand-badge-top">Kharghar</span>
      <strong>Jinu's</strong>
      <span>Corner</span>
      {!compact && <small>Maggi · Momos · Bhel</small>}
    </div>
  );
}

function FoodImage({
  src,
  alt,
  className,
  eager = false,
  width,
  height,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  width: number;
  height: number;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className={cn("image-fallback", className)} role="img" aria-label={`${alt} — image unavailable`}>
        <UtensilsCrossed aria-hidden="true" />
        <span>Fresh plate incoming</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      width={width}
      height={height}
      onError={() => setFailed(true)}
    />
  );
}

function whatsappUrl(message: string) {
  if (!config.whatsappNumber) return null;
  return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function MissingContactButton({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Button
      type="button"
      variant="diner"
      className={className}
      onClick={() => toast("Contact number coming soon", { description: "Jinu's Corner will add its confirmed number here." })}
    >
      {children}
    </Button>
  );
}

export function RestaurantPage() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState<MenuCategory>("maggi");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [introVisible, setIntroVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) setIntroVisible(false);
    const timer = window.setTimeout(() => setIntroVisible(false), 850);
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const available = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(available > 0 ? Math.min(100, (window.scrollY / available) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") setLightboxIndex((lightboxIndex + 1) % gallery.length);
      if (event.key === "ArrowLeft") setLightboxIndex((lightboxIndex - 1 + gallery.length) % gallery.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  const currentItems = useMemo(() => config.menu[category], [category]);
  const activeGalleryImage = lightboxIndex === null ? undefined : gallery[lightboxIndex];

  const handleWhatsApp = (message: string) => {
    const url = whatsappUrl(message);
    if (!url) {
      toast("WhatsApp number coming soon", { description: "The confirmed number still needs to be added." });
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(config.address);
      toast.success("Address copied", { description: config.address, icon: <Check aria-hidden="true" /> });
    } catch {
      toast.error("Could not copy the address", { description: "Please copy it manually: Shilp Chowk, Kharghar" });
    }
  };

  const shareSpot = async () => {
    const shareData = { title: config.name, text: `Let's go to ${config.name} in Kharghar.`, url: window.location.href };
    try {
      if (navigator.share) await navigator.share(shareData);
      else {
        await navigator.clipboard.writeText(window.location.href);
        toast.success("Link copied — send it to the group chat");
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      toast.error("Could not share this spot");
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Restaurant",
            name: config.name,
            address: {
              "@type": "PostalAddress",
              streetAddress: "Shilp Chowk",
              addressLocality: "Kharghar",
              addressRegion: "Maharashtra",
              addressCountry: "IN",
            },
            servesCuisine: ["Maggi", "Momos", "Chinese Bhel"],
          }),
        }}
      />

      {introVisible && (
        <div className="intro-screen" aria-hidden="true">
          <div className="intro-stamp"><BadgeLogo /></div>
        </div>
      )}

      <header className={cn("site-header", scrolled && "site-header-solid")}>
        <div className="nav-shell">
          <a href="#top" className="nav-logo" aria-label="Jinu's Corner home"><BadgeLogo compact /></a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {[
              ["Menu", "menu"], ["Vibe", "vibe"], ["Gallery", "gallery"], ["Location", "location"], ["Contact", "contact"],
            ].map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
          <Button variant="diner" size="sm" className="desktop-whatsapp" onClick={() => handleWhatsApp("Hey Jinu's Corner! What's cooking tonight?")}>
            <MessageCircle aria-hidden="true" /> WhatsApp
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="mobile-menu-button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
        {menuOpen && (
          <nav id="mobile-menu" className="mobile-nav" aria-label="Mobile navigation">
            {["menu", "vibe", "gallery", "location", "contact"].map((id) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{id}</a>
            ))}
          </nav>
        )}
        <div className="scroll-track" aria-hidden="true"><span style={{ width: `${scrollProgress}%` }} /></div>
      </header>

      <main id="top">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <span className="stamp-label hero-kicker"><Sparkles aria-hidden="true" /> Maggi · Momos · Chinese Bhel</span>
            <h1 id="hero-title"><span>Kharghar's</span><span>Late-Night</span><span>Food Spot</span></h1>
            <p>Steamy Maggi, plump Momos, crunchy Chinese Bhel and a casual BYOB-friendly hangout vibe. Bring the gang. Come hungry.</p>
            <div className="hero-actions">
              <Button asChild variant="diner" size="lg"><a href="#menu">View menu <ArrowDown aria-hidden="true" /></a></Button>
              <Button asChild variant="outlineDiner" size="lg"><a href={config.mapsUrl} target="_blank" rel="noreferrer"><MapPin aria-hidden="true" /> Get directions</a></Button>
            </div>
            <div className="hero-location"><MapPin aria-hidden="true" /> {config.address}</div>
          </div>
          <div className="hero-art" aria-label="A bowl of Jinu's Corner-style masala Maggi">
            <div className="hero-photo-frame">
              <FoodImage src={heroMaggi} alt="Spicy masala Maggi in a red enamel bowl" eager width={1408} height={1104} />
              <span className="photo-tape" aria-hidden="true" />
            </div>
            <div className="hero-badge"><BadgeLogo /></div>
            <span className="doodle doodle-star" aria-hidden="true">✦</span>
            <span className="doodle doodle-steam" aria-hidden="true">〰<br />〰</span>
            <span className="sticker sticker-one">Come hungry!</span>
          </div>
        </section>
        <div className="marquee" aria-label="Late-night cravings: Maggi, Momos, Chinese Bhel and good company">
          <div className="marquee-track">
            <span>Maggi</span><i>✦</i><span>Momos</span><i>✦</i><span>Chinese Bhel</span><i>✦</i><span>Good company</span><i>✦</i>
            <span aria-hidden="true">Maggi</span><i aria-hidden="true">✦</i><span aria-hidden="true">Momos</span><i aria-hidden="true">✦</i><span aria-hidden="true">Chinese Bhel</span><i aria-hidden="true">✦</i><span aria-hidden="true">Good company</span><i aria-hidden="true">✦</i>
          </div>
        </div>

        <section id="vibe" className="vibe-section section-pad" data-reveal>
          <div className="section-heading vibe-heading">
            <span className="stamp-label">The vibe</span>
            <h2>Pull up a chair.<br /><em>Pass the plate.</em></h2>
            <p>For the “one quick bite” that turns into another round. Meet your people, order for the table, and let the late-night cravings do the rest.</p>
          </div>
          <div className="vibe-collage">
            <figure className="collage-card collage-one">
              <FoodImage src={friendsImage} alt="Friends sharing quick plates at a casual table" width={1200} height={912} />
              <figcaption>messy in the best way</figcaption>
            </figure>
            <figure className="collage-card collage-two">
              <FoodImage src={counterImage} alt="A steaming wok at a warm late-night food counter" width={1008} height={1200} />
              <figcaption>late-night plates</figcaption>
            </figure>
            <figure className="collage-card collage-three">
              <FoodImage src={momosImage} alt="A table-sized plate of momos with chutney" width={1008} height={1200} />
              <figcaption>come hungry</figcaption>
            </figure>
          </div>
          <div className="expect-row" aria-label="What to expect">
            {[["01", "Bold flavours"], ["02", "Casual seating"], ["03", "BYOB-friendly vibe"]].map(([number, label]) => (
              <div key={number}><span>{number}</span><strong>{label}</strong></div>
            ))}
          </div>
        </section>

        <section id="menu" className="menu-section section-pad" data-reveal>
          <div className="section-heading menu-heading">
            <span className="stamp-label stamp-label-light">The menu</span>
            <h2>Pick your <em>craving.</em></h2>
            <p>Menu names and prices below are clearly marked samples until Jinu's Corner confirms the final list.</p>
          </div>
          <div className="featured-row">
            <div>
              <span>Start here · sample pick</span>
              <h3>Maggi + Momos for the table</h3>
              <p>One hot bowl. One plate to share. Zero overthinking.</p>
            </div>
            <Button variant="mustard" onClick={() => handleWhatsApp("Hey Jinu's Corner! What should we order for the table tonight?")}>
              Ask on WhatsApp <MessageCircle aria-hidden="true" />
            </Button>
          </div>
          <div className="category-tabs" role="tablist" aria-label="Menu categories">
            {categories.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={category === item.id ? "mustard" : "tabDiner"}
                role="tab"
                aria-selected={category === item.id}
                onClick={() => setCategory(item.id)}
              >{item.label}</Button>
            ))}
          </div>
          <div className="menu-grid" role="tabpanel" aria-live="polite">
            {currentItems.map((item, index) => (
              <article className={cn("menu-card", index % 2 === 1 && "menu-card-alt")} key={item.name}>
                <div className="menu-card-top">
                  <div><span className="item-number">0{index + 1}</span><h3>{item.name}</h3></div>
                  <strong>{item.price}</strong>
                </div>
                <p>{item.description}</p>
                <div className="tag-row">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <Button variant="menuAsk" onClick={() => handleWhatsApp(`Hey Jinu's Corner! Is the ${item.name} available tonight?`)}>
                  Ask about this <ChevronRight aria-hidden="true" />
                </Button>
              </article>
            ))}
          </div>
          <p className="menu-note">Sample menu for layout preview. Final items, prices and availability may change.</p>
        </section>

        <section id="gallery" className="gallery-section section-pad" data-reveal>
          <div className="section-heading gallery-heading">
            <span className="stamp-label">From the table</span>
            <h2>Looks good.<br /><em>Tastes louder.</em></h2>
          </div>
          <div className="gallery-grid">
            {gallery.map((image, index) => (
              <button className={cn("gallery-card", `gallery-${image.shape}`)} key={`${image.caption}-${index}`} onClick={() => setLightboxIndex(index)} aria-label={`Open image: ${image.caption}`}>
                <FoodImage src={image.src} alt={image.alt} width={index === 0 || index === 5 ? 1008 : index === 1 ? 1008 : 1200} height={index === 0 || index === 1 || index === 5 ? 1200 : 912} />
                <span>{image.caption}</span>
              </button>
            ))}
          </div>
          <Button asChild variant="outlineDiner" size="lg" className="instagram-button">
            <a href={config.instagramUrl} target="_blank" rel="noreferrer"><Instagram aria-hidden="true" /> Follow us {config.instagramHandle}</a>
          </Button>
        </section>

        <section id="location" className="location-section section-pad" data-reveal>
          <div className="map-preview">
            <div className="map-grid" aria-hidden="true" />
            <div className="map-pin-large"><MapPin aria-hidden="true" /></div>
            <span className="map-road road-one" aria-hidden="true" /><span className="map-road road-two" aria-hidden="true" />
            <div className="map-label">Shilp Chowk<br /><small>Kharghar</small></div>
            <Button asChild variant="diner" className="map-button"><a href={config.mapsUrl} target="_blank" rel="noreferrer"><MapPin aria-hidden="true" /> Open in Google Maps</a></Button>
          </div>
          <div className="location-card">
            <span className="stamp-label stamp-label-light">Find us</span>
            <h2>See you at<br /><em>Shilp Chowk.</em></h2>
            <dl>
              <div><dt><MapPin aria-hidden="true" /> Address</dt><dd>{config.address}</dd></div>
              <div><dt><Clock3 aria-hidden="true" /> Timings</dt><dd>{config.timings}<span>Replace when confirmed</span></dd></div>
              <div><dt><Phone aria-hidden="true" /> Contact</dt><dd>Number to be confirmed<span>Replace when confirmed</span></dd></div>
            </dl>
            <div className="location-actions">
              <Button asChild variant="mustard"><a href={config.mapsUrl} target="_blank" rel="noreferrer">Get directions <ArrowRight aria-hidden="true" /></a></Button>
              <Button variant="outlineLight" onClick={copyAddress}><Copy aria-hidden="true" /> Copy address</Button>
            </div>
          </div>
        </section>

        <section id="contact" className="closing-section">
          <div className="closing-badge"><BadgeLogo /></div>
          <p>One more plate?</p>
          <h2>Come for the Maggi.<br /><em>Stay for the vibe.</em></h2>
          <div className="closing-actions">
            <Button variant="mustard" onClick={() => handleWhatsApp("Hey Jinu's Corner! We're planning to drop by. What's cooking?")}><MessageCircle aria-hidden="true" /> WhatsApp</Button>
            {config.phoneNumber ? (
              <Button asChild variant="outlineLight"><a href={`tel:${config.phoneNumber}`}><Phone aria-hidden="true" /> Call</a></Button>
            ) : (
              <MissingContactButton className="outline-light-look"><Phone aria-hidden="true" /> Call</MissingContactButton>
            )}
            <Button asChild variant="outlineLight"><a href={config.mapsUrl} target="_blank" rel="noreferrer"><MapPin aria-hidden="true" /> Directions</a></Button>
            <Button asChild variant="outlineLight"><a href={config.instagramUrl} target="_blank" rel="noreferrer"><Instagram aria-hidden="true" /> Instagram</a></Button>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div><strong>{config.name}</strong><span>{config.address}</span></div>
        <Button variant="ghostLight" size="sm" onClick={shareSpot}><Share2 aria-hidden="true" /> Share this spot</Button>
        <small>© {new Date().getFullYear()} {config.name}. Good food, good mood.</small>
      </footer>

      <div className="mobile-action-bar" aria-label="Quick actions">
        <Button variant="mobileAction" onClick={() => handleWhatsApp("Hey Jinu's Corner! What's cooking tonight?")}><MessageCircle aria-hidden="true" /><span>WhatsApp</span></Button>
        {config.phoneNumber ? <Button asChild variant="mobileAction"><a href={`tel:${config.phoneNumber}`}><Phone aria-hidden="true" /><span>Call</span></a></Button> : <Button variant="mobileAction" onClick={() => toast("Contact number coming soon")}><Phone aria-hidden="true" /><span>Call</span></Button>}
        <Button asChild variant="mobileAction"><a href={config.mapsUrl} target="_blank" rel="noreferrer"><MapPin aria-hidden="true" /><span>Directions</span></a></Button>
      </div>

      <Button type="button" variant="floating" size="icon" className="floating-whatsapp" aria-label="Chat with Jinu's Corner on WhatsApp" onClick={() => handleWhatsApp("Hey Jinu's Corner! What's cooking tonight?")}><MessageCircle aria-hidden="true" /></Button>

      <DialogPrimitive.Root open={lightboxIndex !== null} onOpenChange={(open) => !open && setLightboxIndex(null)}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="lightbox-overlay" />
          <DialogPrimitive.Content className="lightbox-content" aria-describedby="lightbox-caption">
            {lightboxIndex !== null && activeGalleryImage && (
              <>
                <DialogPrimitive.Title className="sr-only">Gallery image {lightboxIndex + 1} of {gallery.length}</DialogPrimitive.Title>
                <FoodImage src={activeGalleryImage.src} alt={activeGalleryImage.alt} width={1200} height={1200} />
                <p id="lightbox-caption">{activeGalleryImage.caption}</p>
                <Button variant="lightbox" size="icon" className="lightbox-prev" onClick={() => setLightboxIndex((lightboxIndex - 1 + gallery.length) % gallery.length)} aria-label="Previous image"><ArrowLeft /></Button>
                <Button variant="lightbox" size="icon" className="lightbox-next" onClick={() => setLightboxIndex((lightboxIndex + 1) % gallery.length)} aria-label="Next image"><ArrowRight /></Button>
                <DialogPrimitive.Close asChild><Button variant="lightbox" size="icon" className="lightbox-close" aria-label="Close gallery"><X /></Button></DialogPrimitive.Close>
              </>
            )}
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </>
  );
}

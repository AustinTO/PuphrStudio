import { StudioNav, StudioFooter, ProductSection, ProductDirectory, ProductDetail, TechnologyPage, InsightsPage, AboutPage, ClientWorkPage, ClientDetailPage, NotFoundPage } from "./Portfolio";
import { products, productPath, productRoutes } from "./products";
import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";
import ContactVerification from "@/components/ContactVerification";
import ParallaxBackground from "@/components/ParallaxBackground";
import { Toaster } from "@/components/ui/toaster";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { ServiceDetailPage, ServicesIndexPage, services } from "@/Services";
import ufoWinsLandscape1 from "../../UFOWinsLandscape1.webp";
import ufoWinsLandscape2 from "../../UFOWinsLandscape2.webp";
import comfortClemson1 from "../../ComfortClemson1.webp";
import comfortClemson2 from "../../comfortclemson2bot.webp";
import comfortClemson3 from "../../ComfortClemson3.webp";
import michaelRashkinSanity1 from "../../michaelrashkinsanityscreenshot.webp";
import michaelRashkinSanity2 from "../../michaelrashkinsanityscreenshot2.webp";
import puphrStudioLogo from "../../puphr_studio.webp";
import rightRepairHero from "../../rightrepairheroscreenshot.webp";
import rightRepairServices from "../../rightrepairservicesscreenshot.webp";
import rightRepairStory from "../../rightrepairstoryscreenshot.webp";
import rightRepairContact from "../../rightrepaircontactscreenshot.webp";
import rightRepairInsightsHub1 from "../../rightrepairinsightshub1.webp";
import rightRepairInsightsHub2 from "../../rightrepairinsightshub2.webp";
import popDocHero from "../../popdochero1.webp";
import popDocQuiz from "../../popdocquiz2.webp";
import popDocTestimonials from "../../popdoctestimonials3.webp";
import popDocProducts from "../../popdocproducts4.webp";
import popDocSanityStudio from "../../popdocsanitystudio5.webp";
import popDocCartBag from "../../popdoccartbag6.webp";

type MediaSlide = {
  src: string;
  type: "image" | "video" | "embed";
};

type Project = {
  name: string;
  outcome: string;
  bullets: string[];
  image?: string;
  carouselImages?: string[];
  mediaSlides?: MediaSlide[];
  mediaAspectClass?: string;
  mediaFitClass?: string;
  badge?: string;
  caseTitle?: string;
  problem?: string;
  build?: string;
  result?: string;
};

type ContactFormState = {
  name: string;
  company: string;
  email: string;
  website: string;
  message: string;
  needs: string[];
};

const needOptions = [
  "My site looks outdated",
  "I need a new website",
  "I need better local SEO",
  "I need branding help",
  "My forms/email/hosting are messy",
  "I need ecommerce or content publishing",
  "I need a mobile app or custom software",
  "I need product launch, growth or automation help",
];

const defaultContactForm: ContactFormState = {
  name: "",
  company: "",
  email: "",
  website: "",
  message: "",
  needs: [],
};

const serviceCards = [
  { title: "Modern Websites", href: "/services/modern-websites/" },
  { title: "Modern Ecommerce", href: "/services/modern-ecommerce/" },
  { title: "Growth & Integrations", href: "/services/growth-integrations/" },
  { title: "Puphr Care+", href: "/services/care-plus/" },
  { title: "Product Launch & Growth", href: "/services/product-launch-growth/" },
];

const improvementCards = [
  {
    title: "Modern Websites",
    body: "Fast, secure business websites built for clear communication, strong search foundations, easy content management, and room to grow.",
  },
  {
    title: "Modern Ecommerce",
    body: "Shopify commerce with a more distinctive storefront, better content, dependable infrastructure, and integrations chosen around the business.",
  },
  {
    title: "Growth & Integrations",
    body: "Search visibility, booking, CRM connections, automation, analytics, databases, APIs, and other systems that create practical value.",
  },
  {
    title: "Puphr Care+",
    body: "Reliable hosting, monitoring, maintenance, content support, and personable technical help that continue after launch.",
  },
  {
    title: "Brand & Trust",
    body: "Sharper visual systems, clearer messaging, and safer customer touchpoints that help the business look as credible as it really is.",
  },
  {
    title: "Right-sized Technology",
    body: "Start with the leanest dependable system that meets the need. Add advanced capabilities only when they earn their place.",
  },
];

const offerCards = [
  {
    badge: "Starter",
    title: "Presence Polish",
    bestFor: "Best for refreshes",
    forText: "For businesses with a decent site that needs to stop looking dated.",
    includes: [
      "Homepage refresh",
      "Copy tightening",
      "Mobile cleanup",
      "SEO and AEO cleanup",
    ],
  },
  {
    badge: "Most Popular",
    title: "Trust Launch",
    bestFor: "Best for new builds",
    forText: "For businesses that need a new site, message, and launch path.",
    includes: [
      "Landing page or small site",
      "Brand direction",
      "Conversion copy",
      "Spam-protected contact flow",
      "Secure hosting and launch support",
    ],
  },
  {
    badge: "Advanced",
    title: "Studio Site System",
    bestFor: "Best for content brands",
    forText: "For brands that need publishing, ecommerce, or content control.",
    includes: [
      "Visual content editor",
      "Blog or insights hub",
      "Reusable page sections",
      "Secure forms and deployment pipeline",
    ],
  },
  {
    badge: "Local Growth",
    title: "Local Authority Buildout",
    bestFor: "Best for local services",
    forText: "For service businesses that need to rank, explain, and convert.",
    includes: [
      "Local landing pages",
      "Service pages",
      "FAQ and AEO content",
      "Google Business Profile alignment",
      "Review and proof structure",
    ],
  },
];

const processSteps = [
  ["Audit", "Find the trust leaks, unclear pages, weak CTAs, search gaps, and fragile technical pieces."],
  ["Strategy", "Shape the offer, page structure, proof, copy, brand direction, and launch path."],
  ["Build", "Design and implement the site, forms, content structure, analytics, hosting, and core SEO/AEO pieces."],
  ["Launch", "Check performance, mobile behavior, DNS, SSL, contact delivery, and post-launch reliability."],
  ["Support", "Keep the system practical with content updates, improvements, and technical cleanup when needed."],
];

const featuredProjects: Project[] = [
  {
    name: "therightrepair.com",
    badge: "Case Study",
    caseTitle: "Turning a local repair company into a credible premium brand",
    problem: "The existing presence did not match the quality of the work or the trust needed for local property and repair decisions.",
    build: "Custom logo and vector icon system, fast website, service structure, local answer-engine content, and secure contact flow.",
    result: "A more ownable brand, clearer services, stronger local positioning, and a cleaner path from search to contact.",
    outcome:
      "Turned a local contractor into a polished, trustworthy brand that looks established and captures real leads without the usual form and inbox failures.",
    carouselImages: [
      rightRepairHero,
      rightRepairServices,
      rightRepairStory,
      rightRepairContact,
      rightRepairInsightsHub1,
      rightRepairInsightsHub2,
    ],
    bullets: [
      "Unique vector-based custom icon pack and logo design that gave the brand a more ownable look",
      "AI search and answer engine optimization focused on appearing in common local maintenance and property questions",
      "Spam-resistant contact flow that still lets real customers get through",
      "Email, hosting, and delivery set up to stay fast, reliable, and professional",
    ],
  },
  {
    name: "PopDoc Supplements",
    badge: "Case Study",
    caseTitle: "Making a supplement brand feel premium, modern, and shoppable",
    problem: "The brand needed a storefront that felt trustworthy, guided shoppers, and supported repeat engagement.",
    build: "Custom storefront, popup cart, quiz flow, testimonial structure, Sanity content system, and conversion-focused pages.",
    result: "A premium shopping experience with stronger content control and more paths from interest to purchase.",
    outcome:
      "Built a conversion-focused supplement storefront that keeps the brand feeling premium while creating more ways for shoppers to engage, return, and buy again.",
    carouselImages: [
      popDocHero,
      popDocQuiz,
      popDocTestimonials,
      popDocProducts,
      popDocSanityStudio,
      popDocCartBag,
    ],
    bullets: [
      "Custom storefront and popup cart designed to reduce friction and keep purchase momentum high",
      "Sanity-driven content engine for fast updates, scheduled publishing, and long-term growth",
      "Quiz flows, personalized content, and outreach systems built to support retention, not just first purchase",
    ],
  },
  {
    name: "michaelrashkin.com",
    badge: "Case Study",
    caseTitle: "Giving a health expert a publishing-ready credibility platform",
    problem: "The expert presence needed to feel authoritative while making ongoing publishing manageable.",
    build: "Editorial design, content workflows, protected forms, video-forward proof, and a publishing system built for steady updates.",
    result: "A cleaner authority platform that supports credibility, repeat readership, and simpler operations.",
    outcome:
      "Built a publication platform that feels authoritative and easy to manage, with a publishing workflow that supports steady expert-led content.",
    mediaSlides: [
      {
        src: "https://customer-blertdcu1j6vaebg.cloudflarestream.com/903053eba9b7ff6d610d30dd0df37624/iframe?autoplay=true&muted=true&loop=true&preload=auto",
        type: "embed",
      },
      {
        src: "https://customer-blertdcu1j6vaebg.cloudflarestream.com/63896eb05579a610a9286389d986f59d/iframe?autoplay=true&muted=true&loop=true&preload=auto",
        type: "embed",
      },
      { src: michaelRashkinSanity1, type: "image" },
      { src: michaelRashkinSanity2, type: "image" },
    ],
    bullets: [
      "Editorial design and publishing flow built around clarity, trust, and repeat readership",
      "Content system supports live editing, scheduling, and cleaner publishing operations",
      "Protected forms and secure hosting choices keep the platform usable and stable",
    ],
  },
];

const selectedProjects: Project[] = [
  {
    name: "UFO Racing",
    outcome:
      "Replaced an outdated WordPress site and costly legacy GoDaddy setup with a sharper brand, a fast modern website, and reliable hosting backed by personable support.",
    carouselImages: [ufoWinsLandscape1, ufoWinsLandscape2],
    bullets: [
      "Modernized the site design and logo so the public presence better fits the performance brand",
      "Resolved TLS certificate and legacy hosting issues that had made the old setup unreliable",
      "Kept the build intentionally lean and easy to maintain instead of adding integrations the business did not need",
    ],
  },
  {
    name: "thinkcleanllc.com",
    outcome:
      "Helped a local service business look more credible, explain its offer clearly, and support bookings with a cleaner customer path.",
    mediaSlides: [
      {
        src: "https://customer-blertdcu1j6vaebg.cloudflarestream.com/98efc982355eb2fcf85a5d04aa20c172/iframe?autoplay=true&muted=true&loop=true&preload=auto",
        type: "embed",
      },
    ],
    bullets: [
      "Local-service structure built to support search visibility and trust",
      "Quote and contact flow hardened without making it annoying for real customers",
      "Fast delivery and clear service pages that hold up over time",
    ],
  },
  {
    name: "Comfort Inn Clemson",
    outcome:
      "Gave the property a cleaner, more direct booking-friendly presence that feels easier to trust and easier to use across devices.",
    carouselImages: [comfortClemson1, comfortClemson2, comfortClemson3],
    mediaFitClass: "object-contain",
    bullets: [
      "Clearer hotel presentation built to help guests find what they need quickly",
      "Secure chatbot and contact paths that support real customer questions without adding clutter",
      "Cloudflare-backed setup focused on speed, uptime, and a smoother guest experience",
    ],
  },
];

function ImageCarousel({
  images,
  slides,
  label,
  fitClass = "object-cover",
}: {
  images: string[];
  slides?: MediaSlide[];
  label: string;
  fitClass?: string;
}) {
  const mediaSlides = slides ?? images.map((src) => ({ src, type: "image" as const }));
  const [index, setIndex] = useState(0);

  const previous = () => setIndex((current) => (current === 0 ? mediaSlides.length - 1 : current - 1));
  const next = () => setIndex((current) => (current === mediaSlides.length - 1 ? 0 : current + 1));

  return (
    <div className="relative h-full w-full overflow-hidden bg-black/40">
      {mediaSlides[index].type === "video" ? (
        <video
          key={mediaSlides[index].src}
          src={mediaSlides[index].src}
          aria-label={`${label} preview video ${index + 1}`}
          className={`h-full w-full ${fitClass}`}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      ) : mediaSlides[index].type === "embed" ? (
        <iframe
          key={mediaSlides[index].src}
          src={mediaSlides[index].src}
          title={`${label} preview video ${index + 1}`}
          className="h-full w-full border-0"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <img
          src={mediaSlides[index].src}
          alt={`${label} screenshot ${index + 1}`}
          className={`h-full w-full ${fitClass}`}
          loading="eager"
        />
      )}

      {mediaSlides.length > 1 ? (
        <>
          <button
            type="button"
            onClick={previous}
            aria-label={`Previous ${label} screenshot`}
            className="absolute left-3 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full border border-white/40 bg-black/50 text-xl text-white backdrop-blur-sm transition hover:bg-black/70"
          >
            ‹
          </button>

          <button
            type="button"
            onClick={next}
            aria-label={`Next ${label} screenshot`}
            className="absolute right-3 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full border border-white/40 bg-black/50 text-xl text-white backdrop-blur-sm transition hover:bg-black/70"
          >
            ›
          </button>

          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
            {mediaSlides.map((_, dotIndex) => (
              <button
                key={dotIndex}
                type="button"
                onClick={() => setIndex(dotIndex)}
                aria-label={`Show ${label} screenshot ${dotIndex + 1}`}
                className={`h-2.5 w-2.5 rounded-full transition ${
                  dotIndex === index ? "bg-white" : "bg-white/45"
                }`}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <div className="max-w-4xl">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary/90">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">{title}</h2>
      <p className="mt-4 text-base leading-8 text-foreground/78 sm:text-lg">{body}</p>
    </div>
  );
}

function InfoCard({ title, body }: { title: string; body: string }) {
  return (
    <article className="rounded-[1.25rem] border border-white/10 bg-card/62 p-5 text-left backdrop-blur-sm transition hover:-translate-y-1 hover:border-primary/40">
      <h3 className="text-xl font-bold text-foreground">{title}</h3>
      <p className="mt-3 text-base leading-7 text-foreground/76">{body}</p>
    </article>
  );
}

function OfferCard({
  badge,
  title,
  bestFor,
  forText,
  includes,
}: {
  badge: string;
  title: string;
  bestFor: string;
  forText: string;
  includes: string[];
}) {
  return (
    <article className="flex h-full flex-col rounded-[1.5rem] border border-white/10 bg-background/72 p-6 shadow-[0_18px_60px_rgba(4,18,21,0.28)] backdrop-blur-md transition hover:-translate-y-1 hover:border-primary/40">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
          {badge}
        </span>
        <span className="text-sm font-semibold text-secondary">{bestFor}</span>
      </div>
      <h3 className="mt-5 text-2xl font-bold text-foreground">{title}</h3>
      <p className="mt-3 text-base leading-7 text-foreground/78">{forText}</p>
      <ul className="mt-5 flex-1 space-y-3 text-base leading-6 text-foreground/76">
        {includes.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <a
        href="#contact"
        className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:bg-primary/10"
      >
        Request a Presence Check
      </a>
    </article>
  );
}

function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  return (
    <article
      className={`group overflow-hidden rounded-[1.75rem] border border-white/10 bg-card/72 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-primary/50 ${
        featured ? "shadow-[0_24px_80px_rgba(4,18,21,0.45)]" : ""
      }`}
    >
      <div className={`${project.mediaAspectClass ?? "aspect-[16/10]"} overflow-hidden border-b border-white/10`}>
        {project.carouselImages || project.mediaSlides ? (
          <ImageCarousel
            images={project.carouselImages ?? []}
            slides={project.mediaSlides}
            label={project.name}
            fitClass={project.mediaFitClass}
          />
        ) : (
          <img
            src={project.image}
            alt={`${project.name} project preview`}
            className={`h-full w-full ${project.mediaFitClass ?? "object-cover"} transition duration-500 group-hover:scale-105`}
            loading="lazy"
          />
        )}
      </div>

      <div className={featured ? "p-7 sm:p-8" : "p-6"}>
        <div className="flex flex-wrap items-center gap-3">
          {project.badge ? (
            <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
              {project.badge}
            </span>
          ) : null}
          <h3 className={`${featured ? "text-3xl" : "text-2xl"} font-bold text-foreground`}>{project.name}</h3>
        </div>

        <p className={`${featured ? "mt-4 text-lg leading-8 text-foreground/88" : "mt-3 text-base leading-7 text-foreground/82"}`}>
          {project.outcome}
        </p>

        <ul className={`${featured ? "mt-5 space-y-3 text-base leading-7 text-foreground/78" : "mt-4 space-y-2.5 text-base leading-7 text-foreground/75"}`}>
          {project.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3">
              <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function CaseStudyCard({ project }: { project: Project }) {
  return (
    <article className="grid overflow-hidden rounded-[1.75rem] border border-white/10 bg-card/72 backdrop-blur-sm lg:grid-cols-[1.25fr_0.75fr]">
      <div className="aspect-[16/10] overflow-hidden border-b border-white/10 lg:border-b-0 lg:border-r">
        <ImageCarousel
          images={project.carouselImages ?? []}
          slides={project.mediaSlides}
          label={project.name}
          fitClass={project.mediaFitClass}
        />
      </div>
      <div className="p-6 sm:p-8">
        <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
          {project.badge}
        </span>
        <h3 className="mt-4 text-2xl font-bold leading-tight text-foreground sm:text-3xl">{project.caseTitle}</h3>
        <p className="mt-5 text-base leading-7 text-foreground/78">{project.problem}</p>
        <ul className="mt-6 space-y-3 text-base leading-7 text-foreground/76">
          {[project.build, project.result, ...project.bullets.slice(0, 1)].map((bullet) => (
            <li key={bullet} className="flex gap-3">
              <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function HomePage() {
  const { toast } = useToast();
  const [contactForm, setContactForm] = useState<ContactFormState>(defaultContactForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showFloatingCta, setShowFloatingCta] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const [turnstileToken, setTurnstileToken] = useState("");
  const [verificationAttempt, setVerificationAttempt] = useState(0);
  const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT ||
    "https://puphr-resend.austintaylorodell.workers.dev/";
  const contactSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY || "0x4AAAAAAG-BZCPIcADgclzx";

  useEffect(() => {
    const updateFloatingCta = () => {
      const heroBottom = heroRef.current?.getBoundingClientRect().bottom ?? 0;
      setShowFloatingCta(heroBottom <= 0);
    };

    updateFloatingCta();
    window.addEventListener("scroll", updateFloatingCta, { passive: true });
    window.addEventListener("resize", updateFloatingCta);

    return () => {
      window.removeEventListener("scroll", updateFloatingCta);
      window.removeEventListener("resize", updateFloatingCta);
    };
  }, []);

  const updateContactField =
    (field: keyof Omit<ContactFormState, "needs">) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setContactForm((current) => ({ ...current, [field]: event.target.value }));
    };

  const toggleNeed = (need: string) => (event: ChangeEvent<HTMLInputElement>) => {
    setContactForm((current) => ({
      ...current,
      needs: event.target.checked
        ? [...current.needs, need]
        : current.needs.filter((item) => item !== need),
    }));
  };

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting || !turnstileToken) return;

    setIsSubmitting(true);

    try {
      const response = await fetch(contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: contactForm.name,
          email: contactForm.email,
          message: [
            contactForm.message.trim(),
            contactForm.company && `Company: ${contactForm.company}`,
            contactForm.website && `Website: ${contactForm.website}`,
            contactForm.needs.length > 0 && `Needs: ${contactForm.needs.join(", ")}`,
          ].filter(Boolean).join("\n\n"),
          turnstileToken,
        }),
      });

      if (!response.ok) {
        const message = response.status === 429
          ? "Too many attempts. Wait a minute and try again."
          : "The form did not send. Please try again or email contact@puphr.com.";
        throw new Error(message);
      }

      setContactForm(defaultContactForm);
      toast({
        title: "Message sent",
        description: "Thanks. Puphr Studio will get back to you soon.",
      });
    } catch (error) {
      toast({
        title: "Message failed",
        description:
          error instanceof Error
            ? error.message
            : "The form did not send. Please try again or email contact@puphr.com.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
      setTurnstileToken("");
      setVerificationAttempt(previous => previous + 1);
    }
  };

  return (
    <div className="relative min-h-screen">
      <ParallaxBackground />
      <Toaster />
      <StudioNav />
      <main className="relative z-10 px-4 pb-28 pt-8 sm:px-6 sm:pb-16 lg:px-8">
        <section ref={heroRef} className="mx-auto max-w-7xl pt-8">
          <div className="grid min-h-[680px] gap-12 rounded-[2rem] border border-white/10 bg-background/72 p-6 backdrop-blur-md sm:p-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center lg:p-14">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/90">Puphr Studio</p>
              <h1 className="mt-4 max-w-5xl text-4xl font-bold leading-tight sm:text-6xl lg:text-7xl">Distinctive digital experiences. <span className="text-accent">Built from the ground up.</span></h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-foreground/84 sm:text-xl">
                We design modern websites, mobile applications and intelligent software systems. Independent products and client builds, shaped around real problems and engineered to grow.
              </p>
              <p className="mt-6 max-w-3xl rounded-2xl border border-white/10 bg-white/5 p-4 text-base font-semibold leading-7 text-foreground/82">
                Design polish from a creative studio. Technical discipline from an IT and cybersecurity company. Real products, from first idea to launch.
              </p>

              <div className="mx-auto mt-6 flex max-w-[220px] justify-center lg:hidden">
                <img
                  src={puphrStudioLogo}
                  alt="Puphr Studio icon"
                  className="animate-swim h-44 w-44 object-contain"
                  style={{ objectPosition: "center 54%" }}
                />
              </div>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-primary/50 bg-primary px-7 py-3 text-base font-semibold text-primary-foreground transition hover:brightness-105"
                >
                  Start a Project
                </a>
                <a
                  href="/products/"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 py-3 text-base font-semibold text-foreground transition hover:border-white/25 hover:bg-white/10"
                >
                  Explore Our Products
                </a>
                <a
                  href="tel:+18645392435"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 py-3 text-base font-semibold text-foreground transition hover:border-white/25 hover:bg-white/10 sm:hidden"
                >
                  Call (864) 539-2435
                </a>
              </div>

              <p className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-foreground/62">
                Websites · Ecommerce · Mobile apps · Product growth · Care+
              </p>
            </div>

            <div className="relative">
              <div className="mx-auto hidden max-w-[340px] justify-center lg:flex">
                <img
                  src={puphrStudioLogo}
                  alt="Puphr Studio icon"
                  className="animate-swim h-56 w-56 object-contain sm:h-72 sm:w-72"
                  style={{ objectPosition: "center 54%" }}
                />
              </div>
              <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-card/50 p-4 backdrop-blur-sm">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-primary/85">
                  Ways Puphr Can Help
                </p>
                <div className="grid grid-cols-2 gap-3">
                {serviceCards.map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    className="rounded-2xl border border-white/10 bg-background/70 px-4 py-4 text-sm font-semibold leading-5 text-foreground/86"
                  >
                    {item.title}
                  </a>
                ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="studio-philosophy-title" className="mx-auto mt-8 max-w-7xl">
          <div className="grid gap-5 rounded-[1.5rem] border border-white/10 bg-card/58 p-5 backdrop-blur-sm sm:p-7 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-10">
            <div className="border-l-2 border-primary pl-4 sm:pl-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">A note from the founder</p>
              <h2 id="studio-philosophy-title" className="mt-2 text-2xl font-bold leading-tight text-foreground sm:text-3xl">Engineering with intent.</h2>
              <p className="mt-2 text-sm font-medium leading-6 text-foreground/75">Curiosity drives innovation. Consideration drives quality.</p>
            </div>
            <div>
              <p className="text-base leading-7 text-foreground/80">I use AI to explore possibilities and challenge assumptions, while taking responsibility for understanding the code and owning the decisions behind it. I approach emerging technology and infrastructure with the same care: every dependency should earn its place.</p>
              <a href="/about/#philosophy" className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">Read my philosophy <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </section>

        <section id="featured-work" className="mx-auto mt-14 max-w-7xl">
          <SectionHeading
            eyebrow="Featured Work"
            title="Real builds. Real businesses. Real trust problems solved."
            body="The work shows what the pitch means in practice: clearer positioning, stronger first impressions, safer contact paths, and sites that feel credible before the first conversation."
          />

          <div className="mt-8 space-y-8">
            {featuredProjects.map((project) => (
              <CaseStudyCard key={project.name} project={project} />
            ))}
          </div>
        </section>

        <ProductSection />
        <section className="mx-auto mt-20 max-w-7xl">
          <SectionHeading
            eyebrow="What Puphr Studio Does"
            title="Build what you need now, with room for what comes next."
            body="Some businesses need a polished, dependable website. Others need commerce, publishing, booking, automation, or connected systems. Puphr recommends the smallest useful foundation and expands it only when the added capability serves a real purpose."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {improvementCards.map((card) => (
              <InfoCard key={card.title} title={card.title} body={card.body} />
            ))}
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-7xl rounded-[1.5rem] border border-primary/20 bg-card/80 p-6 sm:p-8">
            <SectionHeading eyebrow="Product engineering" title="From first idea to a product that grows." body="Our own apps combine product design, software engineering, search-led growth and secure infrastructure. From custom Rive experiences and geometry engines to native real-time video transport, we build the underlying technology when the product demands it."/>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="/technology/" className="rounded-full border border-primary/40 px-5 py-3 font-semibold text-primary">Explore our technology</a>
              <a href="/labs/bleachers/" className="rounded-full border border-primary/40 px-5 py-3 font-semibold text-primary">Bleachers · Media over QUIC</a>
              <a href="/services/product-launch-growth/" className="rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground">Product Launch & Growth</a>
            </div>
        </section>
        <section id="beyond-wordpress" className="mx-auto mt-20 max-w-7xl scroll-mt-8">
          <div className="rounded-[2rem] border border-primary/20 bg-primary/10 p-6 backdrop-blur-md sm:p-8 lg:p-10">
            <SectionHeading
              eyebrow="A Foundational Philosophy and Service Offering"
              title="Beyond WordPress"
              body="Modern websites should be fast, secure, flexible, and easy to evolve—not held together by unnecessary themes, plugins, and legacy hosting products. Puphr Studio chooses a cleaner technology foundation around what each business actually needs."
            />

            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              <article className="rounded-[1.5rem] border border-white/10 bg-background/60 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-secondary">Move beyond</p>
                <h3 className="mt-3 text-2xl font-bold text-foreground">Complexity that no longer earns its place.</h3>
                <p className="mt-4 text-base leading-7 text-foreground/76">
                  Puphr modernizes outdated, plugin-heavy, or expensive legacy websites with fewer brittle dependencies,
                  stronger technical foundations, and a clearer path forward.
                </p>
              </article>

              <article className="rounded-[1.5rem] border border-white/10 bg-background/60 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Built for what comes next</p>
                <h3 className="mt-3 text-2xl font-bold text-foreground">Lean by default. Expandable by design.</h3>
                <p className="mt-4 text-base leading-7 text-foreground/76">
                  Start with a fast, secure, easy-to-maintain site. Add content management, ecommerce, booking, CRM,
                  automation, analytics, AI, or custom integrations only when they create meaningful value.
                </p>
              </article>
            </div>

            <div className="mt-6 flex flex-col gap-4 rounded-[1.5rem] border border-white/10 bg-card/55 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Modernization in practice</p>
                <p className="mt-2 max-w-4xl text-base leading-7 text-foreground/78">
                  UFO Racing chose a lean Beyond WordPress overhaul: a refreshed site and logo, corrected TLS and legacy
                  hosting problems, dependable hosting, and personable support—without integrations the business did not need.
                </p>
              </div>
              <a
                href="#contact"
                className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:bg-primary/10"
              >
                Discuss a Modernization
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto mt-20 max-w-7xl">
          <SectionHeading
            eyebrow="Ways to Work Together"
            title="Clear builds. Defined scope. No mystery agency fog."
            body="Most builds are fixed-scope, 2 to 6 week projects with clear deliverables and a launch-ready finish."
          />
          <div className="mt-8 grid gap-5 lg:grid-cols-2 xl:grid-cols-4">
            {offerCards.map((offer) => (
              <OfferCard key={offer.title} {...offer} />
            ))}
          </div>
        </section>

        <section className="mx-auto mt-20 max-w-7xl">
          <SectionHeading
            eyebrow="More Selected Work"
            title="Different markets, same goal: make the business easier to trust."
            body="Local service brands, performance products, hospitality, health brands, ecommerce, consultants, and community projects all need a clearer public presence."
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {selectedProjects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </section>

        <ProductSection labs />
        <section className="mx-auto mt-20 max-w-7xl">
          <SectionHeading
            eyebrow="Process"
            title="A practical path from messy presence to launch-ready system."
            body="The work starts with clarity, then moves through strategy, build, launch, and support so the final site is not just prettier. It is easier to run."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-5">
            {processSteps.map(([title, body], index) => (
              <article key={title} className="rounded-[1.25rem] border border-white/10 bg-card/62 p-5 backdrop-blur-sm">
                <span className="text-sm font-bold text-secondary">0{index + 1}</span>
                <h3 className="mt-3 text-xl font-bold text-foreground">{title}</h3>
                <p className="mt-3 text-base leading-7 text-foreground/75">{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-20 max-w-7xl">
          <div className="grid gap-8 rounded-[2rem] border border-primary/20 bg-primary/10 p-6 backdrop-blur-md sm:p-8 lg:grid-cols-[1fr_0.75fr] lg:p-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary/90">Presence Check</p>
              <h2 className="mt-3 text-3xl font-bold leading-tight text-foreground sm:text-5xl">
                Not sure what you need?
              </h2>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-foreground/80">
                Get a Puphr Studio Presence Check. It reviews homepage clarity, mobile experience, local SEO basics,
                contact form friction, trust signals, speed, security fundamentals, and brand consistency.
              </p>
            </div>
            <div className="flex items-center">
              <a
                href="#contact"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-secondary/50 bg-secondary px-7 py-3 text-base font-semibold text-secondary-foreground transition hover:brightness-105"
              >
                Request a Presence Check
              </a>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto mt-20 max-w-7xl scroll-mt-8">
          <div className="rounded-[2rem] border border-white/10 bg-background/72 p-6 backdrop-blur-md sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary/90">Ready for a stronger presence</p>
                <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-foreground sm:text-5xl">
                  Tell us what feels broken. We will help sort the next move.
                </h2>
                <p className="mt-5 max-w-3xl text-lg leading-8 text-foreground/78">
                  Tell us what you want to build, improve or launch. We help with brand, websites, mobile software, growth systems and the technical foundations behind them.
                </p>
                <p className="mt-5 text-2xl font-bold leading-tight text-foreground">
                  Build the next useful version of your business.
                </p>
              </div>

              <form onSubmit={handleContactSubmit} className="space-y-5 rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                <p className="text-sm leading-6 text-foreground/70">
                  Prefer to talk? Call or text{" "}
                  <a href="tel:+18645392435" className="font-semibold text-primary transition hover:text-primary/80">
                    (864) 539-2435
                  </a>
                  .
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="studio-name" className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-foreground/68">
                      Name
                    </label>
                    <Input
                      id="studio-name"
                      value={contactForm.name}
                      onChange={updateContactField("name")}
                      placeholder="Your name"
                      autoComplete="name"
                      required
                      className="h-12 rounded-xl border-white/10 bg-background/70 text-base text-foreground placeholder:text-foreground/38"
                    />
                  </div>
                  <div>
                    <label htmlFor="studio-company" className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-foreground/68">
                      Business name
                    </label>
                    <Input
                      id="studio-company"
                      value={contactForm.company}
                      onChange={updateContactField("company")}
                      placeholder="Company or project"
                      autoComplete="organization"
                      required
                      className="h-12 rounded-xl border-white/10 bg-background/70 text-base text-foreground placeholder:text-foreground/38"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="studio-email" className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-foreground/68">
                      Email
                    </label>
                    <Input
                      id="studio-email"
                      type="email"
                      value={contactForm.email}
                      onChange={updateContactField("email")}
                      placeholder="you@company.com"
                      autoComplete="email"
                      required
                      className="h-12 rounded-xl border-white/10 bg-background/70 text-base text-foreground placeholder:text-foreground/38"
                    />
                  </div>
                  <div>
                    <label htmlFor="studio-website" className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-foreground/68">
                      Website, if you have one
                    </label>
                    <Input
                      id="studio-website"
                      value={contactForm.website}
                      onChange={updateContactField("website")}
                      placeholder="https://example.com"
                      autoComplete="url"
                      className="h-12 rounded-xl border-white/10 bg-background/70 text-base text-foreground placeholder:text-foreground/38"
                    />
                  </div>
                </div>

                <fieldset>
                  <legend className="mb-3 block text-xs font-semibold uppercase tracking-[0.18em] text-foreground/68">
                    What sounds closest?
                  </legend>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {needOptions.map((need) => (
                      <label
                        key={need}
                        className="flex min-h-12 items-center gap-3 rounded-xl border border-white/10 bg-background/50 px-3 py-2 text-sm leading-5 text-foreground/80"
                      >
                        <input
                          type="checkbox"
                          checked={contactForm.needs.includes(need)}
                          onChange={toggleNeed(need)}
                          className="h-4 w-4 accent-primary"
                        />
                        <span>{need}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="studio-message" className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-foreground/68">
                    What feels broken right now?
                  </label>
                  <Textarea
                    id="studio-message"
                    value={contactForm.message}
                    onChange={updateContactField("message")}
                    placeholder="Tell Puphr Studio what feels off: branding, trust, lead flow, local SEO, content, ecommerce, forms, hosting, or the stack behind the site."
                    required
                    className="min-h-[140px] rounded-xl border-white/10 bg-background/70 text-base text-foreground placeholder:text-foreground/38"
                  />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm leading-6 text-foreground/60">
                    No pressure. No spam. Just a practical next-step recommendation.
                  </p>
                  <ContactVerification
                    siteKey={contactSiteKey}
                    attempt={verificationAttempt}
                    onToken={setTurnstileToken}
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting || !turnstileToken}
                    className="inline-flex min-h-12 items-center justify-center rounded-full border border-secondary/40 bg-secondary px-6 py-3 text-base font-semibold text-secondary-foreground transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSubmitting ? "Sending..." : "Request a Presence Check"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <StudioFooter />

      <div
        className={`fixed bottom-4 right-4 z-40 transition duration-300 ${
          showFloatingCta ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <a
          href="#contact"
          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-primary/40 bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[0_16px_40px_rgba(4,18,21,0.38)] backdrop-blur-md transition hover:brightness-105"
        >
          <img
            src="/puphr_logo.svg"
            alt=""
            aria-hidden="true"
            className="h-5 w-5 shrink-0"
          />
          Get a Presence Check
        </a>
      </div>
    </div>
  );
}

const clientSlugs = ["the-right-repair","popdoc-supplements","michael-rashkin","ufo-racing","think-clean","comfort-inn-clemson"];
const clientWork = [...featuredProjects, ...selectedProjects].map((project,i)=>({project,slug:clientSlugs[i]}));
export const routes = [
  {path:"/",title:"Puphr Studio | Websites, Apps & Digital Products",description:"Puphr Studio builds distinctive websites, mobile apps and secure digital products for businesses and independent markets."},
  {path:"/services",title:"Services | Puphr Studio",description:"Websites, ecommerce, integrations, product launch and ongoing technical care."},
  ...services.map(s=>({path:"/services/"+s.slug,title:s.name+" | Puphr Studio",description:s.summary})),
  {path:"/work",title:"Client Work | Puphr Studio",description:"Explore website, branding and digital system case studies by Puphr Studio."},
  ...clientWork.map(({project,slug})=>({path:"/work/"+slug,title:project.name+" | Puphr Studio",description:project.outcome})),
  {path:"/products",title:"Original Products | Puphr Studio",description:"Explore CurveSet, Waste Ink Pad Counter Reset, Usmos and other independent products by Puphr LLC."},
  {path:"/labs",title:"Puphr Labs | Puphr Studio",description:"Explore active development projects in AI, hardware interoperability and personalized software."},
  ...productRoutes,
  {path:"/technology",title:"Engineering & Growth | Puphr Studio",description:"Mobile software, applied AI, hardware integration and search-driven growth systems."},
  {path:"/insights",title:"Insights | Puphr Studio",description:"Product stories and practical guides from the Puphr ecosystem."},
  {path:"/about",title:"About | Puphr Studio",description:"Creative direction and technical discipline by Puphr LLC."},
  {path:"/contact",title:"Contact | Puphr Studio",description:"Start a project with Puphr Studio."},
];
function App({path}:{path?:string} = {}) {
  const normalizedPath = (path ?? (typeof window !== "undefined" ? window.location.pathname : "/")).replace(new RegExp("/+$"), "") || "/";
  const selectedService = services.find(service => normalizedPath === "/services/"+service.slug);
  if(normalizedPath==="/services")return <ServicesIndexPage/>;
  if(selectedService)return <ServiceDetailPage service={selectedService}/>;
  if(normalizedPath==="/products")return <ProductDirectory/>;
  if(normalizedPath==="/labs")return <ProductDirectory labs/>;
  const product=products.find(p=>normalizedPath===productPath(p));
  if(product)return <ProductDetail p={product}/>;
  if(normalizedPath==="/technology")return <TechnologyPage/>;
  if(normalizedPath==="/insights")return <InsightsPage/>;
  if(normalizedPath==="/about")return <AboutPage/>;
  if(normalizedPath==="/work")return <ClientWorkPage>{clientWork.map(({project,slug})=><div key={slug}><ProjectCard project={project}/><a className="mt-3 inline-block font-semibold text-primary" href={"/work/"+slug+"/"}>Read case study →</a></div>)}</ClientWorkPage>;
  const client=clientWork.find(x=>normalizedPath==="/work/"+x.slug);
  if(client)return <ClientDetailPage title={client.project.name} description={client.project.outcome}>{client.project.caseTitle?<CaseStudyCard project={client.project}/>:<ProjectCard project={client.project}/>}</ClientDetailPage>;
  if(normalizedPath==="/"||normalizedPath==="/contact")return <HomePage/>;
  return <NotFoundPage/>;
}
export default App;

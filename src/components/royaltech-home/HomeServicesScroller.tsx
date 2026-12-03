"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";

type IconName =
  | "code"
  | "design"
  | "cart"
  | "web"
  | "cloud"
  | "headset"
  | "phone"
  | "database"
  | "marketing";

type Service = {
  title: string;
  text: string;
  icon: IconName;
  cta: string;
  image: string;
  href?: string;
};

const services: Service[] = [
  {
    title: "Custom Software Development",
    text: "Leverage expert talent to build scalable and innovative software solutions tailored to your business.",
    icon: "code",
    cta: "Build Smarter",
    image: "/images/services/s1.jpg",
    href: "/services/custom-software-development",
  },
  {
    title: "UI/UX Design",
    text: "Create intuitive and engaging experiences with user-centric design solutions.",
    icon: "design",
    cta: "Design Better",
    image: "/images/services/s2.jpg",
    href: "/services/ui-ux-design",
  },
  {
    title: "E-commerce Solutions",
    text: "Launch powerful online stores with seamless shopping experiences.",
    icon: "cart",
    cta: "Grow Online",
    image: "/images/services/s3.jpg",
  },
  {
    title: "Web Development",
    text: "Build fast, secure and responsive websites that make an impact.",
    icon: "web",
    cta: "Explore Web",
    image: "/images/services/s4.jpg",
    href: "/services/website-development",
  },
  {
    title: "Cloud Services",
    text: "Scale your business with reliable and secure cloud solutions.",
    icon: "cloud",
    cta: "Go Cloud",
    image: "/images/services/s5.jpg",
  },
  {
    title: "IT Support",
    text: "Get expert IT support for smooth and uninterrupted business operations.",
    icon: "headset",
    cta: "Get Support",
    image: "/images/services/s6.jpg",
    href: "/services/it-consulting",
  },
  {
    title: "Mobile App Development",
    text: "Turn your ideas into high-performance mobile apps for iOS and Android.",
    icon: "phone",
    cta: "Build App",
    image: "/images/services/s7.jpg",
    href: "/services/mobile-app-development",
  },
  {
    title: "Database Management",
    text: "Design, manage and optimize your data for better performance and scalability.",
    icon: "database",
    cta: "Manage Data",
    image: "/images/services/s8.jpg",
  },
  {
    title: "Digital Marketing Strategy",
    text: "Grow your brand with data-driven digital marketing strategies.",
    icon: "marketing",
    cta: "Grow Your Brand",
    image: "/images/services/s9.jpg",
    href: "/services/digital-marketing",
  },
];

const SPEED = 56;

function subscribeReduced(onChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
    design: <path d="M4 20l4-1L19 8l-3-3L5 16l-1 4zM14 6l3 3" />,
    cart: (
      <>
        <path d="M3 4h2l2.4 10.2a1.5 1.5 0 001.5 1.2h7.7a1.5 1.5 0 001.5-1.1L20 8H6.2" />
        <circle cx="9.5" cy="19.5" r="1.3" />
        <circle cx="17" cy="19.5" r="1.3" />
      </>
    ),
    web: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18" />
      </>
    ),
    cloud: <path d="M7 18a4 4 0 010-8 6 6 0 0111.5 1.5A3.5 3.5 0 0118 18H7z" />,
    headset: (
      <>
        <path d="M4 14v-2a8 8 0 0116 0v2" />
        <rect x="3" y="14" width="4" height="6" rx="1.2" />
        <rect x="17" y="14" width="4" height="6" rx="1.2" />
        <path d="M19 20c0 1.5-2 2-5 2" />
      </>
    ),
    phone: (
      <>
        <rect x="7" y="2.5" width="10" height="19" rx="2" />
        <path d="M11 18.5h2" />
      </>
    ),
    database: (
      <>
        <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
        <path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8" />
      </>
    ),
    marketing: <path d="M4 20V11M10 20V5M16 20v-6M22 20H2" />,
  };
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-10 w-10 text-accent"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function ServiceCard({
  service,
  hidden,
}: {
  service: Service;
  hidden?: boolean;
}) {
  const card = (
    <div className="glass relative flex h-full min-h-[17rem] flex-col overflow-hidden rounded-2xl p-5 sm:rounded-3xl sm:p-6">
      {service.image && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={service.image}
            alt={`${service.title} service preview`}
            loading="lazy"
            decoding="async"
            width={640}
            height={400}
            draggable={false}
            className="pointer-events-none absolute inset-y-0 right-0 h-full w-[60%] object-cover object-right [mask-image:linear-gradient(to_right,transparent,#000_35%)] [-webkit-mask-image:linear-gradient(to_right,transparent,#000_35%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/15"
          />
        </>
      )}
      <div className="relative z-10 flex h-full flex-col gap-3 md:max-w-[62%]">
        <ServiceIcon name={service.icon} />
        <h3 className="text-lg font-semibold md:text-xl">{service.title}</h3>
        <p className="text-sm leading-relaxed text-white/85">{service.text}</p>
        <div className="mt-auto pt-2">
          <span className="pill pill-ghost">{service.cta} →</span>
        </div>
      </div>
    </div>
  );

  if (!service.href) {
    return (
      <div className="svc-card" aria-hidden={hidden || undefined}>
        {card}
      </div>
    );
  }

  return (
    <Link
      href={service.href}
      className="svc-card block h-full text-inherit no-underline"
      tabIndex={hidden ? -1 : undefined}
      aria-hidden={hidden || undefined}
    >
      {card}
    </Link>
  );
}

export default function HomeServicesScroller() {
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const pausedRef = useRef(false);
  const dragRef = useRef<{
    x: number;
    y: number;
    origin: number;
    pointerId: number;
    axis: "x" | "y" | null;
  } | null>(null);
  const lockRef = useRef(false);
  const suppressClick = useRef(false);
  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);

  const manual = paused || reduced;

  useEffect(() => {
    pausedRef.current = manual;
  }, [manual]);

  const apply = () => {
    const track = trackRef.current;
    if (!track) return;
    const half = track.scrollWidth / 2;
    if (half > 0) {
      offsetRef.current = ((offsetRef.current % half) + half) % half;
    }
    track.style.transform = `translate3d(${-offsetRef.current}px,0,0)`;
  };

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(32, now - last);
      last = now;
      if (!pausedRef.current && !dragRef.current && !lockRef.current) {
        offsetRef.current += (SPEED * dt) / 1000;
        apply();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const onResize = () => apply();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  function cardStep() {
    const card = trackRef.current?.querySelector<HTMLElement>(".svc-card");
    if (!card || !trackRef.current) return 320;
    const gap =
      parseFloat(getComputedStyle(trackRef.current).columnGap) || 16;
    return card.getBoundingClientRect().width + gap;
  }

  function nudge(dir: number) {
    const delta = dir * cardStep();
    if (reduced) {
      offsetRef.current += delta;
      apply();
      return;
    }
    const from = offsetRef.current;
    const to = from + delta;
    const start = performance.now();
    lockRef.current = true;
    const run = (now: number) => {
      const t = Math.min(1, (now - start) / 520);
      const eased = 1 - (1 - t) ** 3;
      offsetRef.current = from + (to - from) * eased;
      apply();
      if (t < 1) requestAnimationFrame(run);
      else lockRef.current = false;
    };
    requestAnimationFrame(run);
  }

  function onPointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragRef.current = {
      x: e.clientX,
      y: e.clientY,
      origin: offsetRef.current,
      pointerId: e.pointerId,
      axis: null,
    };
  }

  function onPointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (!drag.axis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      drag.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (drag.axis === "y") {
        dragRef.current = null;
        return;
      }
      setDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    offsetRef.current = drag.origin - dx;
    apply();
  }

  function endDrag(e: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    if (drag.axis === "x") suppressClick.current = true;
    dragRef.current = null;
    setDragging(false);
  }

  return (
    <section id="services" className="section-y" aria-labelledby="home-services-heading">
      <div className="page-wrap">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.3em] text-accent uppercase">
              Services
            </p>
            <h2
              id="home-services-heading"
              className="mt-3 text-2xl font-semibold sm:mt-4 sm:text-3xl md:text-5xl"
            >
              Our Services
            </h2>
          </div>
          <div className="svc-controls" role="group" aria-label="Service scroller controls">
            <span className="svc-mode" aria-live="polite">
              {manual ? "Manual" : "Auto"}
            </span>
            <button
              type="button"
              className="svc-ctrl"
              aria-pressed={manual}
              disabled={reduced}
              onClick={() =>
                setPaused((value) => {
                  pausedRef.current = !value || reduced;
                  return !value;
                })
              }
            >
              {manual ? "Play" : "Pause"}
            </button>
            <button
              type="button"
              className="svc-ctrl svc-ctrl-icon"
              aria-label="Previous service"
              onClick={() => nudge(-1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              className="svc-ctrl svc-ctrl-icon"
              aria-label="Next service"
              onClick={() => nudge(1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div
          data-reveal
          data-delay="0.1"
          className={`svc-scroll${dragging ? " is-dragging" : ""}`}
          role="region"
          aria-roledescription="carousel"
          aria-label="Our services. Scrolls automatically until you pause, drag, or use the arrows."
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onClickCapture={(e) => {
            if (!suppressClick.current) return;
            e.preventDefault();
            e.stopPropagation();
            suppressClick.current = false;
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              nudge(1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              nudge(-1);
            }
          }}
        >
          <div ref={trackRef} className="svc-track">
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
            {services.map((service) => (
              <ServiceCard
                key={`${service.title}-copy`}
                service={service}
                hidden
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Site-wide motion: Lenis smooth scrolling + GSAP ScrollTrigger reveals.
 *   data-reveal                  fade/slide in when scrolled into view
 *   data-reveal-delay="0.2"      optional delay (s)
 *   data-stagger                 children with [data-reveal] animate in sequence
 *   data-parallax="0.2"          drift slower/faster than scroll
 * Everything is skipped when the user prefers reduced motion.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function showAll() {
  root.classList.remove('js-motion');
}

if (reduce) {
  showAll();
} else {
  try {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    (window as any).__lenis = lenis;

    // Anchor links scroll smoothly through Lenis.
    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href')!;
        const target = id.length > 1 ? document.querySelector<HTMLElement>(id) : null;
        if (target) {
          e.preventDefault();
          lenis.scrollTo(target, { offset: -80 });
        }
      });
    });

    const staggered = new Set<Element>();
    document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((group) => {
      const items = group.querySelectorAll<HTMLElement>('[data-reveal]');
      items.forEach((i) => staggered.add(i));
      gsap.to(items, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.9,
        ease: 'back.out(1.6)',
        stagger: 0.08,
        scrollTrigger: { trigger: group, start: 'top 85%', once: true },
      });
    });

    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
      if (staggered.has(el)) return;
      gsap.to(el, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        ease: 'back.out(1.5)',
        delay: Number(el.dataset.revealDelay ?? 0),
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });

    document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
      const speed = Number(el.dataset.parallax ?? 0.2);
      gsap.to(el, {
        yPercent: speed * 100,
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement ?? el, start: 'top top', end: 'bottom top', scrub: true },
      });
    });

    window.addEventListener('load', () => ScrollTrigger.refresh());
  } catch (err) {
    console.error(err);
    showAll();
  }
}

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initMotion() {
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const nearTop = window.scrollY < 120 && !window.location.hash;
    if (nearTop) {
      gsap.timeline({ defaults: { ease: 'power3.out', clearProps: 'transform,opacity' } })
        .from('[data-intro]:first-child', { y: 10, opacity: 0, duration: .42 }, 0)
        .from('[data-hero-line]', { y: 23, opacity: 0, duration: .72, stagger: .11 }, .07)
        .from('.hero_intro > [data-intro]:not(:first-child)', { y: 12, opacity: 0, duration: .54, stagger: .055 }, .22)
        .from('[data-hero-art]', { y: 19, opacity: .58, duration: .75 }, .22);
    }

    gsap.utils.toArray<HTMLElement>('[data-reveal], [data-reveal-group]').forEach((block) => {
      if (block.getBoundingClientRect().top < window.innerHeight * .93) return;
      const targets = block.hasAttribute('data-reveal-group') ? block.children : block;
      gsap.from(targets, {
        y: 23, opacity: .38, duration: .65, stagger: .09,
        ease: 'power3.out', clearProps: 'transform,opacity',
        scrollTrigger: { trigger: block, start: 'top 91%', once: true },
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    document.addEventListener('landing:layout', refresh);
    void document.fonts.ready.then(refresh);
    return () => document.removeEventListener('landing:layout', refresh);
  });
}

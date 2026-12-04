const mobileMenu = document.querySelector<HTMLDetailsElement>('[data-mobile-menu]');
if (mobileMenu) {
  const toggle = mobileMenu.querySelector('summary');
  const closeMenu = () => { mobileMenu.open = false; };

  mobileMenu.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) closeMenu();
  });
  document.querySelector('[data-header] > div > a[href="#contact"]')?.addEventListener('click', closeMenu);
  document.addEventListener('click', (event) => {
    if (mobileMenu.open && event.target instanceof Node && !mobileMenu.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileMenu.open) {
      closeMenu();
      toggle?.focus();
    }
  });
  const narrow = window.matchMedia('(width <= 62em)');
  narrow.addEventListener('change', closeMenu);
}

const serviceSection = document.querySelector('[data-services]');
const tabs = Array.from(serviceSection?.querySelectorAll<HTMLButtonElement>('[role="tab"]') ?? []);
const panels = Array.from(serviceSection?.querySelectorAll<HTMLElement>('[data-service-panel]') ?? []);
const serviceTabs = serviceSection?.querySelector<HTMLElement>('[data-service-tabs]');

if (serviceTabs && tabs.length === panels.length && panels.length) {
  function activateService(active: number) {
    tabs.forEach((tab, index) => {
      tab.setAttribute('aria-selected', String(index === active));
      tab.tabIndex = index === active ? 0 : -1;
    });
    panels.forEach((panel, index) => { panel.hidden = index !== active; });
  }

  panels.forEach((panel, index) => {
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tabs[index].id);
    panel.tabIndex = 0;
    panel.querySelector<HTMLElement>('[data-service-title]')?.classList.add('u-sr-only');
  });
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateService(index));
    tab.addEventListener('keydown', (event) => {
      const moves: Record<string, number> = {
        ArrowDown: (index + 1) % tabs.length,
        ArrowUp: (index - 1 + tabs.length) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      const next = moves[event.key];
      if (next === undefined) return;
      event.preventDefault();
      activateService(next);
      tabs[next].focus();
    });
  });
  activateService(0);
  serviceTabs.hidden = false;
}

const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
const contactPackage = form?.querySelector<HTMLSelectElement>('[data-contact-package]');
const contactPlanning = form?.querySelector<HTMLInputElement>('[data-contact-planning]');
if (form?.hasAttribute('data-preview')) form.addEventListener('submit', (event) => event.preventDefault());

document.querySelectorAll<HTMLAnchorElement>('[data-package]').forEach((link) => {
  link.addEventListener('click', () => {
    if (!contactPackage || !contactPlanning || !link.dataset.package) return;
    contactPackage.value = link.dataset.package;
    contactPlanning.checked = link.dataset.planning === 'true';
  });
});

const planning = document.querySelector('[data-planning-section]');
const controls = planning?.querySelector<HTMLElement>('[data-planning-controls]');
const planLink = planning?.querySelector<HTMLAnchorElement>('[data-plan-cta]');
const designCost = controls?.querySelector('[data-plan-design]');
const planCost = controls?.querySelector('[data-plan-cost]');
const total = controls?.querySelector('[data-plan-total]');

if (controls && planLink && designCost && planCost && total) {
  const updatePlanning = (input: HTMLInputElement) => {
    designCost.textContent = input.dataset.design ?? '';
    planCost.textContent = input.dataset.plan ?? '';
    total.textContent = input.dataset.total ?? '';
    planLink.dataset.package = input.value;
  };

  controls.addEventListener('change', (event) => {
    if (event.target instanceof HTMLInputElement) updatePlanning(event.target);
  });
  const selected = controls.querySelector<HTMLInputElement>('input:checked');
  if (selected) updatePlanning(selected);
  controls.hidden = false;
}

let resizeQueued = false;
document.addEventListener('toggle', (event) => {
  if (
    resizeQueued || !(event.target instanceof HTMLDetailsElement) ||
    !event.target.matches('.project_details, .faq_item')
  ) return;
  resizeQueued = true;
  requestAnimationFrame(() => {
    resizeQueued = false;
    document.dispatchEvent(new Event('landing:layout'));
  });
}, true);

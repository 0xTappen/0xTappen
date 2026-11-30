export function initNavigation() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const closeBtn = document.getElementById('mobile-menu-close');
  const drawer = document.getElementById('mobile-nav-drawer');
  const backdrop = document.getElementById('mobile-nav-backdrop');
  const mobileLinks = document.querySelectorAll<HTMLAnchorElement>('[data-mobile-nav-link]');

  let lastFocused: HTMLElement | null = null;

  function openMenu() {
    if (!drawer || !backdrop || !menuBtn) return;
    lastFocused = document.activeElement as HTMLElement | null;
    drawer.classList.remove('translate-x-full');
    drawer.setAttribute('aria-hidden', 'false');
    backdrop.classList.remove('hidden');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  }

  function closeMenu() {
    if (!drawer || !backdrop || !menuBtn) return;
    drawer.classList.add('translate-x-full');
    drawer.setAttribute('aria-hidden', 'true');
    backdrop.classList.add('hidden');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    lastFocused?.focus();
  }

  menuBtn?.addEventListener('click', () => {
    const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
    if (expanded) closeMenu();
    else openMenu();
  });

  closeBtn?.addEventListener('click', closeMenu);
  backdrop?.addEventListener('click', closeMenu);
  mobileLinks.forEach((link) => link.addEventListener('click', closeMenu));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer?.getAttribute('aria-hidden') === 'false') {
      closeMenu();
    }
  });

  // IntersectionObserver for homepage active section tracking
  const sectionNavLinks = document.querySelectorAll<HTMLAnchorElement>('[data-nav-section]');
  if (sectionNavLinks.length > 0 && 'IntersectionObserver' in window) {
    const sections = ['home', 'profile', 'work', 'track-record', 'contact']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              sectionNavLinks.forEach((link) => {
                link.classList.toggle('is-active', link.getAttribute('data-nav-section') === id);
              });
            }
          }
        },
        { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
      );
      sections.forEach((s) => observer.observe(s));
    }
  }
}

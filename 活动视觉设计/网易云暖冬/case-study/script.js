const header = document.querySelector('.site-header');
const groove = document.querySelector('.scroll-groove');
const root = document.documentElement;

function updateScroll() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0;
  root.style.setProperty('--scroll', `${progress}%`);
  header?.classList.toggle('is-scrolled', window.scrollY > 30);
  groove?.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.45);
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
);

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
window.addEventListener('scroll', updateScroll, { passive: true });
updateScroll();

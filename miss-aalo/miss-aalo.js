// Progressive enhancement: the full promise stays readable without JavaScript.
const sgPromise = document.querySelector('.sg-promise');
const sgMotion = matchMedia('(prefers-reduced-motion: reduce)');
if (sgPromise && !sgMotion.matches && 'IntersectionObserver' in window) {
  let wordIndex = 0;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -15% 0px' });
  sgPromise.querySelectorAll('h2 > span').forEach(line => {
    const fragment = document.createDocumentFragment();
    line.textContent.split(' ').forEach((word, index) => {
      if (index) fragment.append(' ');
      const span = document.createElement('span');
      span.className = 'sg-word';
      span.textContent = word;
      span.style.transitionDelay = `${wordIndex++ * 60}ms`;
      fragment.append(span);
      observer.observe(span);
    });
    line.replaceChildren(fragment);
  });
  sgPromise.classList.add('is-animated');
  sgMotion.addEventListener('change', event => {
    if (event.matches) {
      observer.disconnect();
      sgPromise.classList.remove('is-animated');
    }
  });
}

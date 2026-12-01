const metrics = document.querySelector('.home-metrics');
const motion = matchMedia('(prefers-reduced-motion: reduce)');

if (metrics && !motion.matches && 'IntersectionObserver' in window) {
  const counters = Array.from(metrics.querySelectorAll('strong'), element => {
    const finalText = element.textContent;
    const digits = finalText.replace(/[^0-9]/g, '');
    const format = new Intl.NumberFormat('en-US', {
      minimumIntegerDigits: digits.startsWith('0') ? digits.length : 1
    });
    const suffix = finalText.match(/[%+]$/)?.[0] || '';
    // Expose the final figure while the visible number changes.
    element.parentElement.setAttribute('role', 'group');
    element.parentElement.setAttribute('aria-label', finalText + ' ' + element.nextElementSibling.textContent);
    element.setAttribute('aria-hidden', 'true');
    element.textContent = format.format(0) + suffix;
    return { element, finalText, value: Number(digits), format, suffix };
  });

  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    const start = performance.now();
    function count(now) {
      const progress = motion.matches ? 1 : Math.min(1, Math.max(0, (now - start) / 1400));
      const eased = 1 - (1 - progress) ** 2;
      for (const counter of counters) {
        counter.element.textContent = progress === 1 ? counter.finalText :
          counter.format.format(Math.floor(counter.value * eased)) + counter.suffix;
      }
      if (progress < 1) requestAnimationFrame(count);
    }
    requestAnimationFrame(count);
  }, { threshold: 0.2 });
  observer.observe(metrics);
}

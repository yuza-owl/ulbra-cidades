const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) {
        continue;
      }

      entry.target.classList.add('section-entered');
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -24px 0px' });

  document.querySelectorAll('main > section').forEach((section) => observer.observe(section));

  const topicThreshold = 0.1;
  const topicObserver = new IntersectionObserver((entries) => {
    let delay = 0;

    for (const entry of entries) {
      const topic = entry.target;
      if (!entry.isIntersecting || entry.intersectionRatio < topicThreshold) {
        topic.classList.remove('topic-visible');
        continue;
      }

      topic.style.setProperty('--topic-delay', `${delay}ms`);
      topic.classList.add('topic-visible');
      delay += 220;
    }
  }, { threshold: topicThreshold });

  document.querySelectorAll('#mba .details article').forEach((topic) => topicObserver.observe(topic));
}

document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll('.image-item');

  if (items.length === 0) {
    console.warn('هیچ عنصری با کلاس .image-item پیدا نشد!');
    return;
  }

  const observerOptions = {
    root: null,
    rootMargin: "0px 0px -100px 0px",
    threshold: 0
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        console.log('Added show to:', entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  items.forEach(item => observer.observe(item));
});

  
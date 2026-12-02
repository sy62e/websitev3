const title = document.querySelector('.title');
const menu = document.querySelector('.menu');
const arrow = document.querySelector('.arrow');
const dotsParallax = document.querySelector('.dots-parallax');
const dots = document.querySelector('.dots');

function fitDots() {
  if (!dotsParallax || !dots) return;
  const { width, height } = dotsParallax.getBoundingClientRect();
  const scale = Math.max(width / 744.094, height / 1052.362) * 1.06;
  dots.style.setProperty('--scale', scale.toFixed(4));
}

fitDots();
window.addEventListener('resize', fitDots);

if (title && title.querySelector('.prefix')) {
  let i = 0;

  for (const part of title.querySelectorAll('.prefix, .name')) {
    const text = part.textContent;
    part.textContent = '';

    for (const ch of text) {
      const span = document.createElement('span');

      if (ch === ' ') {
        span.className = 'space';
        span.textContent = '\u00A0';
      } else {
        span.className = 'letter';
        span.textContent = ch;
        span.style.setProperty('--d', `${(i * 0.11).toFixed(2)}s`);
        i++;
      }

      part.appendChild(span);
    }
  }

  setTimeout(() => title.classList.add('bouncing'), 120000);
}

if (menu && arrow) {
  const items = [...menu.querySelectorAll('li')];
  let current = menu.querySelector('.link');

  function moveArrow(link, active = false) {
    if (!link) return;

    const menuTop = menu.getBoundingClientRect().top;
    const linkRect = link.getBoundingClientRect();
    const arrowHeight = arrow.getBoundingClientRect().height || linkRect.height;
    const y = linkRect.top - menuTop + (linkRect.height - arrowHeight) / 2;

    arrow.style.setProperty('--y', `${y.toFixed(2)}px`);
    arrow.classList.toggle('active', active);

    if (active && link.dataset.color) {
      arrow.dataset.color = link.dataset.color;
    } else {
      delete arrow.dataset.color;
    }
  }

  for (const item of items) {
    const link = item.querySelector('.link');
    if (!link) continue;

    const onEnter = () => {
      current = link;
      moveArrow(link, true);
    };

    item.addEventListener('mouseenter', onEnter);
    link.addEventListener('focus', onEnter);
    link.addEventListener('blur', () => moveArrow(current, false));
  }

  menu.addEventListener('mouseleave', () => moveArrow(current, false));

  const reset = () => moveArrow(current, false);
  reset();
  document.fonts?.ready.then(reset);
  window.addEventListener('load', reset);
  window.addEventListener('resize', reset);
}

if (dotsParallax && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.addEventListener('pointermove', (e) => {
    const x = (e.clientX / innerWidth - 0.5) * -32;
    const y = (e.clientY / innerHeight - 0.5) * -24;
    dotsParallax.style.setProperty('--px', `${x.toFixed(2)}px`);
    dotsParallax.style.setProperty('--py', `${y.toFixed(2)}px`);
  }, { passive: true });

  window.addEventListener('pointerleave', () => {
    dotsParallax.style.setProperty('--px', '0px');
    dotsParallax.style.setProperty('--py', '0px');
  });
}

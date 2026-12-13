const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navLinks.classList.toggle('open', !isOpen);
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  });
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const sections = document.querySelectorAll('main section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navAnchors.forEach((anchor) => {
        anchor.classList.toggle('active', anchor.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach((section) => sectionObserver.observe(section));

document.getElementById('year').textContent = new Date().getFullYear();

const form = document.querySelector('.contact-form');
const feedback = document.querySelector('.form-feedback');
form.querySelector('[name="_next"]').value = new URL('thank-you.html', window.location.href).href;
form.addEventListener('submit', (event) => {
  if (!form.checkValidity()) {
    event.preventDefault();
    form.reportValidity();
    return;
  }

  try {
    const data = new FormData(form);
    const submission = {
      id: Date.now(),
      name: data.get('name').trim(),
      email: data.get('email').trim(),
      opportunity: data.get('opportunity'),
      interest: data.get('interest'),
      message: data.get('message').trim(),
      submittedAt: new Date().toISOString()
    };
    const storageKey = 'amarjithContactSubmissions';
    const submissions = JSON.parse(localStorage.getItem(storageKey) || '[]');
    submissions.unshift(submission);
    localStorage.setItem(storageKey, JSON.stringify(submissions));
    feedback.textContent = 'Message saved on this browser. Sending your inquiry...';
    feedback.classList.add('success');
  } catch (error) {
    event.preventDefault();
    feedback.textContent = 'This browser could not save your message. Please email directly instead.';
    feedback.classList.remove('success');
  }
});

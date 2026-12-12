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

// Netlify Forms handles submissions after deployment. This message is only
// shown if the form is opened locally or the static page is not on Netlify.
const form = document.querySelector('.contact-form');
const feedback = document.querySelector('.form-feedback');
form.addEventListener('submit', (event) => {
  if (!form.checkValidity()) {
    event.preventDefault();
    form.reportValidity();
    return;
  }
  if (window.location.protocol === 'file:' || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    event.preventDefault();
    const data = new FormData(form);
    const submission = {
      id: Date.now(),
      name: data.get('name'),
      email: data.get('email'),
      opportunity: data.get('opportunity'),
      interest: data.get('interest'),
      message: data.get('message'),
      submittedAt: new Date().toISOString()
    };
    const submissions = JSON.parse(localStorage.getItem('amarjithContactSubmissions') || '[]');
    submissions.unshift(submission);
    localStorage.setItem('amarjithContactSubmissions', JSON.stringify(submissions));
    form.reset();
    feedback.textContent = 'Thank you. Your message was saved to the local admin panel.';
    feedback.classList.add('success');
  }
});

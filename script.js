/**
 * Nova landing page interactions.
 * Har bir modul faqat bitta vazifani bajaradi.
 */

const AppConfig = {
  animation: {
    duration: 750,
    once: true,
    offset: 80
  }
};

class ScrollAnimations {
  static init() {
    if (typeof AOS === 'undefined') return;

    AOS.init({
      duration: AppConfig.animation.duration,
      once: AppConfig.animation.once,
      offset: AppConfig.animation.offset,
      easing: 'ease-out-cubic'
    });
  }
}

class MobileNavigation {
  constructor() {
    this.toggle = document.querySelector('.menu-toggle');
    this.links = document.querySelector('.nav-links');

    if (!this.toggle || !this.links) return;

    this.bindEvents();
  }

  bindEvents() {
    this.toggle.addEventListener('click', () => this.toggleMenu());

    this.links.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => this.closeMenu());
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') this.closeMenu();
    });
  }

  toggleMenu() {
    const isOpen = this.links.classList.toggle('is-open');
    this.toggle.setAttribute('aria-expanded', String(isOpen));
    this.toggle.setAttribute('aria-label', isOpen ? 'Menyuni yopish' : 'Menyuni ochish');
  }

  closeMenu() {
    this.links.classList.remove('is-open');
    this.toggle.setAttribute('aria-expanded', 'false');
    this.toggle.setAttribute('aria-label', 'Menyuni ochish');
  }
}

class FormHandler {
  constructor(formSelector, messageSelector, successText) {
    this.form = document.querySelector(formSelector);
    this.message = document.querySelector(messageSelector);
    this.successText = successText;

    if (this.form) this.form.addEventListener('submit', (event) => this.handleSubmit(event));
  }

  handleSubmit(event) {
    event.preventDefault();

    if (!this.form.reportValidity()) return;

    if (this.message) {
      this.message.textContent = this.successText;
      this.message.classList.add('is-success');
    }

    this.form.reset();
  }
}

class FooterYear {
  static render() {
    const yearElement = document.querySelector('#current-year');
    if (yearElement) yearElement.textContent = new Date().getFullYear();
  }
}

class LandingPage {
  static init() {
    ScrollAnimations.init();
    new MobileNavigation();
    new FormHandler(
      '#signup-form',
      '#signup-message',
      'Rahmat! Demo shakl muvaffaqiyatli yuborildi.'
    );
    new FormHandler(
      '#contact-form',
      '#contact-message',
      'Rahmat! Xabaringiz demo rejimida qabul qilindi.'
    );
    FooterYear.render();
  }
}

document.addEventListener('DOMContentLoaded', () => LandingPage.init());

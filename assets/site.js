(() => {
  'use strict';

  // Mobile Menu Toggle
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      menuBtn.setAttribute('aria-expanded', String(!isHidden));
    });
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Tasarruf Hesaplayici Slider
  const upgradeCostInput = document.getElementById('upgradeCost');
  const costValSpan = document.getElementById('costVal');
  const savingsValSpan = document.getElementById('savingsVal');
  if (upgradeCostInput && costValSpan && savingsValSpan) {
    const newLaptopPrice = 25000;
    const updateSavings = (raw) => {
      const val = Number.parseInt(raw, 10) || 2500;
      costValSpan.textContent = val.toLocaleString('tr-TR') + ' TL';
      savingsValSpan.textContent = (newLaptopPrice - val).toLocaleString('tr-TR') + ' TL';
    };
    upgradeCostInput.addEventListener('input', (e) => updateSavings(e.target.value));
    updateSavings(upgradeCostInput.value);
  }

  // SSS Akordeon
  const faqBtns = document.querySelectorAll('.faq-btn');
  faqBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const content = btn.nextElementSibling;
      const icon = btn.querySelector('.fa-chevron-down');
      if (!content) return;
      const isNowHidden = content.classList.toggle('hidden');
      btn.classList.toggle('text-blue-400', !isNowHidden);
      btn.setAttribute('aria-expanded', String(!isNowHidden));
      if (icon) {
        icon.classList.toggle('rotate-180', !isNowHidden);
      }
    });
  });
})();

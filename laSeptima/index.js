// ===========================
// LA SÉPTIMA — index.js
// ===========================

document.addEventListener('DOMContentLoaded', () => {

    // ---- FILTER CHIPS ----
    const chips = document.querySelectorAll('.chip');
    const cards = document.querySelectorAll('.card');
  
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        chips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
  
        const filter = chip.dataset.filter;
  
        cards.forEach(card => {
          const tags = card.dataset.tags || '';
          const show = filter === 'all' || tags.includes(filter);
          card.style.display = show ? '' : 'none';
        });
      });
    });
  
    // ---- CARD CLICK → OPEN PROJECT ----
    cards.forEach(card => {
      card.addEventListener('click', () => {
        const link = card.dataset.link;
        if (link && link !== '#') {
          window.open(link, '_blank');
        }
      });
    });
  
    // ---- SMOOTH SCROLL to #nosotros if hash present ----
    if (window.location.hash === '#nosotros') {
      const section = document.getElementById('nosotros');
      if (section) {
        setTimeout(() => section.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
      }
    }
  
  });
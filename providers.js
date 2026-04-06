document.addEventListener('DOMContentLoaded', () => {
  // This function will be called once the DOM is ready.
  function initializePage() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('searchInput');
    const providerCards = document.querySelectorAll('.provider-card');

    function filterAndSearch() {
      const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
      const searchQuery = searchInput.value.toLowerCase();

      providerCards.forEach(card => {
        const category = card.dataset.category;
        const name = card.querySelector('h3').textContent.toLowerCase();
        const specialty = card.querySelector('.provider-specialty').textContent.toLowerCase();

        const categoryMatch = activeFilter === 'all' || category === activeFilter;
        const searchMatch = name.includes(searchQuery) || specialty.includes(searchQuery);

        if (categoryMatch && searchMatch) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    }

    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        filterAndSearch();
      });
    });

    searchInput.addEventListener('input', filterAndSearch);
  }

  // The 'navbar-loaded' event ensures that the navbar script doesn't interfere.
  // We can initialize the provider page logic right away or after the navbar is confirmed loaded.
  document.addEventListener('navbar-loaded', initializePage);
  
  // Fallback in case the event has already fired
  if (document.querySelector('.main-nav')) {
    initializePage();
  }
});

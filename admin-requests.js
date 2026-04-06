document.addEventListener('DOMContentLoaded', () => {
  function initializeAdminPage() {
    const requestsContainer = document.getElementById('requests-container');

    requestsContainer.addEventListener('click', (event) => {
      const target = event.target;

      if (target.matches('.action-btn')) {
        const card = target.closest('.request-card');
        if (!card) return;

        // Add a class to trigger the CSS transition
        card.classList.add('hidden');

        // Optional: Remove the card from the DOM after the transition
        card.addEventListener('transitionend', () => {
          card.remove();
        });

        // You can add logic here to send the decision to a server
        if (target.matches('.accept-btn')) {
          console.log('Request accepted:', card.querySelector('.applicant-name').textContent);
        } else {
          console.log('Request rejected:', card.querySelector('.applicant-name').textContent);
        }
      }
    });
  }

  document.addEventListener('navbar-loaded', initializeAdminPage);

  // Fallback for immediate initialization
  if (document.querySelector('.main-nav')) {
    initializeAdminPage();
  }
});

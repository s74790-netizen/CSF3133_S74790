// Pantai Permai Resort Custom Scripts

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Footer Year
  const footerYear = document.getElementById('footerYear');
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }

  // 2. Helper to show Bootstrap Toast
  const toastEl = document.getElementById('resortToast');
  const toastBody = document.getElementById('resortToastBody');
  const resortToast = toastEl ? new bootstrap.Toast(toastEl) : null;

  function showToast(message) {
    if (resortToast && toastBody) {
      toastBody.textContent = message;
      resortToast.show();
    }
  }

  // 3. Close mobile navbar menu after tapping a nav link
  const navbarCollapse = document.getElementById('navbarNav');
  const navLinks = document.querySelectorAll('#mainNav .nav-link');

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });

  // 4. Highlight active nav link based on scroll position
  const sections = ['home', 'about', 'rooms', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateActiveNav() {
    const scrollPos = window.scrollY + 120;
    let currentId = 'home';

    sections.forEach((section) => {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const target = link.getAttribute('href');
      link.classList.toggle('active', target === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // 5. Pre-select room when clicking "Book" on a room card
  const roomSelect = document.getElementById('roomType');
  const contactSection = document.getElementById('contact');
  const bookButtons = document.querySelectorAll('.book-room-btn');

  bookButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosenRoom = btn.getAttribute('data-room');
      if (roomSelect && chosenRoom) {
        roomSelect.value = chosenRoom;
      }
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
      showToast(`Selected ${chosenRoom} for your enquiry.`);
    });
  });

  // 6. Claim Offer button in Today's Offer modal
  const claimOfferBtn = document.getElementById('claimOfferBtn');
  const offerModalEl = document.getElementById('offerModal');
  const specialRequest = document.getElementById('specialRequest');

  if (claimOfferBtn && offerModalEl) {
    claimOfferBtn.addEventListener('click', () => {
      const modalInstance = bootstrap.Modal.getInstance(offerModalEl);
      if (modalInstance) {
        modalInstance.hide();
      }
      if (roomSelect) {
        roomSelect.value = 'Sea View Deluxe';
      }
      if (specialRequest && !specialRequest.value.includes('PERMAI15')) {
        specialRequest.value = 'Promo code: PERMAI15 (15% off Sea Breeze Stay)';
      }
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
      showToast('Promo code PERMAI15 applied to your enquiry!');
    });
  }

  // 7. Bootstrap needs-validation form handling
  const bookingForm = document.getElementById('bookingForm');
  const successAlert = document.getElementById('bookingSuccessAlert');

  if (bookingForm) {
    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (bookingForm.checkValidity()) {
        if (successAlert) {
          successAlert.classList.remove('d-none');
        }
        showToast('Booking enquiry submitted successfully!');
        bookingForm.reset();
        bookingForm.classList.remove('was-validated');
      } else {
        if (successAlert) {
          successAlert.classList.add('d-none');
        }
        bookingForm.classList.add('was-validated');
      }
    });
  }
});

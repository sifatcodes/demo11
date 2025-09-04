// ========================
// Mobile Menu Toggle
// ========================
function toggleMenu() {
  const menu = document.querySelector('.navbar ul');
  menu.classList.toggle('show');
}

// ========================
// Contact Form Validation
// ========================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = this.name.value.trim();
    const email = this.email.value.trim();
    const subject = this.subject.value.trim();
    const message = this.message.value.trim();

    if (!name || !email || !subject || !message) {
      alert('Please fill in all fields!');
      return;
    }

    if (!validateEmail(email)) {
      alert('Please enter a valid email!');
      return;
    }

    alert('Thank you! Your message has been sent.');
    this.reset();
  });
}

// Simple email validation function
function validateEmail(email) {
  const re = /\S+@\S+\.\S+/;
  return re.test(email);
}

// ========================
// FAQ Toggle (if using JS accordion)
// ========================
const faqItems = document.querySelectorAll('.faqs li');
faqItems.forEach(item => {
  item.addEventListener('click', () => {
    item.classList.toggle('open');
  });
});

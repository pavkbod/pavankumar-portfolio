// Navigation functionality
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    // Remove active state from all buttons and sections
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    
    // Add active state to clicked button and corresponding section
    this.classList.add('active');
    const sectionId = this.dataset.section;
    document.getElementById(sectionId).classList.add('active');
  });
});

// Form submission (you can integrate with Formspree, EmailJS, etc.)
const submitBtn = document.querySelector('.submit-btn');
if (submitBtn) {
  submitBtn.addEventListener('click', function(e) {
    e.preventDefault();
    const form = document.querySelector('.contact-form');
    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const message = form.querySelector('textarea').value;
    
    if (name && email && message) {
      // Option 1: Send to your email (requires backend)
      // You can integrate with services like Formspree, EmailJS, or Firebase
      
      // For now, show a success message
      alert('Thanks for reaching out! I\'ll get back to you soon.');
      form.reset();
    } else {
      alert('Please fill out all fields.');
    }
  });
}

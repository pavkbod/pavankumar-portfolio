document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    
    this.classList.add('active');
    const sectionId = this.dataset.section;
    document.getElementById(sectionId).classList.add('active');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

const submitBtn = document.querySelector('.submit-btn');
if (submitBtn) {
  submitBtn.addEventListener('click', function(e) {
    e.preventDefault();
    const form = document.querySelector('.contact-form');
    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const message = form.querySelector('textarea').value;
    
    if (name && email && message) {
      alert('Thanks for reaching out! I\'ll get back to you soon.');
      form.reset();
    } else {
      alert('Please fill out all fields.');
    }
  });
}

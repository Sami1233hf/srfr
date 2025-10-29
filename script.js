// Contact form alert
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  alert('Thank you for your message! Sami will contact you soon.');
  e.target.reset();
});

// Destination click to show info
const destinations = document.querySelectorAll('.destination-item');
destinations.forEach(dest => {
  dest.addEventListener('click', () => {
    alert(dest.getAttribute('data-info'));
  });
});

document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  var name = document.getElementById('name').value.trim();
  var email = document.getElementById('email').value.trim();
  var message = document.getElementById('message').value.trim();

  if (name === '' || email === '' || message === '') {
    alert('Please fill all fields before sending.');
    return;
  }

  alert('Thank you! Your message has been sent.');
  document.getElementById('contactForm').reset();
});
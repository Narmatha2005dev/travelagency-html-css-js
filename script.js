// Toggle mobile menu
function toggleMenu() {
  const nav = document.getElementById("navLinks");
  nav.classList.toggle("show");
}

// Contact form demo
function sendMessage(event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const msg = document.getElementById("message").value;

  alert(`Thanks ${name}! Your message has been received. We’ll reply to ${email} soon.`);
  
  // Reset form
  document.querySelector(".contact-form").reset();
}

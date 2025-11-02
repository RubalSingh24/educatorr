
  const toggle = document.querySelector('.toggle');
  const navbar = document.querySelector('.navbar');
  const icon = toggle.querySelector('i');

  toggle.addEventListener('click', () => {
    navbar.classList.toggle('active');
    toggle.classList.toggle('active');

    // Toggle between bar and X icon
    if (icon.classList.contains('fa-bars-staggered')) {
      icon.classList.replace('fa-bars-staggered', 'fa-xmark');
    } else {
      icon.classList.replace('fa-xmark', 'fa-bars-staggered');
    }
  })

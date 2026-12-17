// Get the navigation button and the navigation links.
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

// Show or hide the mobile navigation menu.
function setMenu(isOpen) {
  navLinks.classList.toggle('open', isOpen);
  menuButton.setAttribute('aria-expanded', String(isOpen));
}

// Open or close the menu when the button is clicked.
menuButton.addEventListener('click', function () {
  const menuIsOpen = navLinks.classList.contains('open');
  setMenu(!menuIsOpen);
});

// Close the menu after a navigation link is selected.
const allNavLinks = navLinks.querySelectorAll('a');

allNavLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    setMenu(false);
  });
});

// Find the navigation links that point to page sections.
const sectionLinks = navLinks.querySelectorAll('a[href^="#"]');

// Highlight the navigation link for the section currently on screen.
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (!entry.isIntersecting) {
      return;
    }

    sectionLinks.forEach(function (link) {
      const sectionLink = link.getAttribute('href');
      const currentSection = '#' + entry.target.id;

      link.classList.toggle('active', sectionLink === currentSection);
    });
  });
}, {
  rootMargin: '-40% 0px -55% 0px'
});

// Watch each section that has a matching navigation link.
sectionLinks.forEach(function (link) {
  const sectionId = link.getAttribute('href');
  const section = document.querySelector(sectionId);

  if (section) {
    observer.observe(section);
  }
});

// Show the current year in the footer.
const yearElement = document.querySelector('#year');
yearElement.textContent = new Date().getFullYear();

// ----- Screenshot carousel (movie project) -----
const carousel = document.querySelector('.carousel');

if (carousel) {
  const track = carousel.querySelector('.carousel-track');
  const slides = track.querySelectorAll('.carousel-slide');
  const prevButton = carousel.querySelector('.carousel-prev');
  const nextButton = carousel.querySelector('.carousel-next');
  const counter = carousel.querySelector('.carousel-count');
  const dotsBox = carousel.querySelector('.carousel-dots');

  // Which screenshot is on screen now? The first one is number 0.
  function getCurrentIndex() {
    const index = Math.round(track.scrollLeft / track.clientWidth);
    return Math.max(0, Math.min(index, slides.length - 1));
  }

  // Scroll sideways until the chosen screenshot is in view.
  function goToSlide(index) {
    track.scrollTo({ left: index * track.clientWidth });
  }

  // Make one small dot for each screenshot.
  const dots = [];

  slides.forEach(function (slide, index) {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'carousel-dot';
    dot.setAttribute('aria-label', 'Show screenshot ' + (index + 1));
    dot.addEventListener('click', function () {
      goToSlide(index);
    });
    dotsBox.appendChild(dot);
    dots.push(dot);
  });

  // Update the counter, the dots and the two arrow buttons.
  function updateCarousel() {
    const index = getCurrentIndex();

    counter.textContent = (index + 1) + ' / ' + slides.length;
    prevButton.disabled = index === 0;
    nextButton.disabled = index === slides.length - 1;

    dots.forEach(function (dot, dotIndex) {
      dot.classList.toggle('active', dotIndex === index);
    });
  }

  prevButton.addEventListener('click', function () {
    goToSlide(getCurrentIndex() - 1);
  });

  nextButton.addEventListener('click', function () {
    goToSlide(getCurrentIndex() + 1);
  });

  // Run the update after every swipe or button click.
  track.addEventListener('scroll', updateCarousel);
  window.addEventListener('resize', updateCarousel);
  updateCarousel();
}

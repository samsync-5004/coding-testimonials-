/**
 * Testimonials Slider
 * Handles slider navigation, animations, and keyboard controls
 */

// Store all testimonials
const testimonials = [
  {
    quote: '"I\'ve been interested in coding for a while but never taken the jump, until now. I couldn\'t recommend this course enough. I\'m now in the job of my dreams and so excited about the future."',
    author: "Tanya Sinclair",
    role: "UX Engineer",
    image: "./images/image-tanya.jpg"
  },
  {
    quote: '"If you want to lay the best foundation possible I\'d recommend taking this course. The depth the instructors go into is incredible. I now feel so confident about starting up as a professional developer."',
    author: "John Tarkpor",
    role: "Junior Front-end Developer",
    image: "./images/image-john.jpg"
  }
];

// Current slide index
let currentIndex = 0;

// Get DOM elements we'll be working with
const quoteText = document.getElementById('quoteText');
const authorName = document.getElementById('authorName');
const authorTitle = document.getElementById('authorTitle');
const sliderImage = document.getElementById('sliderImage');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dots = document.querySelectorAll('.dot');


/**
 * Initialize the slider
 * Set up initial state and attach all event listeners
 */
function init() {
  updateSlider();
  attachEventListeners();
}


/**
 * Update the slider with current testimonial
 * Changes quote, author info, image, and dot state
 */
function updateSlider() {
  const testimonial = testimonials[currentIndex];
  
  // Fade out quote before changing text
  quoteText.style.animation = 'none';
  setTimeout(() => {
    quoteText.textContent = testimonial.quote;
    quoteText.style.animation = 'fadeIn 0.5s ease';
  }, 10);
  
  // Update author information
  authorName.textContent = testimonial.author;
  authorTitle.textContent = testimonial.role;
  
  // Fade in new image
  sliderImage.style.opacity = '0.7';
  sliderImage.src = testimonial.image;
  sliderImage.onload = () => {
    sliderImage.style.opacity = '1';
  };
  
  // Update dot indicators
  updateDots();
}


/**
 * Update active dot indicator
 * Highlights the current slide's dot
 */
function updateDots() {
  dots.forEach((dot, index) => {
    if (index === currentIndex) {
      dot.classList.add('dot--active');
      dot.setAttribute('aria-current', 'true');
    } else {
      dot.classList.remove('dot--active');
      dot.setAttribute('aria-current', 'false');
    }
  });
}


/**
 * Navigate to a specific slide
 * @param {number} index - The slide index to navigate to
 */
function goToSlide(index) {
  if (index >= 0 && index < testimonials.length) {
    currentIndex = index;
    updateSlider();
  }
}


/**
 * Show next testimonial
 * Loops back to first slide after the last one
 */
function nextSlide() {
  currentIndex = (currentIndex + 1) % testimonials.length;
  updateSlider();
}


/**
 * Show previous testimonial
 * Loops to last slide when going before the first one
 */
function prevSlide() {
  currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
  updateSlider();
}


/**
 * Attach all event listeners
 * Buttons, dots, and keyboard controls
 */
function attachEventListeners() {
  // Next and previous buttons
  nextBtn.addEventListener('click', nextSlide);
  prevBtn.addEventListener('click', prevSlide);
  
  // Dot navigation
  dots.forEach((dot) => {
    dot.addEventListener('click', (e) => {
      const index = parseInt(e.target.dataset.index);
      goToSlide(index);
    });
  });
  
  // Keyboard navigation with arrow keys
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      nextSlide();
    } else if (e.key === 'ArrowLeft') {
      prevSlide();
    }
  });
}


// Start the slider when page is ready
document.addEventListener('DOMContentLoaded', init);

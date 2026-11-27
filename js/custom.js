document.addEventListener('DOMContentLoaded', function () {
  const slider = document.querySelector('#rev_slider');

  if (!slider) return;

  const slides = slider.querySelectorAll('.hero-slide');
  const dotsContainer = slider.querySelector('.hero-dots');
  const prevButton = slider.querySelector('.prev');
  const nextButton = slider.querySelector('.next');

  let current = 0;
  let timer;

  slides.forEach((slide, index) => {
    const dot = document.createElement('button');

    dot.type = 'button';
    dot.className = 'hero-dot';
    dot.setAttribute('aria-label', `Go to slide ${index + 1}`);

    dot.addEventListener('click', () => showSlide(index));

    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('.hero-dot');

  function showSlide(index) {
    current = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === current);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
    });

    restartTimer();
  }

  function nextSlide() {
    showSlide(current + 1);
  }

  function prevSlide() {
    showSlide(current - 1);
  }

  function restartTimer() {
    clearInterval(timer);
    timer = setInterval(() => {
      showSlide(current + 1);
    }, 5000);
  }

  nextButton.addEventListener('click', nextSlide);
  prevButton.addEventListener('click', prevSlide);

  showSlide(0);
});

// Back To Top Button

document.addEventListener('DOMContentLoaded', function () {
  const btnBackToTop = document.getElementById('btn-back-to-top');

  if (!btnBackToTop) return;

  // Show button after scrolling
  window.addEventListener(
    'scroll',
    function () {
      if (window.scrollY > 300) {
        btnBackToTop.classList.add('show');
      } else {
        btnBackToTop.classList.remove('show');
      }
    },
    { passive: true }
  );

  // Smooth scroll to top
  btnBackToTop.addEventListener('click', function (e) {
    e.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  });
});

// slider
$('.productSlider').slick({
  dots: false,
  infinite: false,
  speed: 300,
  slidesToShow: 5,
  slidesToScroll: 5,

  prevArrow: $('#productPrev'),
  nextArrow: $('#productNext'),

  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 4,
        infinite: true,
        dots: false,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
});

//counter

$(document).ready(function () {
  $('.counter').each(function () {
    let $this = $(this);
    let target = parseInt($this.attr('data-target'));
    let duration = 2000;

    $({ countNum: 0 }).animate(
      { countNum: target },
      {
        duration: duration,
        easing: 'swing',
        step: function () {
          $this.text(Math.floor(this.countNum).toLocaleString());
        },
        complete: function () {
          $this.text(target.toLocaleString());
        },
      }
    );
  });
});

// test slider
$('.testSlider').slick({
  dots: false,
  infinite: true,
  speed: 300,
  arrows: false,
  autoplay: true,
  autoplaySpeed: 2000,
  slidesToShow: 1,
  slidesToScroll: 1,

  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: true,
        dots: false,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
});

// slider
$('.letestSlider').slick({
  dots: false,
  infinite: false,
  speed: 300,
  vertical: true,
  slidesToShow: 2,
  slidesToScroll: 2,

  prevArrow: $('#upBtn'),
  nextArrow: $('#downBtn'),

  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
        infinite: true,
        dots: false,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
});

// slider
$('.brandSlider').slick({
  dots: false,
  infinite: true,
  autoplay: true,
  autoplaySpeed: 2000,
  speed: 300,
  slidesToShow: 6,
  slidesToScroll: 1,

  prevArrow: $('#brandBtnprev'),
  nextArrow: $('#brandBtnnext'),

  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 6,
        slidesToScroll: 1,
        infinite: true,
        dots: false,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
  ],
});

// Main Image Slider
$('.productMainSlider').slick({
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: true,
  fade: true,
  asNavFor: '.productThumbSlider',
  infinite: false,
  prevArrow:
    '<button class="productArrow prevArrow"><i class="fas fa-chevron-left"></i></button>',
  nextArrow:
    '<button class="productArrow nextArrow"><i class="fas fa-chevron-right"></i></button>',
});

// Thumbnail Slider
$('.productThumbSlider').slick({
  slidesToShow: 4,
  slidesToScroll: 1,
  asNavFor: '.productMainSlider',
  dots: false,
  arrows: false,
  focusOnSelect: true,
  infinite: false,
  responsive: [
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 4,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 3,
      },
    },
  ],
});

// project Slider
$('.projectSlider').slick({
  slidesToShow: 1,
  slidesToScroll: 1,
  dots: false,
  arrows: true,
  autoplay: true,
  autoplaySpeed: 2000,
  speed: 300,
  focusOnSelect: true,
  infinite: true,
  prevArrow:
    '<button class="productArrow prevArrow"><i class="fas fa-chevron-left"></i></button>',
  nextArrow:
    '<button class="productArrow nextArrow"><i class="fas fa-chevron-right"></i></button>',
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: true,
        dots: false,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      },
    },
  ],
});

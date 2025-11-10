
(function ($) {
  "use strict";

  /*----------------------------- Site Loader & Popup --------------------*/
  $(window).on("load", function () {
    $("#ms-overlay").fadeOut("slow");
  });

  /*--------------------- Mobile menu sidebar JS -------------------------------- */
  $('.ms-site-menu-icon').on("click", function () {
    $('.ms-mobile-menu-overlay').fadeIn();
    $('.ms-mobile-menu').addClass("ms-menu-open");
  });

  $('.ms-mobile-menu-overlay, .ms-close-menu').on("click", function () {
    $('.ms-mobile-menu-overlay').fadeOut();
    $('.ms-mobile-menu').removeClass("ms-menu-open");
  });


    window.addEventListener("scroll", function () {
    const header = document.querySelector(".ms-header-cat");
    const headerHeight = header.offsetHeight;

    if (window.scrollY > headerHeight) {
      header.classList.add("sticky");
    } else {
      header.classList.remove("sticky");
    }
  });

  function ResponsiveMobilemsMenu() {
    var $msNav = $(".ms-menu-content, .overlay-menu"),
      $msNavSubMenu = $msNav.find(".sub-menu");
    $msNavSubMenu.parent().prepend('<span class="menu-toggle"></span>');

    $msNav.on("click", "li a, .menu-toggle", function (e) {
      var $this = $(this);
      if ($this.attr("href") === "#" || $this.hasClass("menu-toggle")) {
        e.preventDefault();
        if ($this.siblings("ul:visible").length) {
          $this.parent("li").removeClass("active");
          $this.siblings("ul").slideUp();
          $this.parent("li").find("li").removeClass("active");
          $this.parent("li").find("ul:visible").slideUp();
        } else {
          $this.parent("li").addClass("active");
          $this.closest("li").siblings("li").removeClass("active").find("li").removeClass("active");
          $this.closest("li").siblings("li").find("ul:visible").slideUp();
          $this.siblings("ul").slideDown();
        }
      }
    });
  }

  ResponsiveMobilemsMenu();

  /*--------------------- Replace all SVG images with inline SVG -------------------------------- */
  $(document).ready(function () {
    $('img.svg_img[src$=".svg"]').each(function () {
      var $img = $(this);
      var imgURL = $img.attr('src');
      var attributes = $img.prop("attributes");

      $.get(imgURL, function (data) {
        // Get the SVG tag, ignore the rest
        var $svg = $(data).find('svg');

        // Remove any invalid XML tags
        $svg = $svg.removeAttr('xmlns:a');

        // Loop through IMG attributes and apply on SVG
        $.each(attributes, function () {
          $svg.attr(this.name, this.value);
        });

        // Replace IMG with SVG
        $img.replaceWith($svg);
      }, 'xml');
    });
  });

  /*----------------------------- Category Sidebar js | Toggle Icon OnClick Open sidebar  -----------------------------------*/
  $(".ms-category-toggle").on("click", function () {
    $(".ms-side-cat-overlay").fadeIn();
    $(".ms-category-sidebar").addClass("ms-open-cat");
  });

  $(".ms-close").on("click", function () {
    $(".ms-category-sidebar").removeClass("ms-open-cat");
    $(".ms-side-cat-overlay").fadeOut();
  });

  $(".ms-side-cat-overlay").on("click", function () {
    $(".ms-category-sidebar").removeClass("ms-open-cat");
    $(".ms-side-cat-overlay").fadeOut();
  });

  /*--------------------- Category Sidebar Dropdowns js ---------------------- */
  $(document).ready(function () {
    $(".ms-sidebar-block .ms-sb-block-content ul li ul").addClass("ms-cat-sub-dropdown");

    $(".ms-sidebar-block .ms-sidebar-block-item").on("click", function () {
      var $this = $(this).closest('.ms-sb-block-content').find('.ms-cat-sub-dropdown');
      $this.slideToggle('slow');
      $('.ms-cat-sub-dropdown').not($this).slideUp('slow');
    });
  });

  /*--------------------- Cart sidebar JS -------------------------------- */
  $('.ms-cart-toggle').on("click", function (e) {
    e.preventDefault();
    $(".ms-side-cart-overlay").fadeIn();
    $('.ms-side-cart').addClass("ms-open-cart");
  });
  $('.ms-side-cart-overlay, .ms-cart-close').on("click", function (e) {
    e.preventDefault();
    $(".ms-side-cart-overlay").fadeOut();
    $('.ms-side-cart').removeClass("ms-open-cart");
  });

  /*--------------------- Wishlist sidebar JS -------------------------------- */
  $('.ms-wish-toggle').on("click", function (e) {
    e.preventDefault();
    $(".ms-side-wish-overlay").fadeIn();
    $('.ms-side-wish').addClass("ms-open-wish");
  });
  $('.ms-side-wish-overlay, .ms-wish-close').on("click", function (e) {
    e.preventDefault();
    $(".ms-side-wish-overlay").fadeOut();
    $('.ms-side-wish').removeClass("ms-open-wish");
  });

  /*--------------------- Get live location on menubar ---------------------- */

  $.getJSON('https://ipapi.co/json/', function (data) {
    // $.getJSON('', function(data){
    // console.log(data)
  })

    .then(function (data) {

      var el = document.getElementById('ms_location');

      el.style.display = 'block';

      if (data == 0) {
        // console.log("NO DATA!");
        el.innerText = "Select Location";
      } else {

        // alert(data.city +", "+ data.region +", "+ data.country);
        var is_all_empty = "NO";

        if (data.city == 0 && data.country == 0) {
          data.city = "";
          data.country = "";

          el.innerText = "Enter Your Location";

        } else {
          el.innerText = data.city + ", " + data.country;
        }

        $("#ms_location").parent().attr("title", data.city + ", " + data.country);

        // el.innerText = data.city +", "+ data.region +", "+ data.country; // If You want to add state remove comment

        // Optionally redirect to country specific subdomain
        // window.location.href = "http://country2.example.com";
        $('.ms-detail-current').on('click', function () {
          el.innerText = data.city + ", " + data.country;
          $("#ms_location").parent().attr("title", data.city + ", " + data.country);
        });
      }
    })

  /*--------------------- location Toggle MenuBar ---------------------- */
  jQuery(".ms-location-toggle").on("click", function () {
    jQuery(this).parent().toggleClass('active');
    var $locationItem = $(this).closest('.ms-location-menu').find('.ms-location-dropdown');
    $locationItem.slideToggle('slow');
  });

  $('.loc-list').on('click', function () {
    var mslocname = $(this).find('.ms-detail').html();
    $("#ms_location").html(mslocname);
    $("#ms_location").parent().attr("title", mslocname);
    $('.ms-location-dropdown').slideToggle('slow');
  });

  /*----------------------------- Qty Plus Minus Button  ------------------------------ */
  var QtyPlusMinus = $(".qty-plus-minus");
  QtyPlusMinus.prepend('<div class="dec ms-qtybtn">-</div>');
  QtyPlusMinus.append('<div class="inc ms-qtybtn">+</div>');

  $("body").on("click", ".ms-qtybtn", function () {

    var $qtybutton = $(this);
    var QtyoldValue = $qtybutton.parent().find("input").val();
    if ($qtybutton.text() === "+") {
      var QtynewVal = parseFloat(QtyoldValue) + 1;
    } else {

      if (QtyoldValue > 1) {
        var QtynewVal = parseFloat(QtyoldValue) - 1;
      } else {
        QtynewVal = 1;
      }
    }
    $qtybutton.parent().find("input").val(QtynewVal);
  });

  /*--------------------- Team (About Page) ---------------------- */
  $('.ms-team').owlCarousel({
    margin: 30,
    loop: true,
    dots: false,
    nav: false,
    smartSpeed: 1000,
    autoplay: true,
    items: 3,
    responsiveClass: true,
    responsive: {
      0: {
        items: 1
      },
      420: {
        items: 2
      },
      768: {
        items: 3
      },
      992: {
        items: 4
      },
      1200: {
        items: 4
      },
      1400: {
        items: 4
      }
    }
  });

  /*--------------------- New product section Slider ---------------------- */
 $('.new-product-carousel').owlCarousel({
  loop: true,
  dots: false,
  nav: false,
  smartSpeed: 1000,
  autoplay: false,   // 👈 stop auto slider
  items: 3,
  responsiveClass: true,
  responsive: {
    0: { items: 1 },
    421: { items: 2 },
    768: { items: 3 },
    992: { items: 3 },
    1200: { items: 4 },
    1367: { items: 5 }
  }
});


  /*--------------------- Category slider section (Home Page) ---------------------- */
  $('.ms-category-block').owlCarousel({
    margin: 24,
    loop: true,
    dots: false,
    nav: false,
    smartSpeed: 1500,
    autoplay: true,
    items: 3,
    responsiveClass: true,
    responsive: {
      0: {
        items: 1
      },
      420: {
        items: 2
      },
      768: {
        items: 3
      },
      992: {
        items: 4
      },
      1200: {
        items: 5
      },
      1400: {
        items: 6
      }
    }
  });

  /*--------------------- Add More Product slider section (Single Product Page) ---------------------- */
  $('.ms-add-more-slider').owlCarousel({
    margin: 24,
    loop: true,
    dots: false,
    nav: false,
    smartSpeed: 1500,
    autoplay: false,
    items: 3,
    responsiveClass: true,
    responsive: {
      0: {
        items: 1
      },
      575: {
        items: 2
      },
      768: {
        items: 2
      },
      992: {
        items: 2
      },
      1200: {
        items: 3
      },
      1400: {
        items: 3
      }
    }
  });

  /*--------------------- Testimonial Slider ---------------------- */
  $('#ms-testimonial-slider').owlCarousel({
    margin: 0,
    loop: true,
    dots: true,
    nav: false,
    animateOut: 'fadeOut',
    smartSpeed: 1000,
    autoplay: true,
    responsiveClass: true,
    responsive: {
      0: {
        items: 1
      },
      1367: {
        items: 1
      }
    }
  });

  /*--------------------- Quick view modal images select js ---------------------- */
  $('.modal').on('shown.bs.modal', function (e) {
    $(".qty-product-cover").slick("setPosition");
    $(".qty-nav-thumb").slick("setPosition");
  });
  $('.qty-product-cover', this).not('.slick-initialized').slick({
    autoplay: false,
    lazyLoad: 'ondemand',
    fade: true,
    focusOnSelect: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    asNavFor: '.qty-nav-thumb',
    infinite: false
  });

  $('.qty-nav-thumb', this).not('.slick-initialized').slick({

    autoplay: false,
    slidesToShow: 3,
    slidesToScroll: 1,
    asNavFor: '.qty-product-cover',
    dots: false,
    arrows: true,
    focusOnSelect: true,
    infinite: false,
    prevArrow: '<button class="slide-arrow prev-arrow"><</button>',
    nextArrow: '<button class="slide-arrow next-arrow">></button>',
    responsive: [
      {
        breakpoint: 420,
        settings: {
          slidesToScroll: 1,
          slidesToShow: 2,
        }
      }
    ]
  });

  /*----------------------------- Filter Icon OnClick Open filter Sidebar on shop page -----------------------------------*/
  $(".filter-toggle-icon").on("click", function () {
    $(".filter-sidebar-overlay").fadeIn();
    $(".ms-filter-sidebar").addClass("filter-sidebar-open");
  });

  $(".filter-close, .filter-sidebar-overlay").on("click", function () {
    $(".ms-filter-sidebar").removeClass("filter-sidebar-open");
    $(".filter-sidebar-overlay").fadeOut();
  });

  /*--------------------- Footer Toggle -------------------------------- */
  $(document).ready(function () {
    $(".ms-footer-links").addClass("ms-footer-dropdown");

    $('.ms-footer-heading').append("<div class='ms-heading-res'><i class='msicon msi-angle-down'></i></div>");

    $(".ms-footer-heading .ms-heading-res").click(function () {
      var $this = $(this).closest('.footer-top .col-sm-12').find('.ms-footer-dropdown');
      $this.slideToggle('slow');
      $('.ms-footer-dropdown').not($this).slideUp('slow');
    });
  });

  /*--------------------- Wishlist notify js ---------------------- */
  $('.wishlist').on("click", function () {
    $('.ms-wish-notify').fadeIn().append('<p class="wish-note">Add product in <a href="wishlist.html"> Wishlist</a> Successfully!</p>');
    setTimeout(function () {
      $('.wish-note').fadeOut()
    }, 1000);
  });

  /*--------------------- Compare notify js ---------------------- */
  $('.compare').on("click", function () {
    $('.ms-compare-notify').fadeIn().append('<p class="compare-note">Add product in <a href="compare.html"> Compare list</a> Successfully!</p>');
    setTimeout(function () {
      $('.compare-note').fadeOut()
    }, 2000);
  });

  /*--------------------- Add to cart button notify js ---------------------- */
  $('.add-to-cart').on("click", function () {
    $('.ms-cart-notify').fadeIn();
    setTimeout(function () {
      $('.ms-cart-notify').fadeOut()
    }, 2000);
  });

  /*----------------------------- Cart page Shipping Toggle -------------------------------- */
  $(document).ready(function () {
    $(".ms-sb-block-content .ms-ship-title").click(function () {
      $('.ms-sb-block-content .ms-cart-form').slideToggle('slow');
    });
  });

  /*----------------------------- Cart page Apply Coupen Toggle -------------------------------- */
  $(document).ready(function () {
    $(".ms-cart-coupan").click(function () {
      $('.ms-cart-coupan-content').slideToggle('slow');
    });
    $(".ms-checkout-coupan").click(function () {
      $('.ms-checkout-coupan-content').slideToggle('slow');
    });
  });

  /*----------------------------- Cart Page Qty Plus Minus Button  ------------------------------ */
  var CartQtyPlusMinus = $(".cart-qty-plus-minus");
  CartQtyPlusMinus.append('<div class="ms_cart_qtybtn"><div class="inc ms_qtybtn">+</div><div class="dec ms_qtybtn">-</div></div>');
  $(".cart-qty-plus-minus .ms_cart_qtybtn .ms_qtybtn").on("click", function () {
    var $cartqtybutton = $(this);
    var CartQtyoldValue = $cartqtybutton.parent().parent().find("input").val();
    if ($cartqtybutton.text() === "+") {
      var CartQtynewVal = parseFloat(CartQtyoldValue) + 1;
    } else {

      if (CartQtyoldValue > 1) {
        var CartQtynewVal = parseFloat(CartQtyoldValue) - 1;
      } else {
        CartQtynewVal = 1;
      }
    }
    $cartqtybutton.parent().parent().find("input").val(CartQtynewVal);
  });

  /*----------------------------- Sidebar Block Toggle (Checkout & Cart page) -------------------------------- */
  $(document).ready(function () {
    $(".ms-shop-sidebar .ms-sidebar-block .ms-sb-block-content, .ms-blogs-leftside .ms-sidebar-block .ms-sb-block-content, .ms-cart-rightside .ms-sidebar-block .ms-sb-block-content, .ms-checkout-rightside .ms-sidebar-block .ms-sb-block-content").addClass("ms-sidebar-dropdown");

    $('.ms-sidebar-title').append("<div class='ms-sidebar-res'><i class='msicon msi-angle-down'></i></div>");

    $(".ms-sidebar-title .ms-sidebar-res").click(function () {
      var $this = $(this).closest('.ms-shop-sidebar .ms-sidebar-block, .ms-blogs-leftside .ms-sidebar-block, .ms-cart-rightside .ms-sidebar-block, .ms-checkout-rightside .ms-sidebar-wrap').find('.ms-sidebar-dropdown');
      $this.slideToggle('slow');
    });
  });

  /*----------------------------- Remove Product (Compare page) -------------------------------- */
  $('.remove-compare-product').on("click", function () {
    $(this).parent().fadeOut();
  });

  /*----------------------------- Accordians toggle (faq page) -------------------------------- */
  // $('.ms-accordion-header').on("click", function () {
  //   $(this).parent().siblings().children(".ms-accordion-body").slideUp();
  //   $(this).parent().find(".ms-accordion-body").slideToggle();
  // });

  /*----------------------------- List Grid View -------------------------------- */
  $('.ms-gl-btn').on('click', 'button', function () {
    var $this = $(this);
    $this.addClass('active').siblings().removeClass('active');
  });

  // for 100% width list view
  function showList(e) {
    var $gridCont = $('.shop-pro-inner');
    var $listView = $('.pro-gl-content');
    e.preventDefault();
    $gridCont.addClass('list-view');
    $listView.addClass('width-100');
  }

  function gridList(e) {
    var $gridCont = $('.shop-pro-inner');
    var $gridView = $('.pro-gl-content');
    e.preventDefault();
    $gridCont.removeClass('list-view');
    $gridView.removeClass('width-100');
  }

  $(document).on('click', '.btn-grid', gridList);
  $(document).on('click', '.btn-list', showList);

  // for 50% width list view
  function showList50(e) {
    var $gridCont = $('.shop-pro-inner');
    var $listView = $('.pro-gl-content');
    e.preventDefault();
    $gridCont.addClass('list-view-50');
    $listView.addClass('width-50');
  }

  function gridList50(e) {
    var $gridCont = $('.shop-pro-inner');
    var $gridView = $('.pro-gl-content');
    e.preventDefault();
    $gridCont.removeClass('list-view-50');
    $gridView.removeClass('width-50');
  }

  $(document).on('click', '.btn-grid-50', gridList50);
  $(document).on('click', '.btn-list-50', showList50);

  /*----------------------------- Price Range slider ( Shop page ) -------------------------------- */
  const slider = document.getElementById('ms-sliderPrice');
  if (slider) {
    const rangeMin = parseInt(slider.dataset.min);
    const rangeMax = parseInt(slider.dataset.max);
    const step = parseInt(slider.dataset.step);
    const filterInputs = document.querySelectorAll('input.filter__input');

    noUiSlider.create(slider, {
      start: [rangeMin, rangeMax],
      connect: true,
      step: step,
      range: {
        'min': rangeMin,
        'max': rangeMax
      },

      // make numbers whole
      format: {
        to: value => value,
        from: value => value
      }
    });

    // bind inputs with noUiSlider 
    slider.noUiSlider.on('update', (values, handle) => {
      filterInputs[handle].value = values[handle];
    });

    filterInputs.forEach((input, indexInput) => {
      input.addEventListener('change', () => {
        slider.noUiSlider.setHandle(indexInput, input.value);
      })
    });
  }

  /*----------------------------- Product Image Zoom --------------------------------*/
  $('.zoom-image-hover').zoom();



    // Show button after scrolling down
      window.addEventListener("scroll", function () {
        const btn = document.querySelector(".back-to-top-btn");
        if (window.scrollY > 200) {
          btn.style.display = "block";
        } else {
          btn.style.display = "none";
        }
      });

      // Scroll to top when clicked
      document
        .querySelector(".back-to-top-btn")
        .addEventListener("click", function (e) {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });



           $(document).ready(function () {
            // Initialize Owl Carousel
            var relatedProductsCarousel = $(
              ".new-product-carousel"
            ).owlCarousel({
              loop: false,
              margin: 15,
              nav: false,
              dots: false,
              autoplay: false, // make sure autoplay is off
              autoplayTimeout: 0, // disable any auto interval
              autoplayHoverPause: false,
              responsive: {
                0: { items: 1 },
                600: { items: 2 },
                900: { items: 3 },
                1200: { items: 4 },
              },
            });

            // Custom Prev Button
            $("#relatedProductsPrev").click(function () {
              relatedProductsCarousel.trigger("prev.owl.carousel");
            });

            // Custom Next Button
            $("#relatedProductsNext").click(function () {
              relatedProductsCarousel.trigger("next.owl.carousel");
            });
          });











/*----------------------------- random related product  ------------------------------ */

          document.addEventListener("DOMContentLoaded", function () {
  const $carousel = $(".new-product-carousel");

  // 🔀 Shuffle cards before initializing Owl
  function shuffleCards($carousel) {
    const cards = Array.from($carousel.children());
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    cards.forEach(card => $carousel.append(card));
  }

  // 🦉 Initialize Owl Carousel (your exact configuration)
  function initOwl($carousel) {
    $carousel.owlCarousel({
      loop: true,
      dots: false,
      nav: false,
      smartSpeed: 1000,
      autoplay: false,
      items: 3,
      responsiveClass: true,
      responsive: {
        0: { items: 1 },
        421: { items: 2 },
        768: { items: 3 },
        992: { items: 3 },
        1200: { items: 4 },
        1367: { items: 5 }
      }
    });

    // 🎯 Connect your navigation buttons
 
  }

  // 🧩 Main logic — shuffle before or after initialization
  if (!$carousel.hasClass("owl-loaded")) {
    // If Owl not yet initialized → shuffle first, then init
    shuffleCards($carousel);
    initOwl($carousel);
  } else {
    // If Owl already initialized → destroy, reshuffle, reinit
    $carousel.trigger("destroy.owl.carousel");
    $carousel.removeClass("owl-loaded owl-hidden");
    $carousel.find(".owl-stage-outer").children().unwrap(); // unwrap old Owl structure
    shuffleCards($carousel);
    initOwl($carousel);
  }
});










/*----------------------------- random  product points  ------------------------------ */
document.addEventListener("DOMContentLoaded", function () {
  // Select all feature list containers inside .spec-box
  const featureLists = document.querySelectorAll(".spec-box ul");

  featureLists.forEach((ul) => {
    // Get all <li> items
    const listItems = Array.from(ul.children);

    // Fisher-Yates Shuffle
    for (let i = listItems.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [listItems[i], listItems[j]] = [listItems[j], listItems[i]];
    }

    // Re-append in new random order
    listItems.forEach((li) => ul.appendChild(li));
  });
});




  /*----------------------------- single product Slider  ------------------------------ */
  $('.single-product-cover').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: false,
    asNavFor: '.single-nav-thumb',
  });

  $('.single-nav-thumb').slick({
    slidesToShow: 4,
    slidesToScroll: 1,
    asNavFor: '.single-product-cover',
    dots: false,
    arrows: true,
    focusOnSelect: true
  });

  /*----------------------------- Single Product Color and Size Click to Active -------------------------------- */
  $(document).ready(function () {
    $(".ms-pro-variation-content ul li").click(function () {
      $(this).addClass('active').siblings().removeClass('active');
    });
  });









 const swatches =
                          document.querySelectorAll(".color-swatch");
                        swatches.forEach((swatch) => {
                          swatch.addEventListener("click", () => {
                            swatches.forEach((s) =>
                              s.classList.remove("")
                            );
                            swatch.classList.add("");
                          });
                        });



  /*----------------------------- Back to top button  ------------------------------ */
  var btn = $('.ms-back-to-top');

  $(window).scroll(function () {
    if ($(window).scrollTop() > 300) {
      btn.addClass('show');
    } else {
      btn.removeClass('show');
    }
  });

  btn.on('click', function (e) {
    e.preventDefault();
    $('html, body').animate({ scrollTop: 0 }, '300');
  });

  /*----------------------------- Template run directly --------------------*/
  // $(window).on("load", function () {

  //   setTimeout(function () {
  //     switch (window.location.protocol) {
  //       case 'file:':
  //         var alertBody = '<div id="ms-direct-run" class="ms-direct-run"><div class="ms-direct-body"><h4>Template Run Directly</h4><p>As we seeing you are try to load template without Local | Live server. it will affect missed or lost content. Please try to use Local | Live Server. </p></div></div>';
  //         $("body").append(alertBody);

  //         break;
  //       default:
  //       //some other protocol
  //     }
  //   }, 3000);
  // });

  /*----------------------------- Features sidebar ---------------------- */
  $(".ms-tools-sidebar-toggle").on("click", function (e) {
    e.preventDefault();
    if ($(this).hasClass("open-features")) {
      $(".ms-features-sidebar").stop().animate({ right: "0px" }, 100);
      $(".ms-features-sidebar-overlay").fadeIn();
      if ($(".ms-tools-sidebar-toggle").not("open-features")) {
        $(".ms-features-sidebar").stop().animate({ right: "-250px" }, 100);
        $(".ms-tools-sidebar-toggle").addClass("open-features");
      }
      if ($(".ms-tools-sidebar-toggle").not("open-features")) {
        $(".ms-features-sidebar").stop().animate({ right: "0" }, 100);
        $(".ms-tools-sidebar-toggle").addClass("open-features");
        $(".ms-features-sidebar-overlay").fadeIn();
      }
    } else {
      $(".ms-features-sidebar").stop().animate({ right: "-250px" }, 100);
      $(".ms-features-sidebar-overlay").fadeOut();
    }

    $(this).toggleClass("open-features");
    return false;

  });

  $(".ms-features-sidebar-overlay").on("click", function (e) {
    $(".ms-tools-sidebar-toggle").addClass("open-features");
    $(".ms-features-sidebar").stop().animate({ right: "-250px" }, 100);
    $(".ms-features-sidebar-overlay").fadeOut();
  });

  /*----------------------------- Change Template Color -------------------------------- */
  $('.ms-features-block').on('click', 'li', function () {
    $('link[href^="assets/css/color-"]').remove();
    var dataValue = $(this).attr('data-color');
    $('link.dark').remove();
    $("#ms-change-mode").removeClass('active');
    if ($(this).hasClass('active')) return;

    $(this).toggleClass('active').siblings().removeClass('active');

    if (dataValue != undefined) {
      $("link[href='assets/css/responsive.css']").before('<link rel="stylesheet" class="color-css" href="assets/css/color-' + dataValue + '.css" rel="stylesheet">');
    }

    return false;
  });

  /*----------------------------- Change Template Dark mode -------------------------------- */
  $(".ms-mode-switch").on("click", function (e) {
    e.preventDefault();
    $('link.color-css').remove();
    $(".ms-change-color li").removeClass('active');
    var $link = $('<link>', {
      rel: 'stylesheet',
      href: 'assets/css/dark-mode.css',
      class: 'dark'
    });
    $(this).parent().toggleClass('active');
    var modevalue = "light";
    if ($(this).parent().hasClass('ms-change-mode') && $(this).parent().hasClass('active')) {
      $("link[href='assets/css/responsive.css']").after($link);

    } else if ($(this).parent().hasClass('ms-change-mode') && !$(this).parent().hasClass('active')) {
      $('link.dark').remove();
      modevalue = "light";
    }
    if ($(this).parent().hasClass('active')) {
      $("body").addClass("dark");
      modevalue = "dark";
    } else {
      $("body").removeClass("dark");
      $('link.dark').remove();
    }
  });

  /* rtl-mode */
  $(".ms-mode-rtl .ms-rtl").on("click", function () {
    $(".ms-rtl").removeClass("active-rtl-mode");
    $(this).addClass("active-rtl-mode");
  });

  $(".rtl").on("click", function () {
    $("#add_rtl_mode").remove();
    $("head").append('<link rel="stylesheet" class="dark-link-mode" href="assets/css/rtl-mode.css" id="add_rtl_mode">');
  });
  $(".ltr").on("click", function () {
    $("#add_rtl_mode").remove();
  });

  /* bg */
  $(".bg-panel .ms-panel-bg").on("click", function () {
    $(".ms-panel-bg").removeClass("active-bg-panel");
    $(this).addClass("active-bg-panel");
  });

  $(".bg-1").on("click", function () {
    $("#add_bg").remove();
    $("body").addClass('body-bg-1').removeClass();
    $("head").append('<link rel="stylesheet" class="bg" href="assets/css/bg-1.css" id="add_bg">');
    $("body").addClass('body-bg-1');
  });

  $(".bg-2").on("click", function () {
    $("#add_bg").remove();
    $("body").addClass('body-bg-2').removeClass();
    $("head").append('<link rel="stylesheet" class="bg" href="assets/css/bg-2.css" id="add_bg">');
    $("body").addClass('body-bg-2');
  });

  $(".bg-3").on("click", function () {
    $("#add_bg").remove();
    $("body").addClass('body-bg-3').removeClass();
    $("head").append('<link rel="stylesheet" class="bg" href="assets/css/bg-3.css" id="add_bg">');
    $("body").addClass('body-bg-3');
  });

  $(".bg-4").on("click", function () {
    $("#add_bg").remove();
    $("body").addClass('body-bg-4').removeClass();
    $("head").append('<link rel="stylesheet" class="bg" href="assets/css/bg-4.css" id="add_bg">');
    $("body").addClass('body-bg-4');
  });

  $(".bg-5").on("click", function () {
    $("#add_bg").remove();
    $("body").addClass('body-bg-5').removeClass();
    $("head").append('<link rel="stylesheet" class="bg" href="assets/css/bg-5.css" id="add_bg">');
    $("body").addClass('body-bg-5');
  });

  $(".bg-6").on("click", function () {
    $("body").addClass('body-bg-6').removeClass();
    $("#add_bg").remove();
  });

})(jQuery);














 const modalImg = document.getElementById("modalImage");

                        modalImg.addEventListener("mousemove", function (e) {
                          const rect = modalImg.getBoundingClientRect();
                          let x = ((e.clientX - rect.left) / rect.width) * 100;
                          let y = ((e.clientY - rect.top) / rect.height) * 100;

                          // clamp values so corners don’t glitch
                          x = Math.min(90, Math.max(10, x));
                          y = Math.min(90, Math.max(10, y));

                          modalImg.style.transformOrigin = `${x}% ${y}%`;
                          modalImg.style.transform = "scale(1.8)";
                        });

                        modalImg.addEventListener("mouseleave", function () {
                          modalImg.style.transform = "scale(1)"; // only reset scale
                          // optional: reset origin *after* transition ends
                          setTimeout(() => {
                            modalImg.style.transformOrigin = "center center";
                          }, 300); // same as CSS transition duration
                        });









///Form/////////

$(document).ready(function () {
  $('#enquireForm').submit(function (e) {
    e.preventDefault();

    var name = $('#firstName').val().trim();
    var email = $('#email').val().trim();
    var phone = $('#phone').val().trim();
    var message = $('#message').val().trim();
    var newsletter = $('#newsletter').is(':checked');
    var terms = $('#terms').is(':checked');

    var name_regex = /^[a-zA-Z\s]*$/;
    var email_regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Validate Phone
    if (phone === "") {
      Swal.fire({
        icon: 'warning',
        title: 'Missing Phone',
        text: 'Please enter your phone number.',
        timer: 2000,
        showConfirmButton: false
      });
      $('#phone').focus();
      return false;
    }

    // Validate Name
    if (!name.match(name_regex) || name === "") {
      Swal.fire({
        icon: 'warning',
        title: 'Invalid Name',
        text: 'Please enter a valid name (letters and spaces only).',
        timer: 2000,
        showConfirmButton: false
      });
      $('#firstName').focus();
      return false;
    }

    // Validate Email
    if (!email.match(email_regex) || email === "") {
      Swal.fire({
        icon: 'warning',
        title: 'Invalid Email',
        text: 'Please enter a valid email address.',
        timer: 2000,
        showConfirmButton: false
      });
      $('#email').focus();
      return false;
    }

    // Validate Terms checkbox
    if (!terms) {
      Swal.fire({
        icon: 'warning',
        title: 'Terms Not Accepted',
        text: 'You must agree to the Terms & Conditions.',
        timer: 2000,
        showConfirmButton: false
      });
      $('#terms').focus();
      return false;
    }

    // Validate Message
    if (message === "") {
      Swal.fire({
        icon: 'warning',
        title: 'Empty Message',
        text: 'Please enter your message.',
        timer: 2000,
        showConfirmButton: false
      });
      $('#message').focus();
      return false;
    }

    // Disable button & change text
    var $btn = $(this).find('button[type="submit"]');
    $btn.prop('disabled', true).html('<i class="fas fa-spinner fa-spin me-2"></i>Sending...');

    // Prepare form data manually because no name attrs
    var formData = {
      name: name,
      email: email,
      phone: phone,
      message: message,
      newsletter: newsletter ? 'yes' : 'no',
      terms: terms ? 'yes' : 'no'
    };

    $.ajax({
      url: 'contact_vaild.php', // your PHP handler URL
      type: 'POST',
      data: formData,
      success: function (response) {
        if (response.trim() === 'sent') {
          Swal.fire({
            icon: 'success',
            title: 'Message Sent!',
            text: 'Thank you for reaching out to us.',
            timer: 3000,
            showConfirmButton: false
          });
          $('#enquireForm')[0].reset();
          $btn.html('<i class="fas fa-paper-plane me-2"></i>Send Enquiry').prop('disabled', false);
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Submission Failed',
            text: response,
            timer: 3000,
            showConfirmButton: false
          });
          $btn.html('<i class="fas fa-paper-plane me-2"></i>Retry').prop('disabled', false);
        }
      },
      error: function () {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Something went wrong. Please try again.',
          timer: 3000,
          showConfirmButton: false
        });
        $btn.html('<i class="fas fa-paper-plane me-2"></i>Retry').prop('disabled', false);
      }
    });
  });
});



























                            
  $(function () {
    let currentIndex = 0;
    let zoomEnabled = false;
    let isZoomed = false;

    const $productWrap = $(".product-main-image");
    const $mainImage = $("#mainProductImage");
    const $prevBtn = $(".prev-btn");
    const $nextBtn = $(".next-btn");
    const $thumbs = $(".product-thumbnails img");

    // Modal elements
    const $modal = $("#imageModal");
    const $modalImage = $("#modalImage");
    const $modalPrevBtn = $(".modal-prev-btn");
    const $modalNextBtn = $(".modal-next-btn");
    const $closeBtn = $(".close");
    const $modalThumbnails = $(".modal-thumbnails");

    // ✅ Get images dynamically from thumbnails
    const images = $thumbs.map(function () {
      return $(this).attr("src");
    }).get();

    // Initialize modal thumbnails
    function initModalThumbnails() {
      $modalThumbnails.empty();
      images.forEach((img, index) => {
        const $thumb = $("<img>").attr({
          src: img,
          alt: `Thumbnail ${index + 1}`,
          "data-index": index,
        });
        if (index === currentIndex) {
          $thumb.addClass("active");
        }
        $modalThumbnails.append($thumb);
      });
    }

    function showImage(index) {
      if (index < 0) index = images.length - 1;
      if (index >= images.length) index = 0;
      currentIndex = index;

      // Update main gallery
      $thumbs.removeClass("active");
      $thumbs.eq(currentIndex).addClass("active");
      $mainImage.attr("src", images[currentIndex]);

      // Update modal if open
      if ($modal.is(":visible")) {
        $modalImage.attr("src", images[currentIndex]);
        $(".modal-thumbnails img").removeClass("active");
        $(".modal-thumbnails img")
          .eq(currentIndex)
          .addClass("active");
        isZoomed = false;
        $modalImage.removeClass("zoomed");
      }

      // Reinitialize zoom
      if (zoomEnabled) {
        $mainImage.off("load.showImage");
        $mainImage.on("load.showImage", function () {
          setTimeout(initZoom, 50);
        });
      }
    }

    function initZoom() {
      if (!$modal.is(":visible")) {
        $mainImage.zoom();
        zoomEnabled = true;
      }
    }

    function destroyZoomImmediate() {
      $mainImage.trigger("zoom.destroy");
      zoomEnabled = false;
    }

    // Initialize
    $thumbs.each(function (i) {
      $(this).attr("data-index", i);
    });
    showImage(0);
    setTimeout(initZoom, 100);

    // Thumbnail clicks
    $thumbs.on("click", function () {
      const idx = Number($(this).attr("data-index"));
      showImage(idx);
    });

    // Nav buttons
    $prevBtn.on("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      showImage(currentIndex - 1);
    });

    $nextBtn.on("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      showImage(currentIndex + 1);
    });

    // Zoom handling for nav
    [$prevBtn, $nextBtn].forEach(($btn) => {
      $btn.on("mouseenter touchstart", destroyZoomImmediate);
      $btn.on("mouseleave touchend", function () {
        if (!zoomEnabled && !$modal.is(":visible")) {
          setTimeout(() => {
            if ($mainImage[0].complete) initZoom();
          }, 80);
        }
      });
    });

    $productWrap.on("mouseleave", function () {
      if (!zoomEnabled && !$modal.is(":visible")) {
        setTimeout(() => {
          if ($mainImage[0].complete) initZoom();
        }, 80);
      }
    });

    // Open modal
    $mainImage.on("click", function () {
      destroyZoomImmediate();
      initModalThumbnails();
      $modalImage.attr("src", images[currentIndex]);
      $modal.show();
      $("body").css("overflow", "hidden");
    });

    // Close modal
    function closeModal() {
      $modal.hide();
      $("body").css("overflow", "auto");
      isZoomed = false;
      $modalImage.removeClass("zoomed");
      setTimeout(initZoom, 100);
    }

    $closeBtn.on("click", closeModal);
    $modal.on("click", function (e) {
      if (e.target === this) closeModal();
    });

    // Modal nav
    $modalPrevBtn.on("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      showImage(currentIndex - 1);
    });

    $modalNextBtn.on("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      showImage(currentIndex + 1);
    });

    // Modal thumbs
    $modalThumbnails.on("click", "img", function () {
      const idx = Number($(this).attr("data-index"));
      showImage(idx);
    });

    // Zoom in modal
    $modalImage.on("click", function (e) {
      e.stopPropagation();
      isZoomed = !isZoomed;
      $(this).toggleClass("zoomed", isZoomed);
    });

    // Keyboard nav
    $(document).on("keydown", function (e) {
      if ($modal.is(":visible")) {
        switch (e.key) {
          case "Escape": closeModal(); break;
          case "ArrowLeft": showImage(currentIndex - 1); break;
          case "ArrowRight": showImage(currentIndex + 1); break;
        }
      }
    });
  });
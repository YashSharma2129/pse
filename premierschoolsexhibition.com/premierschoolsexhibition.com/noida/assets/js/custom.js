$('#cat-1').owlCarousel({
    items: 6,
    loop: true,
    margin: 20,
    nav: false,
    dots: false,
    autoplay: true,
    rtl: true,
    slideTransition: 'linear',
    autoplayTimeout: 2500,
    autoplaySpeed: 3000,
    autoplayHoverPause: false,
    responsive: {
        0: {
            items: 2
        },
        600: {
            items: 3
        },
        1000: {
            items: 6
        }
    }
})
$('#cat-2').owlCarousel({
    items: 6,
    loop: true,
    margin: 20,
    nav: false,
    dots: false,
    autoplay: true,
    slideTransition: 'linear',
    autoplayTimeout: 2500,
    autoplaySpeed: 3000,
    autoplayHoverPause: false,
    responsive: {
        0: {
            items: 2
        },
        600: {
            items: 3
        },
        1000: {
            items: 6
        }
    }
})
$('#cat-3').owlCarousel({
    items: 4,
    loop: false,
    margin: 20,
    nav: true,
    dots: false,
    autoplay: true,
    responsive: {
        0: {
            items: 1
        },
        600: {
            items: 2
        },
        1200: {
            items: 4
        }
    }
})

$(document).ready(function() {
    var owl = $('#cat-4');

    owl.owlCarousel({
        items: 4,
        loop: false,
        margin: 20,
        nav: false,
        dots: false,
        autoplay: false,
        autoplayTimeout: 3000,
        autoplayHoverPause: true,
        responsive: {
            0: {
                items: 1,
                nav: true
            },
            600: {
                items: 2,
                nav: true
            },
            1000: {
                items: 4,
                nav: true
            }
        }
    });

    // ✅ Pause autoplay when video is played
    $('iframe').each(function() {
        var iframe = $(this)[0];
        var player = new YT.Player(iframe, {
            events: {
                'onStateChange': function(event) {
                    if (event.data == YT.PlayerState.PLAYING) {
                        owl.trigger('stop.owl.autoplay'); // pause carousel
                    }
                    if (event.data == YT.PlayerState.PAUSED || event.data == YT.PlayerState.ENDED) {
                        owl.trigger('play.owl.autoplay', [3000]); // resume autoplay
                    }
                }
            }
        });
    });
});

$('#cat-5').owlCarousel({
    items: 2,
    loop: true,
    margin: 20,
    nav: true,
    dots: false,
    autoplay: true,
    responsive: {
        0: {
            items: 1
        },
        600: {
            items: 2
        }
    }
})
$('#cat-6').owlCarousel({
    loop: true,
    autoplay: true,
    items: 1,
    dots: false,
    nav: true,
    slideTransition: 'linear',
    autoplayTimeout: 2500,
    autoplaySpeed: 3000,
    autoplayHoverPause: true,
    animateOut: 'slideOutUp',
    animateIn: 'slideInUp'
})


// const swiper = new Swiper('.swiper', {
//   loop: true,
//   slidesPerView: 1,
//   spaceBetween: 20,
//   autoplay: true,
//   centeredSlides: true,
//   navigation: {
//     nextEl: '.swiper-button-next',
//     prevEl: '.swiper-button-prev',
//   },
// })


const swiper = new Swiper('.swiper', {
    loop: true,
    spaceBetween: 20,
    centeredSlides: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    breakpoints: {
        0: {
            slidesPerView: 1
        },
        800: {
            slidesPerView: 2
        }
    }
});
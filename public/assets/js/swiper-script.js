document.addEventListener("DOMContentLoaded", function () {
	var hasManyTestimonials = document.querySelectorAll(".swiper-testimonial .swiper-slide").length > 1;
	var swiperTestimonial = new Swiper(".swiper-testimonial", {
	slidesPerView: 1,
	spaceBetween: 20,
	loop: hasManyTestimonials,
	loopedSlides: 5,
	grabCursor: hasManyTestimonials,
	observer: true,
	observeParents: true,
	speed: 1000,
	autoplay: hasManyTestimonials && {
		delay: 2000,
		disableOnInteraction: false,
		pauseOnMouseEnter: true,
	},
	});
});

document.addEventListener("DOMContentLoaded", function() {
    var swiperPartner = new Swiper(".swiper-partner", {
        slidesPerView: 5,
        spaceBetween: 20,
        loop: true,
        grabCursor: true,
        observer: true,
        speed: 1800,
        observeParents: true,
        autoplay: {
            delay: 1,
            delay: 2000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
        },
        breakpoints: {
            0: { 
                slidesPerView: 2,
                spaceBetween: 30
            },
            768: {
                slidesPerView: 3,
                spaceBetween: 100
            },
            992: { 
                slidesPerView: 5
            },
        },
    });
});
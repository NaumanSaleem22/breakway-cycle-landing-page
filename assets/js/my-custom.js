
$(document).delegate(".menu-btn","click", function(){
	"use strict";
	$(this).toggleClass("menu-btn-open");	
	
	});
	
$(document).delegate(".menu-btn","click", function(){
	"use strict";
	$(document).find(".menu").toggleClass("menu-open");	
	
	});	


$(document).delegate(".menu__link","click", function(){
            "use strict";
            $(this).next(".sub-menu").toggleClass("my-active");

            });
	
$(document).delegate(".sub-menuzx","click", function(){
	"use strict";
	$(this).next(".sub-sub-menu").toggleClass("unset2");		
});	


$(document).ready(function () {
	"use strict";

 $('.cat-home').owlCarousel({
	loop: true,
	margin: 10,
	autoplay: true,
	responsiveClass: true,
	responsive: {
	  0: {
		items: 2.2,
		nav: false,
		  margin: 15,
		loop: true,
		dots: false,
	  },
	  600: {
		items: 4,
		loop: true,
		nav: false
	  },
	  1000: {
		items: 5,
		nav: false,
		loop: true,
		margin: 30,
		dots: false,
	  }
	}
  });
	
 $('.pro-slider').owlCarousel({
	loop: true,
	margin: 10,
	 nav: true,
	autoplay: true,
	responsiveClass: true,
	responsive: {
	  0: {
		items: 1.5,
		nav: true,
		loop: true,
		dots: false,
		  margin: 15,
	  },
	  600: {
		items: 4,
		loop: true,
		nav: true
	  },
	  1000: {
		items: 4.8,
		nav: true,
		loop: true,
		margin: 25,
		dots: false,
	  }
	}
  });	
	
   $('.main-slider').owlCarousel({
	loop: true,
	margin: 10,
	autoplay: true,
	responsiveClass: true,
	responsive: {
		0: {
			items: 1,
			nav: false,
			loop: true,
			dots: false,
		  },
		  600: {
			items: 1,
			loop: true,
			nav: true
		  },
	  1000: {
		items: 1,
		nav: false,
		loop: true,
		margin: 25,
		dots: false,
	  }
	}
  });
	
 $('.shop-brand-home').owlCarousel({
	loop: true,
	margin: 10,
	autoplay: true,
	responsiveClass: true,
	responsive: {
	  0: {
		items: 2.2,
		nav: false,
		loop: true,
		dots: false,
	  },
	  600: {
		items: 4.5,
		loop: true,
		nav: false
	  },
	  1000: {
		items: 5.5,
		nav: false,
		loop: true,
		margin: 25,
		dots: false,
	  }
	}
  });	
	
			
$(window).scroll(function() {
if ($(this).scrollTop() > 1){  

	  $('header').addClass("sticky");

 }
else{
	 $('header').removeClass("sticky");

 }
});
		
});


$(document).ready(function() {
	"use strict";

	$(".fancybox").fancybox({
		type: "iframe",
		});
	
   $('.fancybox').fancybox();

	

});


$('.js-anchor-link').click(function(e){
	"use strict";
  e.preventDefault();
  var target = $($(this).attr('href'));
  if(target.length){
    var scrollTo = target.offset().top;
    $('body, html').animate({scrollTop: scrollTo+'px'}, 800);
  }
});


$('.menu-btn').on('click', function() {
		  "use strict";

		var elem = $(this),
		    item = $('.menu__item'),
		    active = 'is-active',
			list = $('.menu__list'),
		    play = 'menu__item--play';

		if (  elem.hasClass(active) ) {
			elem.removeClass(active);
			item.each(function(i) {
				var row = $(this);
					setTimeout(function() {
						row.removeClass(play);
						
				}, );
			});
		}

		else {
			elem.addClass(active);
			item.each(function(i) {
				var row = $(this);
					setTimeout(function() {
						row.addClass(play);
						
				}, );
			});
		}

	});


var wow = new WOW(
  {
    boxClass:     'wow',      // animated element css class (default is wow)
    animateClass: 'animated', // animation css class (default is animated)
    offset:       0,          // distance to the element when triggering the animation (default is 0)
    mobile:       true,       // trigger animations on mobile devices (default is true)
    live:         true,       // act on asynchronously loaded content (default is true)
    callback:     function(box) {
      // the callback is fired every time an animation is started
      // the argument that is passed in is the DOM node being animated
    },
    scrollContainer: null // optional scroll container selector, otherwise use window
  }
);
wow.init();
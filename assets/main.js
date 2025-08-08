
import { gsap } from "gsap";




// AOS Animation
import AOS from "aos";
import "aos/dist/aos.css";

// Swiper
import Swiper from "swiper/bundle";
import "swiper/css/bundle";

// Initialize AOS
AOS.init({
  once:false
});

// Annoumcemebt Bar 
const AnnouncementBar = new Swiper(".swiper-announcementBar", {
  loop: true,
  autoplay: {
    delay: 3000,
  },
  pagination: {
    el: ".swiper-pagination",
  },
  navigation:{
       nextEl: ".button-next",
        prevEl: ".button-prev"
  }
});

// Hero Section er Data 

    var HeroSection = new Swiper(".HeroSectionSwiper", {
      loop:true,
      fadeEffect:true,
      effect:"fade",
      spaceBetween: 25,
      centeredSlides: true,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false
      },
      pagination: {
        el: ".swiper-pagination",
        clickable:true,
       
        type:"bullets"
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev"
      },
       on: {
    slideChangeTransitionStart: function () {
      // Remove inline styles from previous slide
      gsap.set(".HeroHeadingText", { clearProps: "all" });

      // Animate the active slide's text
      const activeSlide = this.slides[this.activeIndex];
      const heading = activeSlide.querySelector(".HeroHeadingText");
      if (heading) {
        gsap.fromTo(heading,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
        );
      }
    }
  }
      
    });


    // Product Page Image Gelarry 


const MobileThums= new Swiper('.MobileThums',{

loop:true,
slidesPerView:6,
spaceBetween:15,
 pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
 navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev'
    }


})


const ShippingLastSection=new Swiper('.ShippingLastSection',{
clickable:true,
autoplay:{
delay:1000

},
slidesPerView:1,
spaceBetween:10,
 pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      breakpoints:{


         1024: {
      slidesPerView: 4
    }
      }




})

// collection section 

const CollectionSection = new Swiper('.CollectionSection',{


slidesPerView:1.3,
spaceBetween:10,
clickable:true,
loop:true,
navigation: {
    nextEl: '.CollectionLeft',
    prevEl: '.CollectionRight',
  },
breakpoints:{

    640: {
      slidesPerView: 1.3
    },
    768: {
      slidesPerView: 2.3
    },
    1024: {
      slidesPerView: 4.3
    },

}


})
//select toggle 
const SelectToggleProduct= new Swiper('.SelectToggleProduct',{

slidesPerView:1.3,
spaceBetween:15,
clickable:true,
loop:true,
navigation: {
    nextEl: '.ToggleLef',
    prevEl: '.ToggleRight',
  },
breakpoints:{

    640: {
      slidesPerView: 1.3
    },
    768: {
      slidesPerView: 2.3
    },
    1024: {
      slidesPerView: 3.3
    },

}



  
})

const SpecialToggleProduct=new Swiper('.SpecialToggleProduct',{

slidesPerView:1.3,
spaceBetween:15,
clickable:true,
loop:true,
navigation: {
    nextEl: '.ToggleLef',
    prevEl: '.ToggleRight',
  },
breakpoints:{

    640: {
      slidesPerView: 1.3
    },
    768: {
      slidesPerView: 2.3
    },
    1024: {
      slidesPerView: 3.3
    },

}




})
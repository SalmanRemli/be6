//   site animation here
gsap.fromTo("#title",{
    scale : 2,
    y : -160 //translate y
},{
    scale : 1,
    y : 0,
    duration : 1,
    scrollTrigger : {
        trigger : "#title",
        end : "bottom top",
        invalidateOnRefresh : true,
        scrub : 2,
        ease : "expoScale(0.5,7,none)",
    }
})


// Image Section Animation

gsap.to("#image-section2", {
  clipPath: "circle(100% at 50% 50%)",
  scrollTrigger: {
    trigger: ".image-section",   // section container
    start: "top top+80",        // adjust offset to match navbar height
    end: "bottom top",           // when section leaves viewport
    scrub: 2,
    pin: true,

    onEnter: () => document.body.classList.add("dark-theme"),
    onLeaveBack: () => document.body.classList.remove("dark-theme")
  }
});


// Furniture Section Animation


// Select all grid items
const gridWrapper = gsap.utils.toArray(".grid-items");

gridWrapper.forEach(wrapper => {

    // Select all box elements within the current wrapper
    const boxes = wrapper.querySelectorAll('.box');

    // create GSAP Animation use box element
    boxes.forEach(box => {
        // create gsap animation
        gsap.from(box,{
            y : 500,
            duration : 0.5,
            scrollTrigger : {
                trigger : box,
                start : "top bottom",
                end : "bottom top",
                scrub : 4
            }
        })
    })
})



// Change text of furniture section

const heading = document.querySelector(".furniture-title h2");
const sections = gsap.utils.toArray(".grid-wrapper");



let text_h2 = gsap.timeline({
    scrollTrigger : {
        trigger : "#furniture-section > .container",
        start : "top 50%",
        end : "top 50% ",
        scrub : 2,
        ease : "ease",
        // markers : true,
         onEnter : () => {
            
            gsap.set(heading, {position : "fixed", bottom : 0, zIndex : 1000})
            
        },

        onEnterBack : () => {
            
             gsap.set(heading, {position : "relative", bottom : "0"})
        }

    }
})


// change text on scroll
sections.forEach((section ,i) => {
    // create gsap animation
    ScrollTrigger.create({
        trigger : section,
        start: "top 80%",

        end : "bottom top",
        onEnter : () => {
            updateHeading(i)

            // add dark theme class to body when index is 0
            if(i == 0){
                document.body.classList.remove("dark-theme")
            }
          
        },

        onEnterBack : () => {
            updateHeading(i);
              if(i == 0){
                document.body.classList.add("dark-theme")
            }
           
        }
    })
})


// update the heading text based on the index

function updateHeading(index){
    const headingTexts = ["STYLE", "ELEGANT", "CLASSY"];
    heading.textContent = headingTexts[index];


}

// Initiallyy set the heading text to the first item 

updateHeading(0)

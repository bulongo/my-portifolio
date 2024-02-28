const navAbout = document.getElementById("navAbout")
const navWork = document.getElementById("navWork")
const body = document.getElementById("body");
const hero = document.querySelector(".hero");
// const about = document.getElementById("about");
const aboutp = Array.from(document.getElementsByClassName("about-p"))
const scrollPrompt = document.querySelector(".scrolling");
// projects is the whole section that contains the projects
const allProjects = document.getElementById("projects")
// project is the Individual project inside the projects section
const project = Array.from(document.getElementsByClassName("project"))

// Helper function
let domReady = (cb) => {
  document.readyState === 'interactive' || document.readyState === 'complete'
    ? cb()
    : document.addEventListener('DOMContentLoaded', cb);
};

domReady(() => {
  // Display body when DOM is loaded
  document.body.style.visibility = 'visible';
});


const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1,1.001 - Math.pow(2, -10 * t))
})

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}

requestAnimationFrame(raf)


const aboutObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.className = "inbound";
      navAbout.style.background = "rgba(51,163,175,0.4)"
      navAbout.style.boxShadow = "0px 2px 10px 1px rgba(51,163,175,0.9)"

      navWork.style.background = "none"
      navWork.style.boxShadow = "none"

         // when I go back and forth the background is misbehaving. but now when I scroll to work dustpart
      // goes up
    } else {
      navAbout.style.background = "none"
      navAbout.style.boxShadow = "none"
      // navAbout.children[0].style.color = "#eee"
    }
  });
}, {
  threshold: .3,
})

aboutp.forEach((about) => {
  aboutObserver.observe(about);
})


// THE PROJECT SECTION OBSERVER

const projectsObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if(entry.isIntersecting){
      // entry.target.className = "inbound";
      navAbout.style.background = "none"
      navAbout.style.boxShadow = "none"

      // navAbout.children[0].style.color = "#eee"
      navWork.style.background = "rgba(51,163,175,0.4)"
      navWork.style.boxShadow = "0px 2px 10px 1px rgba(51,163,175,0.9)"

      // navWork.children[0].style.color = "#333"
    }else {
      navWork.style.background = "none"
      navWork.style.boxShadow = "none"
      // navAbout.children[0].style.color = "#eee"
    }
  })
},{
    threshold: .08,
})

projectsObserver.observe(allProjects)

// INDIVIDUAL PROJECTS OBSERVER
//
const projectObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if(entry.isIntersecting){
      // add a className to it to animate with gsap
      // console.log('hello world')
      entry.target.classList.add("projectActive")
      // openProjectItem(entry.target.id)
      // console.log(entry.target.id)
      // lets also get the title and send it to openProjectItem
      projectObserver.unobserve(entry.target)
    }
  })
}, {
    threshold: 1,
})

project.forEach((projectItem) => {
  projectObserver.observe(projectItem)
})

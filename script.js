// ==============================
// Portfolio Project Loader
// ==============================

document.addEventListener("DOMContentLoaded", () => {
    loadProjects();
});

// ==============================
// Load Projects
// ==============================

async function loadProjects() {
    try {

        const response = await fetch("projects.json");

        if (!response.ok) {
            throw new Error("Unable to load projects.json");
        }

        const projects = await response.json();

        displayProjects(projects);

    } catch (error) {

        console.error(error);

        document.getElementById("projects-container").innerHTML =
            `
            <p class="error">
                Failed to load projects.
            </p>
            `;

    }
}

// ==============================
// Display Projects
// ==============================

// ==============================
// Display Projects
// ==============================

function displayProjects(projects) {

    const container = document.getElementById("projects-container");

    container.innerHTML = "";

    projects.forEach((project, index) => {

        const technologies = project.technologies
            .map(tech => `<span class="tech">${tech}</span>`)
            .join("");

        const card = document.createElement("div");

        card.className = "project-card";

        card.innerHTML = `

        <div class="project-image">

            <img
    loading="lazy"
    id="project-image-${index}"
    src="${project.images[0]}"
    alt="${project.title}"
    class="gallery-image"
    onclick="openLightbox(${index})"
>

            <button
                class="slider-btn prev-btn"
                onclick="changeImage(${index}, -1)">
                &#10094;
            </button>

            <button
                class="slider-btn next-btn"
                onclick="changeImage(${index}, 1)">
                &#10095;
            </button>

            <div
                class="image-counter"
                id="counter-${index}">

                1 / ${project.images.length}

            </div>

        </div>

        <div class="project-content">

            <h3>${project.title}</h3>

            <p>${project.description}</p>

            <div class="technology-list">

                ${technologies}

            </div>

            <div class="project-buttons">

                <a
                    href="${project.github}"
                    target="_blank"
                    class="btn github-btn">

                    GitHub

                </a>

                <a
                    href="${project.live}"
                    target="_blank"
                    class="btn live-btn">

                    Live Demo

                </a>

            </div>

        </div>

        `;

        container.appendChild(card);

    });

    window.projectData = projects;

    window.currentImages = new Array(projects.length).fill(0);

}
// ==============================
// Image Slider
// ==============================

function changeImage(projectIndex, direction) {

    const project = window.projectData[projectIndex];

    let current = window.currentImages[projectIndex];

    current += direction;

    if (current < 0) {

        current = project.images.length - 1;

    }

    if (current >= project.images.length) {

        current = 0;

    }

    window.currentImages[projectIndex] = current;

    const image = document.getElementById(`project-image-${projectIndex}`);

    image.style.opacity = 0;

    setTimeout(() => {

        image.src = project.images[current];

        image.style.opacity = 1;

    }, 180);

    document.getElementById(`counter-${projectIndex}`).textContent =
        `${current + 1} / ${project.images.length}`;

}
// ==============================
// Lightbox
// ==============================

let lightboxProject = 0;

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const closeLightbox = document.querySelector(".close-lightbox");
const prevLightbox = document.getElementById("lightbox-prev");
const nextLightbox = document.getElementById("lightbox-next");

function openLightbox(projectIndex){

    lightboxProject = projectIndex;

    lightbox.style.display = "flex";

    lightboxImage.src =
        window.projectData[projectIndex]
        .images[window.currentImages[projectIndex]];

}

function closeGallery(){

    lightbox.style.display = "none";

}

closeLightbox.onclick = closeGallery;

lightbox.onclick = function(e){

    if(e.target === lightbox){

        closeGallery();

    }

};

prevLightbox.onclick = function(){

    changeImage(lightboxProject,-1);

    lightboxImage.src =
        window.projectData[lightboxProject]
        .images[window.currentImages[lightboxProject]];

};

nextLightbox.onclick = function(){

    changeImage(lightboxProject,1);

    lightboxImage.src =
        window.projectData[lightboxProject]
        .images[window.currentImages[lightboxProject]];

};

document.addEventListener("keydown",function(e){

    if(lightbox.style.display!=="flex") return;

    if(e.key==="Escape"){

        closeGallery();

    }

    if(e.key==="ArrowLeft"){

        prevLightbox.click();

    }

    if(e.key==="ArrowRight"){

        nextLightbox.click();

    }

});
// ==============================
// Theme Toggle
// ==============================

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if(savedTheme === "dark"){

    document.body.classList.add("dark-theme");

    themeIcon.classList.remove("fa-moon");

    themeIcon.classList.add("fa-sun");

}

// Toggle theme

themeToggle.addEventListener("click",()=>{

    document.body.classList.toggle("dark-theme");

    const dark =
        document.body.classList.contains("dark-theme");

    if(dark){

        themeIcon.classList.remove("fa-moon");

        themeIcon.classList.add("fa-sun");

        localStorage.setItem("theme","dark");

    }else{

        themeIcon.classList.remove("fa-sun");

        themeIcon.classList.add("fa-moon");

        localStorage.setItem("theme","light");

    }

});
// ==============================
// Contact Form
// ==============================

document.getElementById("contact-form").addEventListener("submit", function(e){

    e.preventDefault();

    alert("Thank you! Your message has been received.");

    this.reset();

});

// ==============================
// Back To Top
// ==============================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        backToTop.style.display="block";

    }else{

        backToTop.style.display="none";

    }

});

backToTop.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});
// ==============================
// Scroll Reveal
// ==============================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.15
});

sections.forEach(section=>{

    section.classList.add("hidden");

    observer.observe(section);

});


// ==============================
// Active Navigation
// ==============================

const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop=section.offsetTop-120;

        const sectionHeight=section.clientHeight;

        if(scrollY>=sectionTop){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#" + current){

            link.classList.add("active");

        }

    });

});
// ==============================
// Typing Animation
// ==============================

const roles = [

    "Software Engineering Student",

    "Flutter Developer",

    "Python Developer",

    "AI Enthusiast",

    "Web Developer"

];

let roleIndex = 0;

let charIndex = 0;

let deleting = false;

const typingText = document.getElementById("typing-text");

function typeEffect(){

    const current = roles[roleIndex];

    if(!deleting){

        typingText.textContent = current.substring(0,charIndex++);

        if(charIndex > current.length){

            deleting = true;

            setTimeout(typeEffect,1500);

            return;

        }

    }else{

        typingText.textContent = current.substring(0,charIndex--);

        if(charIndex < 0){

            deleting = false;

            roleIndex = (roleIndex + 1) % roles.length;

        }

    }

    setTimeout(typeEffect,deleting ? 40 : 90);

}

typeEffect();
// ==============================
// Animated Counters
// ==============================

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(!entry.isIntersecting) return;

const counter = entry.target;

const target = parseFloat(counter.dataset.target);

let value = 0;

const increment = target / 100;

const update = ()=>{

value += increment;

if(value >= target){

counter.textContent = target;

}else{

counter.textContent =
target % 1 !== 0
? value.toFixed(2)
: Math.floor(value);

requestAnimationFrame(update);

}

};

update();

counterObserver.unobserve(counter);

});

});

counters.forEach(counter=>{

counterObserver.observe(counter);

});
document.querySelectorAll("img").forEach(img=>{

img.onerror=function(){

this.src="assets/profile.jpg";

};

});
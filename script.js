// Initialize Lucide icons
lucide.createIcons();

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu functionality
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const closeMenuBtn = document.querySelector('.close-menu-btn');
const mobileMenu = document.querySelector('.mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.add('active');
});

closeMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
});


// Hero section background rotation
const destinations = [
    {
        name: "Nine Arches Bridge",
        image: "Nine_Arches_Bridge.jpg",
    },
    {
        name: "Sigiriya",
        image: "sigiriya.jpg",
    },
    {
        name: "Polonnaruwa",
        image: "Polonnaruwa.jpg",
    },
    {
        name: "Anuradhapura",
        image: "Anuradhapura.jpg",
    },
    {
        name: "Kandy",
        image: "Kandy.jpg",
    },
];

const heroBackground = document.querySelector('.hero-background');
const destinationText = document.querySelector('.destination-text');
const indicators = document.querySelector('.hero-indicators');

// Create indicators
destinations.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.classList.add('indicator-dot');
    if (index === 0) dot.classList.add('active');
    indicators.appendChild(dot);
});

let currentDestination = 0;

function updateBackground() {
    // Update background image
    heroBackground.style.backgroundImage = `url(${destinations[currentDestination].image})`;
    
    // Update destination text
    destinationText.textContent = destinations[currentDestination].name;
    
    // Update indicators
    document.querySelectorAll('.indicator-dot').forEach((dot, index) => {
        if (index === currentDestination) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// Initialize first background
updateBackground();

// Rotate backgrounds every 5 seconds
setInterval(() => {
    currentDestination = (currentDestination + 1) % destinations.length;
    updateBackground();
}, 5000);

// Featured destinations data
/*const featuredDestinations = [
    {
        id: 1,
        name: "Bora Bora",
        location: "French Polynesia",
        image: "images (1).jpg",
        rating: 4.9,
        price: 55,
    },
    {
        id: 2,
        name: "Amalfi Coast",
        location: "Italy",
        image: "images (2).jpg",
        rating: 4.8,
        price: 60,
    },
    {
        id: 3,
        name: "Santorini",
        location: "Greece",
        image: "images (3).jpg",
        rating: 4.7,
        price: 55,
    },
    {
        id: 4,
        name: "Ella",
        location: "Bulathkohupitiya",
        image: "images (1).jpg",
        price: 65,
    },
    {
        id: 5,
        name: "Ella",
        location: "Bulathkohupitiya",
        image: "images (2).jpg",
        price: 65,
    },
    {
        id: 6,
        name: "Ella",
        location: "Bulathkohupitiya",
        image: "images (3).jpg",
        price: 60,
    },
];*/

// Populate destinations carousel
const carousel = document.querySelector('.destinations-carousel');

featuredDestinations.forEach(destination => {
    const card = document.createElement('div');
    card.className = 'destination-card';
    card.innerHTML = `
        <div class="card-image">
            <img src="${destination.image}" alt="${destination.name}">
            <span class="price">$${destination.price} per person</span>
        </div>
        <div class="card-content">
            <h3>${destination.name}</h3>
            <div class="location">
                <i data-lucide="map-pin"></i>
                ${destination.location}
            </div>
            <div class="rating">
                <i data-lucide="star" class="star-icon"></i>
                ${destination.rating}
            </div>
        </div>
    `;
    carousel.appendChild(card);
});

// Carousel navigation
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');

prevBtn.addEventListener('click', () => {
    carousel.scrollBy({ left: -carousel.offsetWidth * 0.7, behavior: 'smooth' });
});

nextBtn.addEventListener('click', () => {
    carousel.scrollBy({ left: carousel.offsetWidth * 0.7, behavior: 'smooth' });
});

// Check scroll position for carousel buttons
function updateCarouselButtons() {
    const canScrollLeft = carousel.scrollLeft > 0;
    const canScrollRight = carousel.scrollLeft < carousel.scrollWidth - carousel.clientWidth - 10;
    
    prevBtn.disabled = !canScrollLeft;
    nextBtn.disabled = !canScrollRight;
    
    prevBtn.style.opacity = canScrollLeft ? '1' : '0.5';
    nextBtn.style.opacity = canScrollRight ? '1' : '0.5';
}

carousel.addEventListener('scroll', updateCarouselButtons);
updateCarouselButtons(); // Initial check



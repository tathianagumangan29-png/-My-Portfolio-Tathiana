// =================================
// PAGE NAVIGATION (SWITCH PAGES)
// =================================
function showPage(pageId, event) {

    // Stop the browser from jumping to the anchor
    if (event) {
        event.preventDefault();
    }

    // Hide all pages
    document.querySelectorAll(".page-section")
        .forEach(function(page) {
            page.classList.remove("active");
        });

    // Show the selected page
    const selectedPage = document.getElementById(pageId);

    if (selectedPage && selectedPage.classList.contains("page-section")) {

        void selectedPage.offsetWidth;
        selectedPage.classList.add("active");

    } else {

        // Fallback to home if the page does not exist
        const homePage = document.getElementById("home");

        if (homePage) {
            homePage.classList.add("active");
        }

        pageId = "home";
    }

    // Highlight the active navigation link
    document.querySelectorAll(".nav-links a")
        .forEach(function(link) {

            const linkPage = link.getAttribute("href").substring(1);

            if (linkPage === pageId) {
                link.classList.add("active");
            } else {
                link.classList.remove("active");
            }
        });

    // Scroll to the top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Restart the entrance animation of the new page
    const currentPage = document.querySelector(".page-section.active");

    if (currentPage) {
        currentPage.style.animation = "none";
        void currentPage.offsetWidth;
        currentPage.style.animation = "";
    }

    // Restart the sliding cards when going back to Home
    if (pageId === "home") {
        showCard(0);
    }

    // Update the URL
    if (location.hash !== "#" + pageId) {
        history.pushState(null, "", "#" + pageId);
    }
}


// Show a page without adding another history entry
function showPageWithoutHistory(pageId) {

    document.querySelectorAll(".page-section")
        .forEach(function(page) {
            page.classList.remove("active");
        });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage && selectedPage.classList.contains("page-section")) {

        void selectedPage.offsetWidth;
        selectedPage.classList.add("active");

    } else {

        const homePage = document.getElementById("home");

        if (homePage) {
            homePage.classList.add("active");
        }
    }

    // Highlight the active navigation link
    document.querySelectorAll(".nav-links a")
        .forEach(function(link) {

            const linkPage = link.getAttribute("href").substring(1);

            if (linkPage === (selectedPage ? pageId : "home")) {
                link.classList.add("active");
            } else {
                link.classList.remove("active");
            }
        });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// Browser Back and Forward buttons
window.addEventListener("popstate", function() {

    const pageId = location.hash.substring(1);

    showPageWithoutHistory(pageId);
});


// =================================
// SLIDING CARDS
// HOBBIES / GOALS / ACHIEVEMENTS
// =================================
const sliderNames = ["Hobbies", "Goals", "Achievements"];


function getActiveCardIndex() {

    const cards = document.querySelectorAll(".slider-card");

    let current = 0;

    cards.forEach(function(card, index) {
        if (card.classList.contains("active-slider")) {
            current = index;
        }
    });

    return current;
}


function showCard(cardIndex) {

    const cards = document.querySelectorAll(".slider-card");
    const dots = document.querySelectorAll(".slider-dots button");
    const label = document.getElementById("sliderLabel");

    if (cards.length === 0) {
        return;
    }

    // Hide all cards
    cards.forEach(function(card) {
        card.classList.remove("active-slider");
    });

    // Reset the dots
    dots.forEach(function(dot) {
        dot.classList.remove("active");
    });

    // Show the selected card
    const selectedCard = cards[cardIndex];

    if (selectedCard) {

        void selectedCard.offsetWidth;

        selectedCard.classList.add("active-slider");
    }

    // Highlight the matching dot
    if (dots[cardIndex]) {
        dots[cardIndex].classList.add("active");
    }

    // Update the label
    if (label) {
        label.textContent = "Showing: " + sliderNames[cardIndex];
    }
}


// Next or previous card
function nextCard(direction) {

    const cards = document.querySelectorAll(".slider-card");

    if (cards.length === 0) {
        return;
    }

    let next = getActiveCardIndex() + direction;

    // Wrap around
    if (next < 0) {
        next = cards.length - 1;
    }

    if (next >= cards.length) {
        next = 0;
    }

    showCard(next);
}


// Jump straight to a card using the dots
function goToCard(cardIndex) {
    showCard(cardIndex);
}


// =================================
// TIME DISPLAY
// =================================
function updateTime() {
    const now = new Date();
    const options = { weekday: 'long', hour: '2-digit', minute: '2-digit', second: '2-digit' };
    document.getElementById('time').textContent = now.toLocaleDateString('en-US', options);
}
setInterval(updateTime, 1000);
updateTime();


// =================================
// GREETING BASED ON TIME
// =================================
function setGreeting() {
    const hour = new Date().getHours();
    const greetingEl = document.getElementById('greeting');
    if (hour < 12) greetingEl.textContent = '🌅 Good morning!';
    else if (hour < 18) greetingEl.textContent = '☀️ Good afternoon!';
    else greetingEl.textContent = '🌙 Good evening!';
}
setGreeting();


// =================================
// NIGHT / LIGHT MODE TOGGLE
// =================================
let isDark = false;

function toggleMode() {
    isDark = !isDark;
    document.body.classList.toggle('dark-mode');
    document.getElementById('modeToggle').innerHTML = isDark ? '☀️ Light Mode' : '🌙 Night Mode';
}


// =================================
// SCROLL TO TOP
// =================================
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}


// =================================
// INITIALIZE ON PAGE LOAD
// =================================
function initializeWebsite() {

    const pageId = location.hash.substring(1);

    const selectedPage = document.getElementById(pageId);

    if (selectedPage && selectedPage.classList.contains("page-section")) {

        showPageWithoutHistory(pageId);

    } else {

        showPageWithoutHistory("home");

    }
}

if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", initializeWebsite);

} else {

    initializeWebsite();

}

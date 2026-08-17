// ==============================
// Welcome Message
// ==============================

console.log("Welcome to My Link in Bio Website!");

// ==============================
// Button Click Animation
// ==============================

const buttons = document.querySelectorAll(".btn");

buttons.forEach((button) => {

    button.addEventListener("click", function () {

        this.style.transform = "scale(0.95)";

        setTimeout(() => {
            this.style.transform = "";
        }, 150);

    });

});

// ==============================
// Greeting Based on Time
// ==============================

const hour = new Date().getHours();

let greeting = "Welcome!";

if (hour < 12) {
    greeting = "🌞 Good Morning!";
}
else if (hour < 18) {
    greeting = "☀️ Good Afternoon!";
}
else {
    greeting = "🌙 Good Evening!";
}

console.log(greeting);

// ==============================
// Profile Image Animation
// ==============================

const profile = document.querySelector(".profile");

if (profile) {

    profile.addEventListener("mouseenter", () => {

        profile.style.transform = "scale(1.08) rotate(5deg)";

    });

    profile.addEventListener("mouseleave", () => {

        profile.style.transform = "";

    });

}

// ==============================
// Footer Year
// ==============================

const footer = document.querySelector("footer p");

if (footer) {

    const year = new Date().getFullYear();

    footer.innerHTML = `© ${year} Abhishek Kumar Mishra • Made with ❤️ using HTML, CSS & JavaScript`;

}

// ==============================
// Fade-in Animation
// ==============================

window.addEventListener("load", () => {

    const card = document.querySelector(".card");

    if (card) {
        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";

        setTimeout(() => {

            card.style.transition = "all 1s ease";

            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

        }, 100);

    }

});

// ==============================
// Ripple Effect on Buttons
// ==============================

buttons.forEach((button) => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        const rect = this.getBoundingClientRect();

        const size = Math.max(rect.width, rect.height);

        ripple.style.width = ripple.style.height = size + "px";

        ripple.style.left = e.clientX - rect.left - size / 2 + "px";

        ripple.style.top = e.clientY - rect.top - size / 2 + "px";

        ripple.classList.add("ripple");

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});

// Welcome message in browser console
console.log("Welcome to Jeet's Portfolio!");

// Highlight active navigation link
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });
});

// Smooth animation when page loads
window.addEventListener("load", () => {
    document.body.style.opacity = "1";
});

// Navbar shadow on scroll
window.addEventListener("scroll", () => {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.boxShadow = "0 4px 12px rgba(0,0,0,0.3)";
    } else {
        header.style.boxShadow = "none";
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll("a[href^='#']").forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){
            target.scrollIntoView({
                behavior:"smooth"
            });
        }
    });
});

// Welcome message
setTimeout(() => {
    console.log("Welcome to Foodie's Restaurant!");
},1000);
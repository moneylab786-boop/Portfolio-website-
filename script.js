// Skill Animation
window.addEventListener("load", function() {
    document.querySelector(".html").style.width = "90%";
    document.querySelector(".css").style.width = "85%";
    document.querySelector(".js").style.width = "75%";
    document.querySelector(".react").style.width = "60%";
});

// Contact Form
document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
});
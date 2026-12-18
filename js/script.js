
const menuToggle = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#navigation");
const navLinks = document.querySelectorAll(".nav-list a");
const menuIcon = menuToggle.querySelector("i");

menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuIcon.classList.toggle("fa-bars", !isOpen);
    menuIcon.classList.toggle("fa-xmark", isOpen);
});

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");
    });
});
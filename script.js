
function toggleMenu() {
    const menu = document.getElementById("menuLinks");

    menu.classList.toggle("show");
}

function closeMenu() {
    const menu = document.getElementById("menuLinks");

    menu.classList.remove("show");
}
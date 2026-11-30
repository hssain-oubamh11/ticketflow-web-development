const sidebar = document.getElementById("sidebar");

const openBtn = document.getElementById("open-sidebar");

const mainContent = document.querySelector(".main-content");

function openSidebar() {

    // Ouvrir le menu
    sidebar.classList.add("open");

    // Décaler le contenu principal
    mainContent.classList.add("open");

    // Indiquer que le menu est ouvert
    openBtn.setAttribute("aria-expanded", "true");

}

function closeSidebar() {

    // Fermer le menu
    sidebar.classList.remove("open");

    // Remettre le contenu à sa position initiale
    mainContent.classList.remove("open");

    // Indiquer que le menu est fermé
    openBtn.setAttribute("aria-expanded", "false");

}
openBtn.addEventListener("click",openSidebar);
mainContent.addEventListener("click", function () {
    if (sidebar.classList.contains("open")) {
        closeSidebar();
    }
});

//permet de fermer le sidebar en utilisant la touche esc
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" && sidebar.classList.contains("open")) {
        closeSidebar();
    }

});
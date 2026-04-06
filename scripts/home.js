function loadComponent(id, file, callback) {
    fetch(file)
        .then(response => response.text())
        .then(data => {
            document.getElementById(id).innerHTML = data
            if (callback) callback()
        })
}

loadComponent("footer", "component/footer.html")


const iconMenu = document.getElementById("icon-menu")
const listItems = document.getElementById("nav-list")

iconMenu.addEventListener("click", () => {
    listItems.classList.toggle("nav-list")

    listItems.classList.toggle("nav-hide")
    if (iconMenu.classList.contains("fa-bars")) {
        iconMenu.classList.remove("fa-bars")
        iconMenu.classList.add("fa-xmark")
    } else {
        iconMenu.classList.add("fa-bars")
        iconMenu.classList.remove("fa-xmark")
    }
})


// carousel

const carCont = document.getElementById("carousel-container")
const card = document.getElementById("carousel-card")
const leftBtn = document.getElementById("left-btn")
const rightBtn = document.getElementById("right-btn")

function scrollLeft() {
    if (carCont.scrollLeft === 0) {
        carCont.scrollBy({
            left: carCont.scrollWidth,
            behavior: "smooth"
        })
    } else {
        carCont.scrollBy({
            left: -300,
            behavior: "smooth"
        })
    }
}

function scrollRight() {
    if (carCont.scrollLeft + carCont.clientWidth >= carCont.scrollWidth) {
        carCont.scrollBy({
            left: -carCont.scrollWidth,
            behavior: "smooth"
        })
    } else {
        carCont.scrollBy({
            left: 300,
            behavior: "smooth"
        })
    }
}

leftBtn.addEventListener("click", () => {
    scrollLeft()
})

rightBtn.addEventListener("click", () => {
    scrollRight()
})

setInterval(() => {
    scrollRight()
}, 3000);
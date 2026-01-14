const themeSwitch = document.getElementById("theme-switch")


let darkmode = localStorage.getItem("darkmode")

const enableDarkMode = () => {
    document.body.classList.add("darkmode")
    localStorage.setItem("darkmode", "active")
    darkmode = "active"
}

const disableDarkMode = () => {
    document.body.classList.remove("darkmode")
    localStorage.setItem("darkmode", null)
    darkmode = null
}


if (darkmode === "active") {
    enableDarkMode()
}


themeSwitch.addEventListener("click", () => {
    darkmode !== "active" ? enableDarkMode() : disableDarkMode()
})

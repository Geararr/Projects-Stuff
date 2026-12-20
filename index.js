var buttons = document.querySelectorAll(".project-card, .project-secondary-button")

var button_links = {
    "open-player": "https://openplayer.geararr.net",
    "linux-file-sorter": "https://github.com/Geararr/LinuxFileSorter"
}

buttons.forEach((button) => {
    button.addEventListener("click", (event) => {
        event.stopPropagation();

        window.open(button_links[button.id], "_blank", "noopener,noreferrer");
    });
});
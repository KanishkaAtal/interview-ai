function startInterview() {
    document.getElementById("features").scrollIntoView({
        behavior: "smooth"
    });
}

const startButton = document.getElementById("startBtn");

startButton.addEventListener("click", startInterview);


const topButton = document.getElementById("topBtn");

topButton.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
$(function () {
    $("#book").turn({
        display: "double",
        acceleration: true,
        elevation: 50,
        width: 1100,
        height: 700
    });

    resizeBook();
});

function resizeBook() {
    const width = Math.min(1100, window.innerWidth * 0.95);
    const height = width / 3;

    $("#book").turn("size", width, height);
}

window.addEventListener("resize", resizeBook);
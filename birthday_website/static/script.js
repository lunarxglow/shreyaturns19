// ------------------ FLOATING STARS ------------------

function createStar() {
    const star = document.createElement("div");
    star.classList.add("star");
    star.style.left = Math.random() * window.innerWidth + "px";
    star.style.top = window.innerHeight + "px";
    star.style.animationDuration = (Math.random() * 4 + 3) + "s";
    document.getElementById("star-field").appendChild(star);

    setTimeout(() => star.remove(), 7000);
}

setInterval(createStar, 200);

// ------------------ CURSOR GLOW TRAIL ------------------

document.addEventListener("mousemove", (e) => {
    const glow = document.createElement("div");
    glow.classList.add("cursor-glow");
    glow.style.left = `${e.pageX}px`;
    glow.style.top = `${e.pageY}px`;
    document.body.appendChild(glow);
    setTimeout(() => glow.remove(), 600);
});

// ------------------ CLICK SPARKLES ------------------

document.addEventListener("click", (e) => {
    const spark = document.createElement("div");
    spark.classList.add("spark");
    spark.style.left = `${e.pageX}px`;
    spark.style.top = `${e.pageY}px`;
    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 600);
});

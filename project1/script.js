const container = document.getElementById("container");

document.addEventListener("keydown", function(event){

    const key = event.key;

    const span = document.createElement("span");

    span.classList.add("key");

    span.innerText = key;

    // Random Position
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 100);

    span.style.left = x + "px";
    span.style.top = y + "px";

    // Random Color
    const colors = [
        "#ff4757",
        "#1e90ff",
        "#2ed573",
        "#ffa502",
        "#ff6b81",
        "#70a1ff",
        "#eccc68",
        "#7bed9f",
        "#ffffff",
        "#ff00ff"
    ];

    const randomColor = colors[Math.floor(Math.random()*colors.length)];

    span.style.color = randomColor;

    container.appendChild(span);

    setTimeout(function(){
        span.remove();
    },1500);

});
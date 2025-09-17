const btn = document.querySelector(".btn");
// const box = document.querySelector(".box");
const outer = document.querySelector(".outer");
const colorCode = document.querySelector(".colorCode");


btn.addEventListener("click", () => {

    const red = Math.floor(Math.random()*255) + 1;
    const green = Math.floor(Math.random()*255) + 1;
    const blue = Math.floor(Math.random()*255) + 1;

    colorCode.innerText = `rgb(${red}, ${green}, ${blue})`;

    outer.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`
});
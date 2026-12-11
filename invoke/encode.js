function changecolor() {
    const titleh1 = document.querySelector("h1");
    const colorval = document.querySelector("#colorvalue");

    titleh1.style.color = colorval.value;
    document.body.style.backgroundColor = colorval.value;
}

function changetitle() {
    const ntitle = document.querySelector("#inputTitle");
    const titleh1 = document.querySelector("h1");
    const inputvalue = ntitle.value;

    if (inputvalue === "hello") {
        alert("Correct Value");
    } else {
        alert("incorrect value");
    }

    titleh1.textContent = inputvalue;
}

function addname() {
    const divnames = document.querySelector("h3#names");
    divnames.style.textDecoration = "underline";
}

function diolata() {
    const title = document.querySelector("h1");
    title.innerHTML = "Si diolata jud ani";
}

function crawler() {
    const child = document.body.children[1].children[0];
    console.log(child);
}

function Selector() {
    const selected = document.querySelectorAll("h3#names");
    selected[1].style.color = "blue";
}

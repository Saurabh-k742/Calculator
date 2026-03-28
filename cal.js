let allBtns = document.querySelectorAll("button");
let input = document.querySelector(".input");

for(let btn of allBtns) {
    btn.addEventListener("click", function() {
        if(this.innerText === "AC") {
            input.value = "";
        } else if(this.classList.contains("del-btn")) {
            input.value = input.value.slice(0,-1);
        } else if(this.innerText === "=") {
            input.value = eval(input.value);
        } else {
            input.value += this.innerText;
        }
    })
}
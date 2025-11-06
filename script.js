const minInput = document.getElementById("minInput");
const maxInput = document.getElementById("maxInput");
const generateBtn = document.getElementById("generateBtn");
const generatedNum = document.getElementById("generatedNum");
const resetBtn = document.getElementById("resetBtn");
let num = 0;

generateBtn.addEventListener("click", function () {
    let min = minInput.value;
    let max = maxInput.value;
    min = Number(min);
    max = Number(max);
    console.log(typeof (min, max), min, max)
    if (min === 0 && max === 0) {
        generatedNum.setAttribute("style", "color: red")
        generatedNum.textContent = "ERROR, Min and Max values can't be empty"

    } else if (min > max) {
        generatedNum.setAttribute("style", "color: red")
        generatedNum.textContent = "ERROR, Min value has to be smaller than max value"
    }else {


        num = Math.floor(Math.random() * (max - min + 1) + min)
        generatedNum.setAttribute("style", "color: black")
        generatedNum.textContent = num
    }
})

resetBtn.addEventListener("click", function () {
    minInput.value = null;
    maxInput.value = null;
    generatedNum.textContent = null;
})
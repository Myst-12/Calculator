let ac_yes = false;

let resultelement = document.getElementById("result");
let resultdisplay = "";

document.getElementById("reset").onclick = function() {
    ac_yes = true;
    resultdisplay = "";
    resultelement.textContent = "0";
}

document.getElementById("one").onclick = function() {
    resultdisplay += "1";
    resultelement.textContent = resultdisplay;
}
document.getElementById("two").onclick = function() {
    resultdisplay += "2";
    resultelement.textContent = resultdisplay;
}
document.getElementById("three").onclick = function() {
    resultdisplay += "3";
    resultelement.textContent = resultdisplay;
}
document.getElementById("four").onclick = function() {
    resultdisplay += "4";
    resultelement.textContent = resultdisplay;
}
document.getElementById("five").onclick = function() {
    resultdisplay += "5";
    resultelement.textContent = resultdisplay;
}
document.getElementById("six").onclick = function() {
    resultdisplay += "6";
    resultelement.textContent = resultdisplay;
}
document.getElementById("seven").onclick = function() {
    resultdisplay += "7";
    resultelement.textContent = resultdisplay;
}
document.getElementById("eight").onclick = function() {
    resultdisplay += "8";
    resultelement.textContent = resultdisplay;
}
document.getElementById("nine").onclick = function() {
    resultdisplay += "9";
    resultelement.textContent = resultdisplay;
}
document.getElementById("zero").onclick = function() {
    resultdisplay += "0";
    resultelement.textContent = resultdisplay;
}

document.getElementById("plus").onclick = function() {
    resultdisplay += "+";
    resultelement.textContent = resultdisplay;
}
document.getElementById("minus").onclick = function() {
    resultdisplay += "-";
    resultelement.textContent = resultdisplay;
}
document.getElementById("multiply").onclick = function() {
    resultdisplay += "*";
    resultelement.textContent = resultdisplay;
}
document.getElementById("divide").onclick = function() {
    resultdisplay += "/";
    resultelement.textContent = resultdisplay;
}

document.getElementById("equal").onclick = function() {
    let result = eval(resultdisplay);
    resultelement.textContent = result;
    resultdisplay = String(result);
}

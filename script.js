// 1. Alert
function showAlert() {
    alert("Link clicked!");
}

// 2. Image Click Alert
function showMsg() {
    alert("Thanks for purchasing a phone from us");
}

// 3. Delete Row
function deleteRow(btn) {
    btn.parentNode.parentNode.remove();
}

// 4. Image Hover (change image)
function changeImg() {
    document.getElementById("myImg").src = "img2.jpg";
}

function resetImg() {
    document.getElementById("myImg").src = "img1.jpg";
}

// 5. Counter
let counter = 0;

function increase() {
    counter++;
    document.getElementById("count").innerText = counter;
}

function decrease() {
    counter--;
    document.getElementById("count").innerText = counter;
}

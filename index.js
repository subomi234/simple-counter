const decBtn = document.getElementById("decBtn");
const resBtn = document.getElementById("resBtn");
const incrBtn = document.getElementById("incrBtn");
const countLabel = document.getElementById("countLabel");

let count = 0;

incrBtn.onclick = function() {
    count++;
    countLabel.textContent = count;
}

decBtn.onclick = function(){
    count--;
    countLabel.textContent = count;
}

resBtn.onclick = function(){
    count = 0;
    countLabel.textContent = count;
}

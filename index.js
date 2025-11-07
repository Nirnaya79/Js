const decreasebtn = document.getElementById("Decrease");
const increasebtn = document.getElementById("Increase");
const resetbtn = document.getElementById("reset");
const countbtn = document.getElementById("count")

let count=0;
increasebtn.onclick= function(){
    count++;
    countbtn.textContent = count;
}
decreasebtn.onclick= function(){
    count--;
    countbtn.textContent= count;
}
resetbtn.onclick= function(){
    count=0;
    countbtn.textContent= count;
}
let count = 0;
const counttext = document.getElementById('counttext');
// document.getElementById('resetbtn').onclick = function(){
//         counttext = 0;
//         counttext.textContent = count;

// }
// document.getElementById("increasebtn").onclick = function(){
//     counttext++;
//     counttext.textContent = count;
// }
// const decreasebtn = document.getElementById('decreasebtn');



function reset(){
    count = 0;
    counttext.textContent = count;
}
function decrease(){
    count--;
    counttext.textContent = count;
}
function increase(){
    count++;
    counttext.textContent = count;
}
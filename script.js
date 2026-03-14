const text = [
"Bachelor of Computer Application",
"Web Developer",
"MERN Stack Developer"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

if(count === text.length){
count = 0;
}

currentText = text[count];
letter = currentText.slice(0, ++index);

document.getElementById("typing").textContent = letter;

if(letter.length === currentText.length){
count++;
index = 0;
}

setTimeout(type,150);

})();

function sendData(){

alert("Data Sent Successfully!");

}
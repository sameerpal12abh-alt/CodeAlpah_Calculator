const display = document.getElementById("display");
const preview = document.getElementById("preview");
const historyList = document.getElementById("historyList");
const themeSelector = document.getElementById("themeSelector");

/* LOAD DATA */

loadHistory();
loadTheme();

/* INPUT */

function appendValue(value){
display.value += value;
updatePreview();
}

function clearDisplay(){
display.value = "";
preview.textContent = "";
}

function deleteLast(){
display.value = display.value.slice(0,-1);
updatePreview();
}

/* PREVIEW */

function updatePreview(){

try{

let expression =
display.value.replace(/(\d+)%/g,"($1/100)");

if(expression.trim()!==""){
preview.textContent =
"= " + eval(expression);
}
else{
preview.textContent = "";
}

}
catch{
preview.textContent = "";
}

}

/* CALCULATE */

function calculate(){

try{

const original = display.value;

let expression =
original.replace(/(\d+)%/g,"($1/100)");

const result = eval(expression);

display.value = result;
preview.textContent = "";

const now = new Date();

saveHistory(
`${original} = ${result}
(${now.toLocaleString()})`
);

}
catch{
display.value = "Error";
}

}

/* HISTORY */

function saveHistory(item){

const li = document.createElement("li");
li.textContent = item;

historyList.prepend(li);

let history =
JSON.parse(localStorage.getItem("history"))
|| [];

history.unshift(item);

if(history.length > 20){
history.pop();
}

localStorage.setItem(
"history",
JSON.stringify(history)
);

}

function loadHistory(){

let history =
JSON.parse(localStorage.getItem("history"))
|| [];

history.forEach(item=>{

const li =
document.createElement("li");

li.textContent = item;

historyList.appendChild(li);

});

}

function clearHistory(){

const confirmDelete = confirm(
"This action cannot be undone.\n\nDo you want to clear the calculation history?"
);

if(confirmDelete){

localStorage.removeItem("history");
historyList.innerHTML = "";

}

}

/* THEMES */

function loadTheme(){

const savedTheme =
localStorage.getItem("theme")
|| "midnight";

document.body.className = savedTheme;

themeSelector.value = savedTheme;

}

themeSelector.addEventListener("change",()=>{

const selected =
themeSelector.value;

document.body.className = selected;

localStorage.setItem(
"theme",
selected
);

});

/* KEYBOARD SUPPORT */

document.addEventListener(
"keydown",
(e)=>{

if(/[0-9+\-*/.%]/.test(e.key)){
display.value += e.key;
updatePreview();
}

if(e.key==="Enter"){
calculate();
}

if(e.key==="Backspace"){
deleteLast();
}

if(e.key==="Escape"){
clearDisplay();
}

}
);

/* ABOUT */

function showAbout(){

alert(
`Advanced Calculator
Version 1.0

Developed by: Sameer Pal

Features:
• Arithmetic Operations
• Percentage Support
• Real-Time Preview
• Keyboard Support
• Calculation History
• Multi-Theme Support (8 Themes)
• Local Storage Integration
• Responsive Design`
);

}
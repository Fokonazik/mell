function changeTitle(){

let title=document.getElementById("title");

title.innerHTML="Добро пожаловать в мир контента 🚀";

title.style.color="red";

}



function scale(element){

element.style.transform="scale(1.1)";

}



function normal(element){

element.style.transform="scale(1)";

}



// клавиатура

document.addEventListener(
"keydown",
function(event){

if(event.code=="Space"){

document.body.style.background="#300";

}

});




// рулетка


function spin(){

let wheel=document.getElementById("wheel");

let random=Math.floor(
Math.random()*3600
);


wheel.style.transform=
"rotate("+random+"deg)";


setTimeout(function(){

let results=[

"Сегодня удачный день ⭐",

"Тебе выпал мемный бонус 😂",

"Секретный титул получен 👑"

];


let text=
results[
Math.floor(Math.random()*results.length)
];


document.getElementById("result").innerHTML=text;


},3000);


}
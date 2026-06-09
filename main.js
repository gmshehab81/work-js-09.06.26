// document.getElementById("web-7").innerText = "our first Dom";
// document.getElementById("my Test").innerHTML= `our second dom`;
// document.getElementsByTagName("h3")[0].innerHTML = `our third DOM`;
// document.getElementsByClassName("dd")[0].innerHTML = `ki baper`;
// document.querySelector("#id1").innerHTML= `my style`;
// document.querySelector(".c2").innerHTML = `my class`;

// const divs = document.querySelectorAll(".c4");
// for (let i=0; i<divs.length; i++){divs[i].innerHTML = `my try`}
// element
// let div = document.createElement(`div`);
// div.innerHTML= `<h1> Ja issa Tai likbo</h1>`;
// document.body.appendChild(div);

// DOM event leasener

// let count = 100;
// const countText = document.getElementById("count");
// const increaseBtn = document.getElementById("Increase");
// const decreaseBtn = document.getElementById("Decrease");
// const resetBtn = document.getElementById("Reset");
// increaseBtn.addEventListener(`click`, function(){
//     count=count+5;
//     countText.innerHTML = count;
// })
// decreaseBtn.addEventListener(`click`, function(){
//     count=count-2;
//     countText.innerHTML = count;
// })
// resetBtn.addEventListener(`click`, function(){
//     count=0;
//     countText.innerHTML = count;
// })

// let design= document.getElementById("ja-kusi");
// design.style.width="300px";
// design.style.height="300px";
// design.style.backgroundColor="red";
// design.style.color="white";
// design.style.fontSize="25px";

// const image = document.getElementById("myImage");
// const button = document.getElementById("toggleBtn");
// button.addEventListener("click", function(){
//     if(image.src.includes("Asset/tiger.jpg")){
//         image.src= "Asset/cat.jpg";
//     }else{
//         image.src= "Asset/tiger.jpg";
//     }
// });


const image = document.getElementById("myImg");
const button = document.getElementById("toggleBtns");
button.addEventListener("click", function(){
    if(image.src.includes("/Asset/light.jpg")){
        image.src= "/Asset/lighto.jpg";
    }else{
        image.src= "/Asset/light.jpg";
    }
});



window.alert("Are you Sure !!!");
window.confirm("are you confarm");
window.prompt("enter your name");

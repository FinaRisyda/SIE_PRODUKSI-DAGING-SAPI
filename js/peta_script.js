// document.addEventListener("DOMContentLoaded", function(){

//     const svg = document.querySelector("svg");

//     if(!svg){
//         console.error("SVG tidak ditemukan!");
//         return;
//     }

//     svg.querySelectorAll("path").forEach(el => {
//         el.style.cursor = "pointer";

//         el.addEventListener("click", function(){
//             let name = el.getAttribute("data-name") || el.id;

//             // panggil modal di index.html
//             window.parent.openModal(name);
//         });
//     });

// });

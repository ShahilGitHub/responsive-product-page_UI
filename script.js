/* ======================
   IMAGE CHANGE
====================== */

const mainImage = document.getElementById("mainImage");

function changeImg(img){
  mainImage.src = img.src;
  zoomResult.style.backgroundImage = `url(${img.src})`;
}


/* ======================
   PRODUCT ZOOM PREVIEW
====================== */

const img = document.getElementById("mainImage");
const zoomResult = document.getElementById("zoomResult");

const zoomLevel = 2;

img.addEventListener("mouseenter", function(){
  zoomResult.style.display = "block";
  zoomResult.style.backgroundImage = `url(${img.src})`;
});

img.addEventListener("mouseleave", function(){
  zoomResult.style.display = "none";
});

img.addEventListener("mousemove", function(e){

  const rect = img.getBoundingClientRect();

  let x = e.clientX - rect.left;
  let y = e.clientY - rect.top;

  x = x / img.width * zoomResult.offsetWidth;
  y = y / img.height * zoomResult.offsetHeight;

  zoomResult.style.backgroundPosition =
  `-${x * zoomLevel}px -${y * zoomLevel}px`;

});


/* =========================
   DATASHEET POPUP FUNCTION
========================= */

const downloadBtn = document.querySelector(".download-btn");
const popup = document.getElementById("datasheetPopup");
const closePopup = document.getElementById("closePopup");

downloadBtn.addEventListener("click", function(){
  popup.style.display = "flex";
});

closePopup.addEventListener("click", function(){
  popup.style.display = "none";
});

window.addEventListener("click", function(e){
  if(e.target === popup){
    popup.style.display = "none";
  }
});


/* =========================
   REQUEST QUOTE POPUP
========================= */

const quoteBtn = document.querySelector(".quote-btn button");
const quotePopup = document.getElementById("quotePopup");
const closeQuotePopup = document.getElementById("closeQuotePopup");

quoteBtn.addEventListener("click", function(){
  quotePopup.style.display = "flex";
});

closeQuotePopup.addEventListener("click", function(){
  quotePopup.style.display = "none";
});

window.addEventListener("click", function(e){
  if(e.target === quotePopup){
    quotePopup.style.display = "none";
  }
});


/* =========================
   FAQ ACCORDION FUNCTION
========================= */

const faqButtons = document.querySelectorAll(".faq-question");

faqButtons.forEach(button => {
  button.addEventListener("click", () => {

    const answer = button.nextElementSibling;

    if(answer.style.display === "block"){
      answer.style.display = "none";
    } else {
      answer.style.display = "block";
    }

  });
});

window.addEventListener("scroll", function(){

const header = document.getElementById("stickyHeader");

if(window.scrollY > 400){
header.style.display = "block";
}else{
header.style.display = "none";
}

});
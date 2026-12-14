"use strict";
(function(){
  var area=document.querySelector(".click-area");
  var frames=Array.prototype.slice.call(document.querySelectorAll(".scene"));
  if(!area||frames.length!==4){return;}
  area.addEventListener("click",function(event){
    if(event.button!==0){return;}
    if(typeof window.callClick==="function"){window.callClick();}
  },false);
  function begin(){document.documentElement.classList.add("fonts-ready");}
  var ready=[];
  if(document.fonts){ready.push(document.fonts.load('700 45px "Arsenal"'));ready.push(document.fonts.load('300 17px "Roboto Condensed Light"'));}
  Array.prototype.forEach.call(document.images,function(img){if(img.decode){ready.push(img.decode());}});
  Promise.all(ready).then(begin,begin);
})();
"use strict";
(function(){
  var area=document.querySelector(".click-area");
  if(!area){return;}
  area.addEventListener("click",function(event){
    if(event.button!==undefined&&event.button!==0){return;}
    if(typeof window.callClick==="function"){window.callClick();}
  },false);
  function begin(){document.documentElement.classList.add("fonts-ready");}
  var ready=[];
  if(document.fonts){
    ready.push(document.fonts.load('700 16px "Arsenal"'));
    ready.push(document.fonts.load('300 11px "Roboto Condensed Light"'));
  }
  Array.prototype.forEach.call(document.images,function(img){
    if(img.decode){ready.push(img.decode().catch(function(){}));}
  });
  Promise.all(ready).then(begin,begin);
})();

(function(){
  var eb=document.getElementById("enterAppBtn");
  if(eb)eb.onclick=function(){if(window.speechSynthesis)window.speechSynthesis.cancel();document.getElementById("welcomeGate").style.display="none";};
  var sb=document.getElementById("spkBtn");
  if(sb)sb.onclick=function(){if(!window.speechSynthesis)return;window.speechSynthesis.cancel();var u=new SpeechSynthesisUtterance("Welcome to Alalami Global Exchange VIP");u.lang="en-US";window.speechSynthesis.speak(u);};
  var st=document.getElementById("stopSpkBtn");
  if(st)st.onclick=function(){if(window.speechSynthesis)window.speechSynthesis.cancel();};
  document.querySelectorAll("#roleNav button").forEach(function(b){b.onclick=function(){var n=Number(b.getAttribute("data-p"));document.querySelectorAll(".page-sec").forEach(function(s,i){s.classList.toggle("active",i===n);});};});
})();

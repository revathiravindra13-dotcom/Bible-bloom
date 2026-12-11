const verses = [
  {text:"“The Lord is my shepherd; I shall not want.”",ref:"Psalm 23:1"},
  {text:"“Be still, and know that I am God.”",ref:"Psalm 46:10"},
  {text:"“I can do all things through Christ which strengtheneth me.”",ref:"Philippians 4:13"},
  {text:"“Trust in the Lord with all thine heart.”",ref:"Proverbs 3:5"}
];
let verseIndex = 0;
const verseText = document.getElementById("verseText");
const verseRef = document.getElementById("verseRef");
document.getElementById("todayDate").textContent = new Intl.DateTimeFormat(undefined,{weekday:"long",year:"numeric",month:"long",day:"numeric"}).format(new Date());
document.getElementById("newVerse").addEventListener("click",()=>{verseIndex=(verseIndex+1)%verses.length;verseText.textContent=verses[verseIndex].text;verseRef.textContent=verses[verseIndex].ref;});
function nextSunday(){const d=new Date();d.setHours(0,0,0,0);let days=(7-d.getDay())%7;if(days===0 && new Date().getHours()>=7) days=7;d.setDate(d.getDate()+days);return d;}
function updateCountdown(){const now=new Date(), target=nextSunday(), days=Math.ceil((target-now)/(86400000));document.getElementById("countdown").textContent=days===0?"Quiz day!":`${days} day${days===1?"":"s"} left`;document.getElementById("countdownTitle").textContent=days===0?"The weekly quiz is here!":"The next Bible Quiz";}
updateCountdown();
document.getElementById("quizButton").addEventListener("click",()=>{document.getElementById("quizPanel").classList.remove("hidden");document.getElementById("quizPanel").scrollIntoView({behavior:"smooth"});});
document.querySelectorAll("[data-answer]").forEach(btn=>btn.addEventListener("click",()=>{document.getElementById("quizFeedback").textContent=btn.dataset.answer==="Noah"?"That’s right! Noah built the ark.":"Not quite. The correct answer is Noah (Genesis 6–7).";}));
document.getElementById("enableNotifications").addEventListener("click",async()=>{
 const status=document.getElementById("notificationStatus");
 if(!("Notification" in window)){status.textContent="This browser does not support notifications.";return;}
 const result=await Notification.requestPermission();
 status.textContent=result==="granted"?"Permission granted on this device. Scheduled push reminders still need the production notification service.": "Notification permission was not granted.";
 if(result==="granted") new Notification("Bible Bloom",{body:"Your daily time in the Word starts here. 🌱"});
});
document.getElementById("language").addEventListener("change",e=>{document.documentElement.lang=e.target.value;});
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));}

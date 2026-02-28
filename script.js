let level="easy";
let score=0;
let total=0;
let time=60;
let timer;
let currentAnswer=0;

const questions={
easy:[
{q:"5+3",a:8},{q:"10-4",a:6},{q:"6×2",a:12},{q:"9+1",a:10},
{q:"8-3",a:5},{q:"7+6",a:13},{q:"4×3",a:12},{q:"20-5",a:15},
{q:"15+5",a:20},{q:"18÷2",a:9}
],
medium:[
{q:"15×3",a:45},{q:"144÷12",a:12},{q:"25+37",a:62},{q:"50-18",a:32},
{q:"12×12",a:144},{q:"81÷9",a:9},{q:"33+44",a:77},{q:"100-45",a:55},
{q:"9×8",a:72},{q:"64÷8",a:8}
],
hard:[
{q:"(12×5)-8",a:52},{q:"144÷(6×2)",a:12},{q:"(25×4)+30",a:130},
{q:"(18+12)×2",a:60},{q:"200-75",a:125},{q:"(9×9)+10",a:91},
{q:"300÷3",a:100},{q:"(50÷5)+7",a:17},{q:"(14×3)-6",a:36},{q:"(80÷4)+9",a:29}
]
};

function setLevel(l){level=l; alert("Деңгээл тандалды: "+l);}

function startGame(){
score=0; total=0; time=60;
document.getElementById("percent").innerText="0%";
document.getElementById("result").innerText="";
document.getElementById("answer").value="";
nextQuestion();
startTimer();
}

function nextQuestion(){
let list=questions[level];
let random=list[Math.floor(Math.random()*list.length)];
document.getElementById("question").innerText=random.q;
currentAnswer=random.a;
}

function checkAnswer(){
let user=Number(document.getElementById("answer").value);
if(user===currentAnswer){
score++;
document.getElementById("result").innerText="✔";
}else{
document.getElementById("result").innerText="✖";
}
total++;
let percent=Math.round((score/total)*100);
document.getElementById("percent").innerText=percent+"%";
document.getElementById("answer").value="";
nextQuestion();
}

function startTimer(){
clearInterval(timer);
timer=setInterval(()=>{
time--;
document.getElementById("timer").innerText=time;
if(time<=0){
clearInterval(timer);
finishGame();
}
},1000);
}

function finishGame(){
saveScore(score);
showLeaders();
alert("Оюн бүттү! Упай: "+score);
}

function saveScore(s){
let leaders=JSON.parse(localStorage.getItem("leaders"))||[];
leaders.push(s);
leaders.sort((a,b)=>b-a);
leaders=leaders.slice(0,5);
localStorage.setItem("leaders",JSON.stringify(leaders));
}

function showLeaders(){
let leaders=JSON.parse(localStorage.getItem("leaders"))||[];
let list="";
leaders.forEach((l,i)=>{
list+="<li>"+(i+1)+". "+l+" упай</li>";
});
document.getElementById("leaders").innerHTML=list;
}

showLeaders();

function setLang(lang){
if(lang==="ru"){
document.getElementById("title").innerText="Интерактивная логическая платформа";
document.getElementById("desc").innerText="Сайт для развития логического и аналитического мышления студентов.";
}
if(lang==="en"){
document.getElementById("title").innerText="Interactive Logic Platform";
document.getElementById("desc").innerText="This site helps students develop logical and analytical thinking.";
}
if(lang==="ky"){
document.getElementById("title").innerText="Студенттер үчүн логикалык платформа";
document.getElementById("desc").innerText="Бул сайт студенттердин логикалык жана аналитикалык ой жүгүртүүсүн өнүктүрүү үчүн түзүлгөн.";
}
}
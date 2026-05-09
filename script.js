function go(id){
  document.querySelectorAll(".scene").forEach(s=>s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

/* LOCK */
function check(){
  let pass=document.getElementById("pass").value;

  if(pass==="3105"){
    document.getElementById("bgMusic").play();
    go("chat");
    setTimeout(startChat,300);
  } else {
    let lock=document.getElementById("lock");
    lock.classList.add("shake");
    setTimeout(()=>lock.classList.remove("shake"),300);
  }
}

/* CHAT */
const messages=[
  {text:"Left side=Yours",side:"left"},
  {text:"Hey....",side:"left"},
  {text:"Happy Birthday🎂",side:"right"},
  {text:"Remember how we started?",side:"right"},
  {text:"Let me tell you😁",side:"right"},
  {text:"Starting of our story❤️",side:"left"},
  {text:"Paper kasa hota?(Was having my physics paper)",side:"left"},
  {text:"Kharab gela😭",side:"right"},
  {text:"Kn practice test ach hoti radu nkos",side:"left"},
  {text:"Mi radat nhi aahe",side:"right"},
  {text:"Tujhya sobat bolun bara vattay",side:"right"},
  {text:"Kaa bhauji nhi ka",side:"left"},
  {text:"Nhi single ach bari aahe",side:"right"},
  {text:"Then we shared our past with each other",side:"left"},
  {text:"Bghu try kru aapan relationship",side:"left"},
  {text:"Aapan?",side:"right"},
  {text:"Try karaychay ki kharach aahe",side:"right"},
  {text:"Kharach bcoz i have crush on you❤️",side:"left"},
  {text:"Masti kiva prank kartoys ki kharach",side:"right"},
  {text:"Kharach 11th pasun hota pn kadhi bolo nhi friendship tutel mhanun",side:"left"},
  {text:"Mala thoda time deshil",side:"right"},
  {text:"Ok kay problem nhi pn answer happy aan sad nko",side:"left"},
  {text:"After some time",side:"left"},
  {text:"Aapan private relationship madhe rahuya ka",side:"right"},
  {text:"Ho tech mi pn sangnar hoto clg la jaycha pn friends vani",side:"left"},
  {text:"I love you siddhu❤️❤️",side:"left"},
  {text:"Love you more❤️",side:"right"},
  {text:"And that's how we have started our story💕💕",side:"left"}
];

function startChat(){
  let box=document.getElementById("chatBox");
  box.innerHTML="";
  let i=0;

  function next(){
    if(i>=messages.length){
      let btn=document.createElement("button");
      btn.innerText="Continue❤️";
      btn.onclick=()=>go("memory");
      box.appendChild(btn);
      return;
    }

    let typing=document.createElement("div");
    typing.className="typing";
    typing.innerHTML="<span></span><span></span><span></span>";
    box.appendChild(typing);

    setTimeout(()=>{
      typing.remove();

      let msg=document.createElement("div");
      msg.className="msg "+messages[i].side;
      msg.innerText=messages[i].text;

      box.appendChild(msg);
      box.scrollTop=box.scrollHeight;

      i++;
      setTimeout(next,800);
    },800);
  }

  next();
}

/* MEMORY */
let memoryIndex=0;

const memories = [
  {img:"image1.png", text:"We started with something simple..."},
  {img:"image2.png", text:"Slowly we got closer..."},
  {img:"image3.png", text:"Everything changed❤️"},
  {img:"image4.png", text:"Every moment became special✨"},
  {img:"image5.png", text:"We'll continue making more special moments💕"}
];

function nextMemory(){
  memoryIndex++;

  if(memoryIndex>=memories.length){
    go("letter");
    return;
  }

  let box=document.getElementById("memoryContainer");
  let img=document.getElementById("memoryImg");
  let text=document.getElementById("memoryText");

  img.src=memories[memoryIndex].img;
  text.innerText=memories[memoryIndex].text;

  if(memoryIndex%2===1){
    box.classList.add("reverse");
  } else {
    box.classList.remove("reverse");
  }
}
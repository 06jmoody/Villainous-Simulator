let deckImg = [];
const mode = document.getElementById("auto");
const curVil = document.getElementById("curVil");
const realm = document.getElementById("realm");
const revealDisp = document.getElementById("reveal");
const vDeck = document.getElementById("vDeck");
const vDiscardPile = document.getElementById("vDiscardPile");
const endDiscard = document.getElementById("endDiscard");
const performVan = document.getElementById("performVan");
const hand = document.getElementById("hand");
const findCardCon = document.getElementById("findCardCon");
const findCard = document.getElementById("findCard");
const searchX = document.getElementById("searchX");
const findResults = document.getElementById("findResults");
const vPower = document.getElementById("vPower");
const pCount = document.getElementById("pCount");
const pPlus = document.getElementById("pPlus");
const pMinus = document.getElementById("pMinus");
const cauldron = document.getElementById("cauldron");
const tokenSupply = document.getElementById("tokenSupply");
const l1 = document.getElementById("l1");
const l2 = document.getElementById("l2");
const l3 = document.getElementById("l3");
const l4 = document.getElementById("l4");
export let currentAct;
let sel;

import {keysDown,snap,snapAll,orderCardsAt,orderTokens,file_,getImage,cardMenu,draw,discard,setMove,longHover,resetZ} from "./script.js";
import {villainList} from "./vilStorage.js";

window.onscroll = handHeight;
window.fated = fated;
window.locClick = locClick;
window.disClick = disClick;
window.endDisAct = endDisAct;
window.cardSearch = cardSearch;
window.find = find;
window.searchFlip = searchFlip;
window.handFlip = handFlip;
window.vanquish = vanquish;

export function createVillain(v){
  const oldCards = Array.from(document.getElementsByClassName("card"));
  const oldActions = Array.from(document.getElementsByClassName("action"));
  const oldTokens = Array.from(document.getElementsByClassName("token"));
  for(let i = 0; i < oldCards.length; i++){
    oldCards[i].remove();
  }
  for(let i = 0; i < oldActions.length; i++){
    oldActions[i].remove();
  }
  for(let i = 0; i < oldTokens.length; i++){
    oldTokens[i].remove();
  }
  document.querySelector(":root").style.setProperty("--vColor",getVillain(v).color);
  createCauldron();
  createTokens(getVillain(v));
  createBoard(getVillain(v));
  createMover(getVillain(v));
  createVDeck(getVillain(v));
  createfDeck(getVillain(v));
}

function getVillain(v){
  for(let i = 0; i < villainList.length; i++){
    if(villainList[i].name == v){
      return villainList[i];
    }
  }
  return null;
}

function createBoard(v){
  board.src = "Villains/" + file_(v.name) + "/Realm." + v.fileType;
  setLocActions(l1,v.realm[0][1],v.realm[0][2]);
  setLocActions(l2,v.realm[1][1],v.realm[1][2]);
  setLocActions(l3,v.realm[2][1],v.realm[2][2]);
  setLocActions(l4,v.realm[3][1],v.realm[3][2]);
  for(let i = 0; i < 4; i++){
    document.getElementById("cml" + (i+1)).textContent = v.realm[i][0];
    if(v.realm[i][3] != null && v.realm[i][3][0]){
      lockLoc(document.getElementById("l" + (i+1)));
    }
    if(v.realm[i][3] != null && v.realm[i][3][1] != ""){
      document.getElementById("l" + (i+1) + "ta").style.left = v.realm[i][3][1] + "px";
    }
    if(v.realm[i][3] != null && v.realm[i][3][2] != ""){
      document.getElementById("l" + (i+1) + "ba").style.left = v.realm[i][3][2] + "px";
    }
  }
}

 function createMover(v){
  mover.src = "Villains/" +  file_(v.name) + "/Mover.png";
  mover.style.zIndex = 1;
  mover.setAttribute("draggable","false");
  mover.addEventListener("pointermove",function(){setMove(mover)});
  mover.onload = function(){snap(mover,l1,"center")}
}

function createCard(d,v,t,c,n,a,s,o,ft){
  let cards = [];
  
  for(let i = 0; i < d; i++){
    const img = document.createElement("div");
    img.f = "v";
    img.villain = v;
    if(v.includes("Fate")){
      img.villain = v.substring(0,v.length-5);
      img.f = "f";
      img.style.background = "var(--fColor)";
    }
    img.id = "c" + createN;
    createN++;
    img.type = t;
    img.cost = c;
    img.name = n;
    img.ability = a;
    if(s != null){
      img.strength = s;
    }
    if(o != null){
      if(o.includes("Activate")){
       img.activate = true; 
      }
      if(o.includes("Attachable")){
        img.attach = true;
      }
      if(actCheck(o) > -1){
        img.action = o[actCheck(o)].substring(2);
        const ca = createAction(img.action);
        ca.classList.add("cardAct");
        img.appendChild(ca);
      }
    }
    img.fileType = ft;
    img.faceup = false;
    img.mOver = false;
    img.light = false;
    img.attached = null;
    img.location = img.f + "Deck";
    img.style.backgroundImage = "URL('Villains/" +  file_(img.villain) + "/" + img.f + "Cards/Back." + ft + "')";
    img.style.backgroundSize = "cover";
    img.classList.add("card");
    img.setAttribute("draggable","false");
    img.addEventListener("click",function(){cardClick(img)});
    img.addEventListener("pointermove",function(){setMove(img)});
    img.addEventListener("pointerover",function(){longHover(img)});
    img.addEventListener("pointerleave",function(){resetZ(img)});
    img.addEventListener("contextmenu",cardMenu);
    document.getElementById(img.f + "Deck").appendChild(img);
    cards.push(img);
  }
  const refImg = new Image();
  refImg.src = getImage(cards[0]);
  document.getElementById("imgLib").appendChild(refImg);
  return cards;
}

function actCheck(o){
  const actions = ["Gain 1","Gain 2","Gain 3","Play","Discard","Activate","Move I-A","Move Hero","Fate","Vanquish","Brew Poison","Wish"];
  for(let i = 0; i < o.length; i++){
    if(o[i].substring(0,2) == "A:" && actions.includes(o[i].substring(2))){
      return i;
    }
  }
  return -1;
}

function createPower(){
  let p = document.createElement("img");
  p.src = "Tokens/Power.png"
  p.classList.add("power");
  p.setAttribute("draggable","false");
  p.addEventListener("pointermove",function(){setMove(p)});
  p.style.position = "absolute";
  const r = Math.random()*2*Math.PI;
  p.style.left = 80 + Math.cos(r)*Math.random()*80 + "px";
  p.style.top = 80 + Math.sin(r)*Math.random()*80 + "px";
  return p;
}

function createAction(a){
  const img = document.createElement("img");
  img.src = "actions/" + a + ".png";
  img.name = a;
  img.onclick = function(){action(img)}
  img.classList.add("action");
  return img;
}
let createN = 0;
function createVDeck(v){
  for(let i = 0; i < v.deck.length; i++){
    createCard(v.deck[i][0],v.name,v.deck[i][1],v.deck[i][2],v.deck[i][3],"Ability",v.deck[i][4],v.deck[i][5],v.fileType);
  }
  shuffle("vDeck");
}

function createfDeck(v){
  for(let i = 0; i < v.fDeck.length; i++){
    createCard(v.fDeck[i][0],v.name + " Fate",v.fDeck[i][1],v.fDeck[i][2],v.fDeck[i][3],"Ability",v.fDeck[i][4],v.fDeck[i][5],v.fileType);
  }
  shuffle("fDeck");
}

function createCauldron(){
  for(let i = 0; i < 100; i++){
    document.getElementById("cauldron").appendChild(createPower());
  }  
}

function createTokens(v){
  if(v.tokens != null){
    tokenSupply.style.display = "block";
    for(let i = 0, tn = 0; i < v.tokens.length; i++){
      for(let j = 0; j < v.tokens[i][0]; j++,tn++){
        const img = document.createElement("img");
        img.id = "t" + tn;
        img.src = "Villains/" + file_(v.name) + "/tokens/" + file_(v.tokens[i][1]) + "." + v.fileType;
        img.classList.add("token");
        img.style.maxWidth = v.tokens[i][2] + "px";
        img.addEventListener("pointermove",function(){setMove(img)});
        img.addEventListener("pointerover",function(){longHover(img)});
        img.addEventListener("pointerleave",function(){resetZ(img)});
        img.onload = function(){
          orderTokens()};
        tokenSupply.appendChild(img);
      }
    }
  }else{
    tokenSupply.style.display = "none";
  }
}
function setLocActions(loc,ta,ba){
  const tar = document.getElementById(loc.id + "ta");
  const bar = document.getElementById(loc.id + "ba");
  const tas = ta;
  const bas = ba;
  for(let i = 0; i < tas.length; i++){
    tar.appendChild(createAction(tas[i]));
    tar.lastChild.style.marginLeft = 38 - 11*tas.length + "px";
    tar.lastChild.style.marginRight = 38 - 11*tas.length + "px";
  }
  for(let i = 0; i < bas.length; i++){
    bar.appendChild(createAction(bas[i]));
    bar.lastChild.style.marginLeft = 38 - 11*bas.length + "px";
    bar.lastChild.style.marginRight = 38 - 11*bas.length + "px";
  }
}

export function lockLoc(loc){
  const lockContainer = document.createElement("div");
  const lock = document.createElement("img");
  lock.src = "Tokens/Lock.png";
  lock.classList.add("lock");
  lockContainer.classList.add("lockCon");
  lockContainer.classList.add("token");
  lockContainer.addEventListener("pointermove",function(){setMove(lockContainer)});
  lockContainer.addEventListener("dblclick",function(){lockContainer.remove()})
  lockContainer.appendChild(lock);
  loc.appendChild(lockContainer);
}

export function shuffle(d){
  const loc = document.getElementById(d);
  let deck = document.getElementById(d).children;
  let nDeck = [];
  nDeck.length = deck.length;
  for(let i = 0; i < nDeck.length; i++){
    const r = Math.floor(Math.random()*deck.length);
    nDeck[i] = deck[r];
    deck[r].remove();
  }
  for(let i = 0; i < nDeck.length; i++){
    loc.appendChild(nDeck[i]);
  }
}

export function drawCards(num){
  for(let i = 0; i < num; i++){
    if(vDeck.children.length == 0){
      while(vDiscardPile.children.length > 0){
        const dCard = vDiscardPile.children[0];
        dCard.faceup = false;
        dCard.style.backgroundImage = "URL('Villains/" +  file_(dCard.villain) + "/" + dCard.f + "Cards/Back." + dCard.fileType + "')";
        vDeck.appendChild(dCard);
      }
      shuffle("vDeck");
    }
    const topCard = vDeck.lastChild;
    hand.appendChild(topCard);
    topCard.location = "hand";
    topCard.faceup = true;
    topCard.style.backgroundImage = "URL(" + getImage(topCard) + ")";
    if(hand.offsetTop != (window.innerHeight - 275)){
      topCard.faceup = false;
      topCard.style.backgroundImage = "URL('Villains/" +  file_(topCard.villain) + "/" + topCard.f + "Cards/Back." + topCard.fileType + "')";
    }      
    if(topCard.action != null){
      topCard.firstChild.style.display = "block";
    }
  }
  orderHand();
}

export function orderHand(hand){
  handHeight();
  if(hand == null){
    hand = "hand";
  }
  hand = document.getElementById(hand);
  for(let i = 0; i < hand.children.length; i++){
    const topCard = hand.children[i];
    topCard.style.left = 10 + 180*i + "px";
    topCard.style.top = 12 + "px";
  }
}

function handHeight(){
  hand.style.width = (deckFilter("hand").length > 0) ? 180*deckFilter("hand").length + 10 + "px" : "190px";
  vPower.style.width = (vPower.childElementCount > 46) ? 45*Math.ceil((vPower.childElementCount-1)/15) + 10 + "px" : "150px";
  pPlus.style.width = vPower.clientWidth/2 + "px";
  pMinus.style.width = vPower.clientWidth/2 + "px";
  hand.style.left = (realm.clientWidth - vPower.clientWidth - hand.clientWidth - 10)/2 + vPower.clientWidth + 10 + "px";
  vPower.style.left = (realm.clientWidth - vPower.clientWidth - hand.clientWidth - 10)/2 + "px";
  pPlus.style.left = vPower.offsetLeft + "px";
  pMinus.style.left = pPlus.offsetLeft + pPlus.clientWidth + "px";
}

export function gainPower(n){
  for(let i = 0; i < n; i++){
    cauldron.prepend(createPower());
    vPower.appendChild(cauldron.lastChild);
  }
  handHeight();
  orderPower();
}

export function losePower(n){
  for(let i = 0; i < n && vPower.children.length > 1; i++){
    cauldron.firstChild.remove();
    cauldron.appendChild(vPower.lastChild);
    const r = Math.random()*2*Math.PI;
    cauldron.lastChild.style.left = 80 + Math.cos(r)*Math.random()*80 + "px";
    cauldron.lastChild.style.top = 80 + Math.sin(r)*Math.random()*80 + "px";
  }
  handHeight();
  orderPower();
}

export function orderPower(){
  handHeight();
  pCount.textContent = vPower.childElementCount - 1;
  if(hand.offsetTop == window.innerHeight - 275){
    for(let i = 0,j = 0; i < vPower.childElementCount; i++,j++){
      vPower.children[i].style.display = "initial";
      if(vPower.children[i] == pCount){
        j--;
      }else if(vPower.childElementCount > 46){
        vPower.children[i].style.left = Math.floor(j/5)*45 - Math.floor(j/(Math.ceil((vPower.childElementCount-1)/15)*5))*Math.ceil((vPower.childElementCount-1)/15)*45 + 10 + "px";
        vPower.children[i].style.top = Math.floor(j/(Math.ceil((vPower.childElementCount-1)/15)*5))*54 + (j%5)*8 + 10 + "px";
      }else{
        vPower.children[i].style.left = Math.floor(j/5)*45 - Math.floor(j/15)*135 + 10 + "px";
        vPower.children[i].style.top = Math.floor(j/15)*54 + (j%5)*8 + 10 + "px";
      }
    } 
  }else{
    for(let i = 0; i < vPower.children.length; i++){
      if(vPower.children[i] == pCount){
        
      }else if(i < 11){
        vPower.children[i].style.top = "10px";
        vPower.children[i].style.left = i*10 - 5 + "px";
      }else{
        vPower.children[i].style.display = "none";
      }
    }
  }
}

function deckFilter(filter){
 return [...document.getElementById(filter).children];
}

export function inRealm(){
  const cards = document.getElementsByClassName("card");
  let vCards = [];
  for(let i = 0; i < cards.length; i++){
    if(cards[i].parentElement.classList.contains("cardLoc")){
      vCards.push(cards[i]);
    }
  }
  return vCards;
}

let selva = [];
function cardClick(c){
  if(currentAct == null){
    if(keysDown.includes("Shift") && c.location == "vDeck"){
      draw(c);
    }
    if(keysDown.includes("Shift") && c.location == "fDeck"){
      fated();
    }
    if(keysDown.includes("Shift") && c.location == "hand"){
      discard(c);
    }
  }else if(currentAct == "Activate" && c.activate){
    endReveal();
  }else if(currentAct == "Discard" && c.location == "hand"){
    discard(c);
  }else if(currentAct == "fated" && c.parentElement == revealDisp){
    if(c.type == "Effect"){
      endReveal();
      discard(c);
    }else{
      l1t.style.background = "rgba(from var(--lineColor) r g b / 25%)";
      l2t.style.background = "rgba(from var(--lineColor) r g b / 25%)";
      l3t.style.background = "rgba(from var(--lineColor) r g b / 25%)";
      l4t.style.background = "rgba(from var(--lineColor) r g b / 25%)";
      sel = c;
      sel.classList.add("sel");
      sel.light = true;
    }
  }else if(currentAct == "Play" && c.parentElement == hand){
    if(c.type == "Effect"){
      losePower(c.cost);
      endReveal();
      discard(c);
    }else{
      l1b.style.background = "rgba(from var(--lineColor) r g b / 25%)";
      l2b.style.background = "rgba(from var(--lineColor) r g b / 25%)";
      l3b.style.background = "rgba(from var(--lineColor) r g b / 25%)";
      l4b.style.background = "rgba(from var(--lineColor) r g b / 25%)";
      sel = c;
      sel.classList.add("sel");
      sel.light = true;
    }
  }else if((currentAct == "Move I-A" || currentAct == "Move Hero") && c.light){
    for(let i = 1; i < 5; i++){
      document.getElementById("l" + i + c.location.charAt(2)).style.background = "transparent";
    }
    if((c.location.charAt(1)-1) > 0){
      document.getElementById("l" + (c.location.charAt(1)-1) + c.location.charAt(2)).style.background = "rgba(from var(--lineColor) r g b / 25%)";
      document.getElementById("l" + (c.location.charAt(1)-1) + c.location.charAt(2)).style.pointerEvents = "auto";
    }
    if(Number(c.location.charAt(1))+1 < 5){
      document.getElementById("l" + (Number(c.location.charAt(1))+1) + c.location.charAt(2)).style.background = "rgba(from var(--lineColor) r g b / 25%)";
      document.getElementById("l" + (Number(c.location.charAt(1))+1) + c.location.charAt(2)).style.pointerEvents = "auto";
    }
    sel = c;
    sel.classList.add("sel");
  }else if(currentAct == "Vanquish"){
    sel = c;
    sel.classList.add("sel");
    selva = [];
    currentAct = "VanAllies";
    performVan.style.display = "block";
    filterLight("type","Ally",inRealm());
  }else if(currentAct == "VanAllies"){
    selva.push(c);
    c.classList.add("sel");
  }
}

function locClick(loc){
  if(currentAct == "Play"){
    losePower(sel.cost);
  }
  const snapActs = ["fated","Play","Move I-A","Move Hero"];
  if((snapActs.includes(currentAct)) && sel != null && loc.style.background == "rgba(from var(--lineColor) r g b / 25%)"){
    snap(sel,loc,"center");
    orderCardsAt(loc.id);
    orderHand();
    l1t.style.background = "transparent";
    l2t.style.background = "transparent";
    l3t.style.background = "transparent";
    l4t.style.background = "transparent";
    l1b.style.background = "transparent";
    l2b.style.background = "transparent";
    l3b.style.background = "transparent";
    l4b.style.background = "transparent";
    endReveal();
  }
}

function disClick(loc){
  if(currentAct == "Play"){
    losePower(sel.cost);
    if(sel != null && loc.style.background == "rgba(from var(--lineColor) r g b / 25%)"){
      snap(sel,loc,"center");
      orderHand();
      vDiscardPile.style.background = "transparent";
      endReveal();
    }
  }
}

function endDisAct(){
  sel = null;
  orderHand();
  endReveal();
  endDiscard.style.display = "none";
}

function vanquish(){
  let alStr = 0;
  for(let i = 0; i < selva.length; i++){
    alStr += selva[i].strength;
    for(let j = 0; j < selva[i].children.length; j++){
      if(selva[i].children[j].strength != null){
        alStr += selva[i].children[j].strength;
      }
    }
  }
  if(alStr >= sel.strength){
    filterDark();
    discard(sel);
    for(let i = 0; i < selva.length; i++){
      selva[i].classList.remove("sel");
      discard(selva[i]);
    }
    endReveal();
    sel.classList.remove("sel");
    sel = null;
    performVan.style.display = "none";
  }
}

function action(a){
  if((mode.value == 0 || a.classList.contains("actAction")) && currentAct == null){
    a.classList.remove("actAction");
    a.classList.add("deadAction");
    if(a.name == "Gain 1"){
      gainPower(1);
    }else if(a.name == "Gain 2"){
      gainPower(2);
    }else if(a.name == "Gain 3"){
      gainPower(3);
    }else if(a.name == "Play"){
      currentAct = "Play";
      sel = null;
      if(filterLight("cost","<" + vPower.children.length,hand.children).length == 0){
        a.classList.remove("deadAction");
        a.classList.add("actAction");
        endReveal();
      }
    }else if(a.name == "Discard"){
      currentAct = "Discard";
      endDiscard.style.display = "block";
      if(filterLight("location","hand",hand.children).length == 0){
        endDiscard.style.display = "none";
        a.classList.remove("deadAction");
        a.classList.add("actAction");
        endReveal();
      };
    }else if(a.name == "Move I-A"){
      currentAct = "Move I-A";
      sel = null;
      const vCards = inRealm();
      if(filterLight("type","Item",vCards).length == 0 && filterLight("type","Ally",vCards).length == 0){
        a.classList.remove("deadAction");
        a.classList.add("actAction");
        endReveal();
      }
    }else if(a.name == "Move Hero"){
      currentAct = "Move Hero";
      sel = null;
      if(filterLight("type","Hero",inRealm()).length == 0){
        a.classList.remove("deadAction");
        a.classList.add("actAction");
        endReveal();
      }
    }else if(a.name == "Fate"){
      //Do Nothing
    }else if(a.name == "Vanquish"){
      currentAct = "Vanquish";
      if(filterLight("type","Hero",inRealm()).length == 0){
        a.classList.remove("deadAction");
        a.classList.add("actAction");
        endReveal();
      }
    }else if(a.name == "Activate"){
      currentAct = "Move I-A";
      sel = null;
      let vCards = inRealm();
      vCards
      if(vCards.length == 0){
        endReveal();
      }else{
      filterLight("activate","true",inRealm());
      }
    }
  }else if(currentAct != null){
    if(currentAct == a.name){
      if(currentAct == "Discard"){
        orderHand();
        endDiscard.style.display = "none";
      }else{
        a.classList.remove("deadAction");
        a.classList.add("actAction");
      }
    }
    currentAct = null;
    endReveal();
  }
}

function fated(){
  if(currentAct == null){
  currentAct = "fated";
  reveal(2,fDeck);
  }
}

function reveal(n,deck){
  l1.style.pointerEvents = "auto";
  l2.style.pointerEvents = "auto";
  l3.style.pointerEvents = "auto";
  l4.style.pointerEvents = "auto";
  revealDisp.style.visibility = "visible";
  revealDisp.style.display = "block";
  revealDisp.style.width = 180*n + 10 + "px";
  revealDisp.style.left = (window.innerWidth - revealDisp.clientWidth)/2 + "px";
  for(let i = 0; i < n; i++){
    deck.lastChild.faceup = true;
    deck.lastChild.style.backgroundImage = "URL(" + getImage(deck.lastChild) + ")";
    snap(deck.lastChild,revealDisp);
  }
  orderHand("reveal");
  revealDisp.style.background = "rgb(from var(--dvColor) r g b / 50%)";
}

function filter(fil,filVal,cars){
   let cards = cars;
  if(cards == null){
    cards = document.getElementsByClassName("card");
  }
  let filCards = [];
  for(let i = 0; i < cards.length; i++){
    if(cards[i][fil] == filVal || (cards[i][fil] != null && (fil == "cost" && filVal.charAt(0) == "<" && cards[i][fil] < Number(filVal.substring(1))) || (fil == "cost" && filVal.charAt(0) == ">" && cards[i][fil] > Number(filVal.substring(1))))){
      filCards.push(cards[i]);
    }
  }
  return filCards;
}

function filterLight(fil,filVal,cars){
  const cards = filter(fil,filVal,cars);
  for(let i = 0; i < cards.length; i++){
    cards[i].classList.add("fil");
    cards[i].light = true;
  }
  return cards;
}

function filterDark(){
  let cards = document.getElementsByClassName("card");
  for(let i = 0; i < cards.length; i++){
    if(cards[i].light){
      cards[i].classList.remove("fil");
      cards[i].classList.remove("sel");
      cards[i].light = false;
    }
  }
}

export function endReveal(){
  filterDark();
  for(let i = 0; i < revealDisp.childElementCount; i++){
    discard(revealDisp.children[i]);
  }
  revealDisp.style.visibility = "hidden";
  revealDisp.style.display = "none";
  currentAct = null;
  sel = null;
}

function locName(loc){
  if(loc == "vDeck"){
    return "Deck";
  }else if(loc == "vDiscardPile"){
    return "Discard Pile";
  }else if(loc == "fDeck"){
    return "Fate Deck";
  }else if(loc == "fDiscardPile"){
    return "Fate Discard Pile";
  }else if(loc == "realm"){
    return "Realm";
  }else if(loc == "Hand"){
    return "Hand";
  }else if(loc.charAt(0) == "l"){
    console.log(loc.substring(0,2));
    return getVillain(curVil.value).realm[loc.charAt(1)-1][0];
  }
  return "Somewhere";
}

function locId(loc){
   if(loc == "Deck"){
    return "vDeck";
  }else if(loc == "DiscardPile"){
    return "vDiscardPile";
  }else if(loc == "Fate Deck"){
    return "fDeck";
  }else if(loc == "Fate Discard Pile"){
    return "fDiscardPile";
  }else if(loc == "Realm"){
    return "realm";
  }else if(loc == "Hand"){
    return "hand";
  }else if(loc == getVillain(curVil.value).realm[0][0]){
    return "l1";
  }else if(loc == getVillain(curVil.value).realm[1][0]){
    return "l2";
  }else if(loc == getVillain(curVil.value).realm[2][0]){
    return "l3";
  }else if(loc == getVillain(curVil.value).realm[3][0]){
    return "l4";
  }
  return "Somewhere";
}

function cardSearch(){
  const cards = document.getElementsByClassName("card");
  for(let i = 0; i < findResults.children.length;){
    findResults.removeChild(findResults.firstChild);
  }
  let finRes = [];
  if(findCard.value != ""){
    for(let i = 0; i < cards.length; i++){
      if(cards[i].name.toLowerCase().includes(findCard.value.toLowerCase())){
        if(!finRes.includes(cards[i].name + " - " + locName(cards[i].location))){
          finRes.push(cards[i].name + " - " + locName(cards[i].location));
        }
      }
    }
    for(let i = 0; i < finRes.length; i++){
      const r = document.createElement("p");
      r.textContent = finRes[i];
      r.classList.add("result");
      r.onclick = function(){findCard.value = r.textContent;}
      findResults.appendChild(r);
    }
    for(let i = 0; i < findResults.children.length; i++){
      if(!findResults.children[i].textContent.toLowerCase().includes(findCard.value.toLowerCase())){
        findResults.removeChild(findResults.children[i]);
        i--;
      }
    }
  }
}

function find(){
  const locName = locId(findCard.value.substring(findCard.value.lastIndexOf(" - ") + 3));
  const card = findCard.value.substring(0,findCard.value.lastIndexOf(" - "));
  let tb = (locName.charAt(0) == "l" && locName.length == 2) ? "t":"";
  for(let tbc = 0; tbc < 2; tbc++){
  const loc = document.getElementById(locName + tb);
  if(loc != null){
    for(let i = 0; i < loc.children.length; i++){
      if(loc.children[i].name == card){
        const f = realm.appendChild(loc.children[i]);
        f.style.left = (realm.clientWidth-170)/2 + "px";
        f.style.top = window.scrollY + window.innerHeight - 570 + "px";
        i = loc.children.length;
        findCard.value = "";
        cardSearch();
        f.faceup = true;
        f.style.backgroundImage = "URL(" + getImage(f) + ")";
      }
    }
  }
  tb = (locName.charAt(0) == "l" && locName.length == 2) ? "b":"";
  tbc = (tb != "") ? tbc:tbc++;
  }
}

function searchFlip(){
  if(searchX.textContent == "✖"){
    findCardCon.style.display = "none";
    findResults.style.display = "none";
    searchX.textContent = "🔎︎";
  }else{
    findCardCon.style.display = "block";
    findResults.style.display = "block";
    searchX.textContent = "✖";
  }
}

function handFlip(){
  if(hand.offsetTop == (window.innerHeight - 275)){
    hand.style.top = window.innerHeight - 100 + "px";
    vPower.style.top = window.innerHeight - 100 + "px";
    pPlus.style.top = window.innerHeight - 30 + "px";
    pMinus.style.top = window.innerHeight - 30 + "px";
    vPower.style.height = "70px";
    pPlus.style.height = "30px";
    pMinus.style.height = "30px";
    pPlus.style.borderBottomLeftRadius = "0px";
    pMinus.style.borderBottomRightRadius = "0px";
    for(let i = 0; i < hand.children.length; i++){
      hand.children[i].style.backgroundImage = "URL('Villains/" +  file_(hand.children[i].villain) + "/" + hand.children[i].f + "Cards/Back." + hand.children[i].fileType + "')";
      hand.children[i].faceup = false;
    }
  }else{
    hand.style.top = window.innerHeight - 275 + "px";
    vPower.style.top = window.innerHeight - 275 + "px";
    pPlus.style.top = window.innerHeight - 50 + "px";
    pMinus.style.top = window.innerHeight - 50 + "px";
    vPower.style.height = "225px";
    pPlus.style.height = "40px";
    pMinus.style.height = "40px";
    pPlus.style.borderBottomLeftRadius = "20px";
    pMinus.style.borderBottomRightRadius = "20px";
    for(let i = 0; i < hand.children.length; i++){
      hand.children[i].style.backgroundImage = "URL(" + getImage(hand.children[i]) + ")";
      hand.children[i].faceup = true;
    }
  }
  orderPower();
}

function getCombo(n){
  
}
const mode = document.getElementById("auto");
const menu = document.getElementById("cardMenu");
const menu2 = document.getElementById("cardMenu2");
const board = document.getElementById("board");
const vDeck = document.getElementById("vDeck");
const vDiscardPile = document.getElementById("vDiscardPile");
const fDeck = document.getElementById("fDeck");
const fDiscardPile = document.getElementById("fDiscardPile");
const l1 = document.getElementById("l1");
const l2 = document.getElementById("l2");
const l3 = document.getElementById("l3");
const l4 = document.getElementById("l4");
const l1t = document.getElementById("l1t");
const l2t = document.getElementById("l2t");
const l3t = document.getElementById("l3t");
const l4t = document.getElementById("l4t");
const l1b = document.getElementById("l1b");
const l2b = document.getElementById("l2b");
const l3b = document.getElementById("l3b");
const l4b = document.getElementById("l4b");
const l1ta = document.getElementById("l1ta");
const l2ta = document.getElementById("l2ta");
const l3ta = document.getElementById("l3ta");
const l4ta = document.getElementById("l4ta");
const l1ba = document.getElementById("l1ba");
const l2ba = document.getElementById("l2ba");
const l3ba = document.getElementById("l3ba");
const l4ba = document.getElementById("l4ba");
const hand = document.getElementById("hand");
const realm = document.getElementById("realm");
const revealDisp = document.getElementById("reveal");
const vPower = document.getElementById("vPower");
const cauldron = document.getElementById("cauldron");
const tokenSupply = document.getElementById("tokenSupply");
const curVil = document.getElementById("curVil");
let ox = null, oy = null;
let selected;
let mousedown = false;
let modeV = 0;
let turnPhase = 0;
let handLimit = 4;
export let keysDown = [];
window.onpointermove = function(){
  moveToMouse(selected);
}

window.onkeydown = kd;
window.onkeyup = ku;

import {createVillain,drawCards,orderHand,gainPower,losePower,orderPower,shuffle,currentAct,endReveal,inRealm,lockLoc} from "./villain.js";

window.create = create;
window.onpointerdown = md;
window.onpointerup = mu;
window.modeVal = modeVal;
window.modeFlip = modeFlip;
window.hideMenu = hideMenu;
window.hideMenu2 = hideMenu2;
window.menuFlip = menuFlip;
window.menuDiscard = menuDiscard;
window.menuSnap = menuSnap;
window.menuDraw = menuDraw;
window.menuDeck = menuDeck;
window.cm2 = cm2;
window.test = test;
window.endTurn = endTurn;
window.gain1 = gain1;
window.lose1 = lose1;


function test(){
  //print();
}

function create(){
  if(curVil.value == "Custom"){
    document.getElementById("customMenu").style.display = "block";
    document.getElementById("customActions").style.display = "block";
  }else{
    document.getElementById("customMenu").style.display = "none";
    document.getElementById("customActions").style.display = "none";
  }
  createVillain(curVil.value);
  drawCards(handLimit);
  gainPower(0);
}

function endTurn(){
  turnPhase = 0;
  drawCards(handLimit - hand.childElementCount);
}

function md(){
  mousedown = true;
  if((event.pageX < menu.offsetLeft || event.pageX > menu.offsetLeft + menu.clientWidth || event.pageY < menu.offsetTop || event.pageY > menu.offsetTop + menu.clientHeight) && (event.pageX < menu2.offsetLeft || event.pageX > menu2.offsetLeft + menu2.clientWidth || event.pageY < menu2.offsetTop || event.pageY > menu2.offsetTop + menu2.clientHeight)){
    hideMenu();
  }
}

function mu(){
  mousedown = false;
  if(selected != null && selected.parentElement == realm && menu.style.visibility == "hidden"){
    snapAll(selected);
    selected = null;
  }
}

function kd(){
  if(!keysDown.includes(event.key)){
    keysDown.push(event.key);
  }
}

function ku(){
  keysDown.splice(keysDown.indexOf(event.key),1);
}

function modeVal(){
  modeV = mode.value;
}

function modeFlip(){
  if(mode.value == modeV){
    if(mode.value == 0){
      mode.value = 1;
    }else{
      mode.value = 0;
    }
  }
}

export function cardMenu(event){
  event.preventDefault();
  menu.style.visibility = "visible";
  menu.style.display = "block";
  menu.style.left = event.pageX + "px";
  menu.style.top = event.pageY + "px";
  selected = this;
}

function menuFlip(){
  flip(selected);
}

function menuDiscard(){
  discard(selected);
}

function menuDeck(pos){
  toDeck(selected,pos);
}

function menuDraw(){
  draw(selected);
}

function cm2(){
  menu2.style.visibility = "visible";
  menu2.style.display = "block";
  menu2.style.left = menu.offsetLeft + menu.offsetWidth - 1+ "px";
  menu2.style.top = menu.offsetTop + 37 + "px";
}

function hideMenu(){
  selected = null;
  menu.style.visibility = "hidden";
  menu.style.display = "none";
  hideMenu2();
}

function hideMenu2(){
  menu2.style.visibility = "hidden";
  menu2.style.display = "none";
}

function gain1(){
  gainPower(1);
}

function lose1(){
  losePower(1);
}

export function file_(name){
  const nameWords = name.split(" ");
  let fName = nameWords[0].toLowerCase();
  for(let i = 1; i < nameWords.length; i++){
    fName += "_" + nameWords[i].toLowerCase();
  }
  return fName;
}

export function getImage(s){
  const imgName = file_(s.name);
  const imgFolder = file_(s.villain);
  return "Villains/" + imgFolder + "/" + s.f + "cards" +"/" + imgName + "." + s.fileType;
}

function flip(sel){
  sel.style.animation = "flip 0.25s ease-in 0s 1 normal";
  sel.style.width = "0px";
  sel.inAnim = true;
  if(sel.action != null && sel.faceup){
    sel.firstChild.style.display = "none";
  }
  setTimeout(function(){
    if(sel.faceup){
      sel.style.backgroundImage = "url(Villains/" + file_(sel.villain) + "/" + sel.f + "cards/Back." + sel.fileType + ")";
    }else{
      sel.style.backgroundImage = "url(" + getImage(sel) + ")";
    }
    sel.style.animation = "unflip 0.25s ease-out 0s 1 normal";
    sel.style.width = "170px";
    sel.faceup = !sel.faceup;
  },250);
  setTimeout(function(){
    sel.style.animation = "none";
    sel.inAnim = false;
    if(sel.faceup && sel.action != null){
        sel.firstChild.style.display = "block";
      }
  },500);
}

export function discard(sel){
  for(let i = 0; i < sel.children.length; i++){
    const atta = sel.children[i];
    if(sel.children[i].attach){
      setOffset(atta);
      discard(atta);
    }else{
      //snap(atta,atta.taken);
      //orderCardsIf(atta);
    }
  }
  const dp = document.getElementById(sel.f + "DiscardPile");
  glide(sel,dp.offsetLeft + 5,dp.offsetTop + 4,30,"up");
  setTimeout(function(){
    snap(sel,dp,"center");
  },2000);
}

function toDeck(sel,pos){
  const d = document.getElementById(sel.f + "Deck");
  glide(selected,d.offsetLeft + 5,d.offsetTop + 4,30,"down");
  setTimeout(function(){
    snap(sel,vDeck,"center",pos);
    shuffle(d);
  },500);
}

function glide(e,fx,fy,steps,face){
  setOffset(e);
  if(e.location == "hand" && currentAct != "Discard"){
    orderHand();
  }else{
    orderCardsIf(e);
  }
  const startX = e.offsetLeft;
  const startY = e.offsetTop;
  if(e.classList.contains("card")){
    if((face == "up" && !selected.faceup) || (face == "down" && selected.faceup)){
      flip(selected);
    }
  }
  moveAnim(e,startX,startY,fx,fy,steps,steps);
}

function moveAnim(e,sx,sy,fx,fy,steps,countdown){
  e.inAnim = true;
  e.style.left = e.offsetLeft + (fx - sx)/steps + "px";
  e.style.top = e.offsetTop + (fy - sy)/steps + "px";
  if(countdown > 1){
  requestAnimationFrame(function(){moveAnim(e,sx,sy,fx,fy,steps,countdown-1)});
  }else{
    e.inAnim = false;
    e.style.left = fx + "px";
    e.style.top = fy + "px";
  }
}

export function select(c){
  selected = c;
}

let longHov;

export function longHover(e){
  if(!e.mOver){
    e.mOver = true;
    longHov = setTimeout(function(){
      if(e.mOver){
        e.style.zIndex = 99;
      }
    },250);
  }
}
export function setOx(x){ox = x;}
export function setOy(y){oy = y;}

export function getOffsetX(e){
  if(e.id == "realm"){
    return e.offsetLeft;
  }else{
    return e.offsetLeft + getOffsetX(e.parentElement);
  }
}

export function getOffsetY(e){
  if(e.id == "realm"){
    return e.offsetTop;
  }else if(e.id == "hand" || e.id == "vPower" || e.id == "reveal" || e.id == "customActions"){
    return e.offsetTop + window.scrollY + 45;
  }else{
    return e.offsetTop + getOffsetY(e.parentElement);
  }
}

export function setMove(e){
  if(mousedown){
    if(selected == null && (mode.value == 0 || (e.id == "mover" && turnPhase == 0))){
      setOffset(e);
      e.style.outline = "";
    }
    if(selected == e){
      moveToMouse(e);
    }
  }
}

export function setOffset(e){
    ox = getOffsetX(e) - event.pageX;
    oy = getOffsetY(e) - 45 - event.pageY;
    document.getElementById("realm").appendChild(e);
    e.style.left = event.pageX + ox + "px";
    e.style.top = event.pageY + oy + "px";
    e.style.zIndex = 99;
    selected = e;
}

function moveToMouse(c){
  if(!mousedown || c == null){
    ox = null, oy = null;
  }else if(mousedown && !c.inAnim){
    c.style.left = event.pageX + ox + "px";
    c.style.top = event.pageY + oy + "px";
    if(c.classList.contains("card")){
      loclight(c,l1t);
      loclight(c,l2t);
      loclight(c,l3t);
      loclight(c,l4t);
      loclight(c,l1b);
      loclight(c,l2b);
      loclight(c,l3b);
      loclight(c,l4b);
      loclight(c,vDeck);
      loclight(c,vDiscardPile);
      loclight(c,fDeck);
      loclight(c,fDiscardPile);
      loclight(c,hand);
      if(c.attach){
        const inr = inRealm();
        for(let i = 0; i < inr.length;i++){
          if(c != inr[i]){
            loclight(c,inr[i]);
          }
        }
      }
    }else if(c.id == "mover" || c.classList.contains("token")){
      loclight(c,l1);
      loclight(c,l2);
      loclight(c,l3);
      loclight(c,l4);
      if(c.classList.contains("token") && !c.classList.contains("lockCon")){
      loclight(c,tokenSupply);
      }
    }else if(c.classList.contains("power")){
      loclight(c,vPower);
      loclight(c,cauldron);
    }else if(c.classList.contains("cAct")){
      loclight(c,l1ta);
      loclight(c,l1ba);
      loclight(c,l2ta);
      loclight(c,l2ba);
      loclight(c,l3ta);
      loclight(c,l3ba);
      loclight(c,l4ta);
      loclight(c,l4ba);
    }
  }
}

export function snap(c,loc,v,pos){
  c.location = loc.id;
  if(pos == "b"){
    loc.prepend(c);
  }else{
    loc.appendChild(c);
  }
  if((currentAct == "fated" && loc != revealDisp) || currentAct == "Play"){
    endReveal();
  }
  if(currentAct == "Play"){
    losePower(c.cost);
  }
  c.style.left = (loc.clientWidth - c.offsetWidth)/2 + "px";
  if(v == "top"){
    c.style.top = 10 + "px";
  }else if(v == "bottom"){
    c.style.top = loc.clientHeight - c.offsetHeight - 10 + "px";
  }else if(v == "center"){
    c.style.top = loc.clientHeight/2 - c.offsetHeight/2 + "px";
  }
  loc.style.background = "transparent";
}

export function draw(c){
  c.location = "hand";
  c.faceup = true;
  c.style.backgroundImage = "url(" + getImage(c) + ")";
  if(c.action != null){
    c.firstChild.style.display = "block";
  }
  hand.appendChild(c);
  hand.style.background = "rgb(from var(--vColor) calc(r - 20) calc(g - 20) calc(b - 20) / 25%)";
  orderHand();
}

function snapIf(c,loc,e,v){
  if(snapCheck(c,loc,e) && c.location == "none"){
    resetZ(c);
    snap(c,loc,v);
    if(c.id == "mover"){
      resetActions(l1);
      resetActions(l2);
      resetActions(l3);
      resetActions(l4);
      activeActions(loc);
      turnPhase = 1;
    }
  }
}

function handIf(c,loc,e){
  if(snapCheck(c,loc,e)){
    resetZ(c);
    draw(c);
  }
}

function powerIf(c,loc,e){
  if(snapCheck(c,loc,e)){
    resetZ(c);
    loc.appendChild(c);
    if(loc.id == "vPower"){
      loc.style.background = "rgb(from var(--vColor) calc(r - 20) calc(g - 20) calc(b - 20) / 25%)";
    }else if(loc.id == "cauldron"){
      c.style.left = c.offsetLeft - 20 + "px";
      c.style.top = c.offsetTop - 65 + "px";
      loc.style.backgroundImage = "radial-gradient(rgb(from var(--vColor) calc(r * 0.8) calc(g * 0.8) calc(b * 0.8)) 25%,rgb(from var(--vColor) calc(r * 0.4) calc(g * 0.4) calc(b * 0.4)))";
    }
    orderPower();
    
  }
}

function actIf(c,loc,e){
  if(snapCheck(c,loc,e) && c.location == "none"){
    resetZ(c);
    loc.appendChild(c);
    c.location = loc.name;
    c.classList.remove("cAct");
    c.classList.add("action");
    loc.style.background = "transparent";
  }
}

function menuSnap(loc){
  if(selected.f == "v"){
  snap(selected,document.getElementById(loc + "b"),"top");
  }else if(selected.f == "f"){
    snap(selected,document.getElementById(loc + "t"),"bottom");
  }
  orderCardsIf(selected);
}

export function snapAll(s){
  if(s.classList.contains("card")){
    if(s.location == "hand"){
      orderHand();
    }else{
      orderCardsIf(s);
    }
    s.location = "none";
    const inr = inRealm();
    for(let i = 0; i < inr.length;i++){
      if(s != inr[i]){
        if(snapCheck(s,inr[i],10) && s.attach){
          inr[i].appendChild(s);
          s.location = inr[i].id;
        }
      }
    }
    snapIf(s,l1t,10,"bottom");
    snapIf(s,l2t,10,"bottom");
    snapIf(s,l3t,10,"bottom");
    snapIf(s,l4t,10,"bottom");
    snapIf(s,l1b,10,"top");
    snapIf(s,l2b,10,"top");
    snapIf(s,l3b,10,"top");
    snapIf(s,l4b,10,"top");
    snapIf(s,vDeck,10,"center");
    snapIf(s,vDiscardPile,10,"center");
    snapIf(s,fDeck,10,"center");
    snapIf(s,fDiscardPile,10,"center");
    handIf(s,hand,10);
    if(s.location == "none"){
      if(s.parentElement.id == "realm"){
        s.location = "realm";
        realm.appendChild(s);
      }
    }
    orderCardsIf(s);
  }else if(s.id == "mover" || s.classList.contains("token")){
    const prev = s.location;
    s.location = "none";
    snapIf(s,l1,10,"center");
    snapIf(s,l2,10,"center");
    snapIf(s,l3,10,"center");
    snapIf(s,l4,10,"center");
    if(s.classList.contains("token") && !s.classList.contains("lockCon")){
      snapIf(s,tokenSupply,10,"top");
      orderTokens();
    }
    if(mode.value == 1 && s.location == "none"){
      snap(s,document.getElementById(prev),"center");
    }
    if(s.classList.contains("clockCon")){
      if(s.location != "none"){
        lockLoc(document.getElementById(s.location));
      }
      s.remove();
    }
  }else if(s.classList.contains("power")){
    powerIf(s,vPower,10);
    powerIf(s,cauldron,10);
  }else if(s.classList.contains("cAct")){
    s.location = "none";
    actIf(s,l1ta,10,"center");
    actIf(s,l1ba,10,"center");
    actIf(s,l2ta,10,"center");
    actIf(s,l2ba,10,"center");
    actIf(s,l3ta,10,"center");
    actIf(s,l3ba,10,"center");
    actIf(s,l4ta,10,"center");
    actIf(s,l4ba,10,"center");
    if(s.location == "none"){
      s.remove();
    }
  }
}

function snapCheck(e1,e2,extra){
  let check = getOffsetX(e2) < getOffsetX(e1) + extra && getOffsetY(e2) < getOffsetY(e1) + extra && getOffsetX(e2) + e2.clientWidth + extra > getOffsetX(e1) + e1.clientWidth && getOffsetY(e2) + e2.clientHeight + extra > getOffsetY(e1) + e1.clientHeight;
  return e2.contains(e1) || (check && !isLocked(e2));
}

function isLocked(l){
  if(l.parentElement == realm){
    return l.getElementsByClassName("lockCon").length != 0;
  }else if(l.parentElement.parentElement == realm){
    return l.parentElement.getElementsByClassName("lockCon").length != 0;
  }
  return false;
}

function loclight(c,loc){
  if(snapCheck(c,loc,10) && mousedown){
    if(loc.classList.contains("card")){
      loc.style.outline = "solid 2px var(--lineColor)";
      loc.parentElement.style.background = "transparent";
    }else{
      loc.style.background = "rgba(from var(--lineColor) r g b / 25%)";
    }
    if(loc.id == "hand"){
      orderHand();
    }else if(c.classList.contains("power")){
      orderPower();
    }else if(c.classList.contains("card")){
      orderCardsIf(c);
    }
  }else{
    if(loc.id == "hand" || loc.id =="vPower"){
      loc.style.background = "rgb(from var(--dvColor) r g b / 50%)";
    }else if(loc.id == "cauldron" || loc.id == "tokenSupply"){
      loc.style.backgroundImage = "radial-gradient(var(--gvColor) 25%,rgb(from var(--vColor) calc(r * 0.4) calc(g * 0.4) calc(b * 0.4)))";
    }else if(loc.classList.contains("card")){
      loc.style.outline = "";
    }else{
      loc.style.background = "transparent";
    }
  }
}

function orderCardsIf(c){
  if(c.location.charAt(0) == "c"){
    orderAttached(document.getElementById(c.location));
  }else if(!["realm","vDeck","vDiscardPile","fDeck","fDiscardPile","hand"].includes(c.location)){
    orderCardsAt(c.location);
  }
}

export function orderCardsAt(loc){
  let cards = document.getElementsByClassName("card");
  const locElem = document.getElementById(loc);
  const locDeck = [...locElem.children];
  locElem.style.height = 265 + 30*locDeck.length + "px";
  if(loc == "/l\dt/"){
    locElem.style.top = 77 - locElem.clientHeight + "px";
    fixHeight();
  }
  for(let i = 0, at = 0; i < locDeck.length; i++){
    if(loc.includes("b")){
      snap(locDeck[i],locElem,"top");
      locDeck[i].style.top = locDeck[i].offsetTop + 30*(i+at) + "px";
    }else if(loc.includes("t")){
      snap(locDeck[i],locElem,"bottom");
      locDeck[i].style.top = locDeck[i].offsetTop - 30*(i+at) + "px";
    }
    orderAttached(locDeck[i]);
    at += locDeck[i].children.length;
  }
}

function orderAttached(c){
  for(let i = 0; i < c.children.length; i++){
    if(c.children[i].classList.contains("card")){
      c.children[i].style.left = "0px";
      if(c.location.includes("t")){
        c.children[i].style.top = -30*i - 30 + "px";
      }else{
        c.children[i].style.top = 30*i + 30 + "px";
      }
    }
  }
}

export function orderTokens(){
  for(let i = 0; i < tokenSupply.children.length; i++){
    tokenSupply.children[i].style.left = 85 - tokenSupply.children[i].clientWidth/2 + "px";
    tokenSupply.children[i].style.top = 10 + 40*i + "px";
  }
}

function fixHeight(){
  const h = Math.max(l1t.children.length,l2t.children.length,l3t.children.length,l4t.children.length);
  if(h > 6){
    const offsetY = 1300 + 30*(h-6) - realm.clientHeight;
    document.querySelector(":root").style.setProperty("--vOffset",30*(h-6) + "px");
    realm.style.height = 1300 + 30*(h-6) + "px";
    window.scrollTo(window.scrollX,window.scrollY+offsetY);
  }else{
    if(realm.clientHeight > 1300){
      window.scrollTo(window.scrollX,window.scrollY-30);
    }
    document.querySelector(":root").style.setProperty("--vOffset","0px");
    realm.style.height = "1300px";
  }
}

export function resetZ(e){
  e.mOver = false;
  clearTimeout(longHov);
  if(e.id == "mover"){
    e.style.zIndex = "2";
  }else{
    e.style.zIndex = "1";
  }
}

function activeActions(loc){
  const tar = document.getElementById(loc.id + "ta");
  const bar = document.getElementById(loc.id + "ba");
  const car = document.getElementById(loc.id + "b");
  for(let i = 0; i < tar.childElementCount; i++){
    tar.children[i].classList.remove("action");
    tar.children[i].classList.add("actAction");
  }
  for(let i = 0; i < bar.childElementCount; i++){
    bar.children[i].classList.remove("action");
    bar.children[i].classList.add("actAction");
  }
  for(let i = 0; i < car.children.length; i++){
    if(car.children[i].action != null){
      car.children[i].children[0].classList.remove("action");
      car.children[i].children[0].classList.add("actAction");
    }
  }
}
function resetActions(loc){
  const tar = document.getElementById(loc.id + "ta");
  const bar = document.getElementById(loc.id + "ba");
  const car = document.getElementById(loc.id + "b");
  for(let i = 0; i < tar.childElementCount; i++){
    tar.children[i].classList.add("action");
    tar.children[i].classList.remove("actAction");
    tar.children[i].classList.remove("deadAction");
  }
  for(let i = 0; i < bar.childElementCount; i++){
    bar.children[i].classList.add("action");
    bar.children[i].classList.remove("actAction");
    bar.children[i].classList.remove("deadAction");
  }
  for(let i = 0; i < car.children.length; i++){
    if(car.children[i].action != null){
      car.children[i].children[0].classList.add("action");
      car.children[i].children[0].classList.remove("actAction");
      car.children[i].children[0].classList.remove("deadAction");
    }
  }
}
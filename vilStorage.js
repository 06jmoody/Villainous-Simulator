class Villain{
  constructor(n,c,d,f,r,t,ft){
    this.name = n;
    this.color = c;
    this.deck = d;
    this.fDeck = f;
    this.realm = r;
    this.tokens = t;
    if(ft != null){
      this.fileType = ft;
    }else{
      this.fileType = "webp";
    }
  }
}

const CHKD = [[3,"Ally",2,"Boarding Party",2],[3,"Ally",1,"Swashbuckler",2],[3,"Effect",1,"Give Them a Scare"],[3,"Effect",0,"Worthy Opponent"],[2,"Ally",3,"Pirate Brute",4],[2,"Condition",null,"Cunning"],[2,"Condition",null,"Obsession"],[2,"Effect",1,"Aye, Aye, Sir!"],[2,"Item",1,"Cannon",null,["A:Vanquish"]],[2,"Item",1,"Cutlass",2,"Attachable"],[2,"Item",2,"Hooks Case",null,["A:Gain 1"]],[1,"Ally",2,"Mr. Starkey",2],[1,"Ally",2,"Smee",2],[1,"Item",2,"Ingenious Device",null,["A:Move Hero"]],[1,"Item",4,"Never Land Map"]];
const CHKFD = [[3,"Item",null,"Pixie Dust",2,"Attachable"],[2,"Effect",null,"Splitting Headache"],[2,"Hero",null,"Lost Boys",4],[2,"Item",null,"Taunt",null,"Attachable"],[1,"Hero",null,"John",2],[1,"Hero",null,"Michael",1],[1,"Hero",null,"Peter Pan",8],[1,"Hero",null,"Tick Tock",5],[1,"Hero",null,"Tinker Bell",2],[1,"Hero",null,"Wendy",3]];
const CHKR = [["Jolly Roger",["Gain 1","Discard"],["Vanquish","Play"]],["Skull Rock",["Gain 1","Play"],["Fate","Discard"]],["Mermaid Lagoon",["Play","Move I-A"],["Gain 3","Play"]],["Hangman's Tree",["Fate","Gain 2"],["Move Hero","Play"],[true]],[0,0]];
const CHK = new Villain("Captain Hook","RGB(65,40,50)",CHKD,CHKFD,CHKR);
const JAFD = [[3,"Ally",1,"Palace Guard",2],[3,"Effect",0,"Necessary Sacrifice"],[3,"Effect",1,"Scrying"],[3,"Item",0,"Scimitar",1,"Attachable"],[2,"Condition",null,"Deception"],[2,"Condition",null,"Manipulation"],[2,"Effect",2,"A Snake Am I"],[2,"Effect",0,"Hypnotize"],[2,"Effect",2,"Sorcerous Power"],[2,"Item",1,"Giant Hourglass",null,"Activate"],[1,"Ally",2,"Gazeem",2],[1,"Ally",1,"Iago",1],[1,"Ally",3,"Razoul",3],[1,"Item",4,"Magic Lamp"],[1,"Item",3,"Scarab Pendant"],[1,"Item",2,"Snake Staff",null,"Activate"]];
const JAFFD = [[3,"Item",null,"Wish",2,"Atttachable"],[2,"Effect",null,"Crushing Blow"],[2,"Effect",null,"Narrow Escape"],[1,"Effect",null,"Treachery"],[1,"Hero",null,"Abu",2],[1,"Hero",null,"Aladdin",4],[1,"Hero",null,"Carpet",2],[1,"Hero",null,"Genie",6],[1,"Hero",null,"Princess Jasmine",3],[1,"Hero",null,"Rajah",4],[1,"Hero",null,"Sultan",2]];
const JAFR = [["Sultan's Palace",["Play","Activate"],["Vanquish","Fate"]],["Streets of Agrabah",["Gain 1","Fate"],["Play","Discard"]],["The Oasis",["Activate","Play"],["Gain 3","Play"]],["Cave of Wonders",["Discard","Gain 2"],["Play","Move I-A"],[true]],[0,-2]];
const JAF = new Villain("Jafar","RGB(30,30,30)",JAFD,JAFFD,JAFR);
const MALD = [[3,"Ally",1,"Cackling Goon"],[3,"Ally",3,"Savage Goon"],[3,"Ally",2,"Sinister Goon"],[3,"Curse",2,"Forest of Thorns"],[3,"Curse",3,"Green Fire"],[3,"Effect",3,"Dragon Form"],[3,"Effect",0,"Vanish"],[2,"Condition",null,"Malice"],[2,"Condition",null,"Tyranny"],[2,"Curse",3,"Dreamless Sleep"],[1,"Ally",3,"Raven"],[1,"Item",1,"Spinning Wheel"],[1,"Item",1,"Staff"]];
const MALFD = [[3,"Hero",null,"Guards"],[3,"Item",null,"Sword of Truth",2,"Attachable"],[2,"Effect",null,"Once Upon a Dream"],[1,"Hero",null,"Aurora"],[1,"Hero",null,"Fauna"],[1,"Hero",null,"Flora"],[1,"Hero",null,"King Hubert"],[1,"Hero",null,"ing Stefan"],[1,"Hero",null,"Merryweather"],[1,"Hero",null,"Prince Philip"],];
const MALR = [["Forbidden Mountain",["Move I-A","Play"],["Gain 1","Fate"]],["Briar Rose's Cottage",["Gain 2","Move I-A"],["Play","Discard"]],["The Forest",["Discard","Play"],["Gain 3","Play"]],["King Stefan's Castle",["Gain 1","Fate"],["Vanquish","Play"]],[3,-1]];
const MAL = new Villain("Maleficent","RGB(35,55,45)",MALD,MALFD,MALR);
const PJND = [[30,"Temp",100,"Temp"]];
const PJNFD = [[2,"Temp",100,"Temp"]];
const PJNR = [["Sherwood Forest",["Gain 1","Discard"],["Play","Fate"]],["Friar Tuck's Church",["Gain 2","Play"],["Play","Move I-A"]],["Nottingham",["Fate","Gain 1"],["Vanquish","Play"]],["The Jail",[],["Gain 3","Play","Discard"],[false,0,-2]],[0,-2]];
const PJN = new Villain("Prince John","RGB(100,55,30)",PJND,PJNFD,PJNR);
const QOHD = [[30,"Temp",100,"Temp"]];
const QOHFD = [[2,"Temp",100,"Temp"]];
const QOHR = [["Courtyard",["Discard","Move I-A"],["Gain 2","Play"]],["Hedge Maze",["Play","Activate"],["Gain 3","Play"]],["Tulgey Wood",["Fate","Play"],["Discard","Vanquish"]],["White Rabbit's House",["Play","Gain 1"],["Activate","Fate"]],[0,0]];
const QOH = new Villain("Queen of Hearts","RGB(95,35,40)",QOHD,QOHFD,QOHR);
const URSD = [[30,"Temp",100,"Temp"]];
const URSFD = [[2,"Temp",100,"Temp"]];
const URSR = [["Ursula's Lair",["Gain 1","Activate"],["Move I-A","Play"]],["Eric's Ship",["Gain 1","Play"],["Fate","Discard"]],["The Shore",["Play","Discard"],["Gain 3","Play"]],["The Palace",["Move I-A","Fate"],["Move Hero","Gain 2"],[true]],[0,0]];
const URS = new Villain("Ursula","RGB(55,50,60)",URSD,URSFD,URSR);

const DFRD = [[30,"Temp",100,"Temp"]];
const DFRFD = [[15,"Temp",100,"Temp"]];
const DFRR = [["Voodoo Emporium",["Gain 1","Fate"],["Vanquish","Play"]],["The Parade",["Gain 2","Play"],["Discard","Move I-A"]],["Tiana's Place",["Discard","Gain 1"],["Play","Fate"]],["The Bayou",["Move I-A","Play"],["Play","Gain 3"]],[-1,0]];
const DFR = new Villain("Dr. Facilier","RGB(135,45,104)",DFRD,DFRFD,DFRR);
const EVQD = [[30,"Temp",100,"Temp"]];
const EVQFD = [[15,"Temp",100,"Temp"]];
const EVQR = [["Laboratory",["Gain 1","Move Hero"],["Play","Fate","Brew Poison"]],["The Woods",["Gain 2","Activate"],["Discard","Play"]],["The Mine",["Play","Activate"],["Gain 3","Play"]],["Dwarfs' Cottage",["Discard","Fate"],["Play","Gain 1"],[true]],[-2,-1]];
const EVQ = new Villain("Evil Queen","RGB(75,55,95)",EVQD,EVQFD,EVQR);
const HDSD = [[30,"Temp",100,"Temp"]];
const HDSFD = [[15,"Temp",100,"Temp"]];
const HDSR = [["The Underworld",["Play","Gain 2"],["Vanquish","Move I-A"]],["Thebes",["Gain 1","Play"],["Fate","Discard"]],["The Gardens",["Discard","Play"],["Gain 3","Play"]],["Mount Olympus",["Fate","Move I-A"],["Play","Gain 1"]],[0,0]];
const HDS = new Villain("Hades","RGB(40,85,125)",HDSD,HDSFD,HDSR);

const RATD = [[30,"Temp",100,"Temp"]];
const RATFD = [[15,"Temp",100,"Temp"]];
const RATR = [["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],[0,0]];
const RAT = new Villain("Ratigen","RGB(85,75,80)",RATD,RATFD,RATR);
const SCRD = [[30,"Temp",100,"Temp"]];
const SCRFD = [[15,"Temp",100,"Temp"]];
const SCRR = [["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],[0,0]];
const SCR = new Villain("Scar","RGB(175,65,50)",SCRD,SCRFD,SCRR);
const YZMD = [[30,"Temp",100,"Temp"]];
const YZMFD = [[15,"Temp",100,"Temp"]];
const YZMR = [["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],[0,0]];
const YZM = new Villain("Yzma","RGB(110,50,105)",YZMD,YZMFD,YZMR);

const CDVD = [[30,"Temp",100,"Temp"]];
const CDVFD = [[15,"Temp",100,"Temp"]];
const CDVR = [["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],[0,0]];
const CDV = new Villain("Cruella De Vil","RGB(200,50,45)",CDVD,CDVFD,CDVR);
const MGLD = [[30,"Temp",100,"Temp"]];
const MGLFD = [[15,"Temp",100,"Temp"]];
const MGLR = [["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],[0,0]];
const MGL = new Villain("Mother Gothel","RGB(85,70,60)",MGLD,MGLFD,MGLR);
const PTED = [[30,"Temp",100,"Temp"]];
const PTEFD = [[15,"Temp",100,"Temp"]];
const PTER = [["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],[0,0]];
const PTE = new Villain("Pete","RGB(60,50,50)",PTED,PTEFD,PTER);

const GASD = [[30,"Temp",100,"Temp"]];
const GASFD = [[15,"Temp",100,"Temp"]];
const GASR = [["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],[0,0]];
const GAS = new Villain("Gaston","RGB(155,95,50)",GASD,GASFD,GASR);
const HKGD = [[30,"Temp",100,"Temp"]];
const HKGFD = [[15,"Temp",100,"Temp"]];
const HKGR = [["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],[0,0]];
const HKG = new Villain("Horned King","RGB(115,55,45)",HKGD,HKGFD,HKGR);
const LDTD = [[30,"Temp",100,"Temp"]];
const LDTFD = [[15,"Temp",100,"Temp"]];
const LDTR = [["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],[0,0]];
const LDT = new Villain("Lady Tremaine","RGB(90,95,120)",LDTD,LDTFD,LDTR);

const LOTD = [[30,"Temp",100,"Temp"]];
const LOTFD = [[15,"Temp",100,"Temp"]];
const LOTR = [["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],[0,0]];
const LOT = new Villain("Lotso","RGB(130,60,105)",LOTD,LOTFD,LOTR);
const MADD = [[30,"Temp",100,"Temp"]];
const MADFD = [[15,"Temp",100,"Temp"]];
const MADR = [["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],[0,0]];
const MAD = new Villain("Madame Mim","RGB(95,85,120)",MADD,MADFD,MADR);
const SYND = [[30,"Temp",100,"Temp"]];
const SYNFD = [[15,"Temp",100,"Temp"]];
const SYNR = [["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],[0,0]];
const SYN = new Villain("Syndrome","RGB(190,80,30)",SYND,SYNFD,SYNR);

const OGBD = [[30,"Temp",100,"Temp"]];
const OGBFD = [[15,"Temp",100,"Temp"]];
const OGBR = [["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],[0,0]];
const OGB = new Villain("Oogie Boogie","RGB(105,125,65)",OGBD,OGBFD,OGBR);

const KCDD = [[30,"Temp",100,"Temp"]];
const KCDFD = [[15,"Temp",100,"Temp"]];
const KCDR = [["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],[0,0]];
const KCD = new Villain("King Candy","RGB(150,55,75)",KCDD,KCDFD,KCDR);
const SKHD = [[30,"Temp",100,"Temp"]];
const SKHFD = [[15,"Temp",100,"Temp"]];
const SKHR = [["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],[0,0]];
const SKH = new Villain("Shere Khan","RGB(80,95,40)",SKHD,SKHFD,SKHR);

const DVJD = [[30,"Temp",100,"Temp"]];
const DVJFD = [[15,"Temp",100,"Temp"]];
const DVJR = [["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],[0,0]];
const DVJ = new Villain("Davy Jones","RGB(35,60,60)",DVJD,DVJFD,DVJR);
const TOAD = [[30,"Temp",100,"Temp"]];
const TOAFD = [[15,"Temp",100,"Temp"]];
const TOAR = [["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],[0,0]];
const TOA = new Villain("Tamatoa","RGB(55,70,115)",TOAD,TOAFD,TOAR);

const ECZD = [[30,"Temp",100,"Temp"]];
const ECZFD = [[15,"Temp",100,"Temp"]];
const ECZR = [["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],[0,0]];
const ECZ = new Villain("Ernesto De La Cruz","RGB(230,230,235)",ECZD,ECZFD,ECZR);
const PHND = [[30,"Temp",100,"Temp"]];
const PHNFD = [[15,"Temp",100,"Temp"]];
const PHNR = [["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],[0,0]];
const PHN = new Villain("Prince Hans","RGB(30,40,90)",PHND,PHNFD,PHNR);//45,60,110

const SAND = [[30,"Temp",100,"Temp"]];
const SANFD = [[15,"Temp",100,"Temp"]];
const SANR = [["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],["",["",""],["",""]],[0,0]];
const SAN = new Villain("Sanderson Sisters","RGB(70,20,45)",SAND,SANFD,SANR);

const TOLD = [[4,"Ally",2,"Stone Warriors",2],[4,"Item",null,"Dark Matter",null,"Attachable"],[3,"Effect",1,"Master Plan"],[3,"Effect",0,"Offset The Balance"],[2,"Condition",null,"Dark"],[2,"Condition",null,"Evil"],[2,"Effect",2,"Finish This Once And For All"],[2,"Effect",1,"Metamorphosis"],[2,"Effect",1,"Prophecy"],[1,"Ally",4,"General Kozu",4],[1,"Ally",3,"Lord Garmadon",3],[1,"Item",3,"Celestial Clock"],[1,"Item",2,"Dragon Form",4,"Attachable"],[1,"Item",4,"Garmatron"],[1,"Item",3,"Helmet Of Shadows"]];
const TOLFD = [[2,"Effect",null,"Elemental Power"],[2,"Effect",null,"Light"],[1,"Hero",null,"Cole",4],[1,"Hero",null,"Dareth",2],[1,"Hero",null,"Dr. Julien",1],[1,"Hero",null,"Jay",4],[1,"Hero",null,"Kai",4],[1,"Hero",null,"Lloyd Garmadon",5], [1,"Hero",null,"Misako",2],[1,"Hero",null,"Sensei Wu",3],[1,"Hero",null,"Ultra Dragon",3],[1,"Hero",null,"Zane",4],[1,"Item",null,"The Golden Ninja",2,"Attachable"]];
const TOLR = [["Mouth of Eternal Shadow",["Gain 1","Discard"],["Vanquish","Play","Move I-A"]],["Jankikai Jungle",["Gain 2","Play"],["Fate","Discard"]],["Temple of Light",["Play","Discard"],["Gain 3","Play"]],["Ninjago City",["Move I-A","Fate"],["Gain 1","Play"],[true]],[0,0]];
const TOL = new Villain("The Overlord","RGB(45,31,47)",TOLD,TOLFD,TOLR);

const SRND = [[8,"Ally",1,"Orc",2],[3,"Effect",0,"Lord of the Rings"],[2,"Ally",2,"Haradrim",3],[2,"Condition",null,"Deceitful"],[2,"Condition",null,"Dreadful"],[2,"Effect",2,"Eye of Barad-Dur"],[2,"Effect",1,"Siege"],[1,"Ally",4,"Durins Bane",6],[1,"Ally",2,"Gollum",1],[1,"Ally",1,"Grima",1],[1,"Ally",3,"Saruman",4],[1,"Ally",3,"The Ringwraiths",4],[1,"Ally",3,"The Witch King of Angmar",4],[1,"Effect",3,"Pull of the Ring"],[1,"Item",2,"Palantir"],[1,"Item",4,"The One Ring"]];
const SRNFD = [[3,"Effect",null,"You Shall Not Pass"],[3,"Item",null,"Lembas"],[1,"Hero",null,"Aragorn",5],[1,"Hero",null,"Boromir",4],[1,"Hero",null,"Frodo Baggins",4],[1,"Hero",null,"Gandalf the White",6],[1,"Hero",null,"Gimli",3],[1,"Hero",null,"Legolas",4],[1,"Hero",null,"Meriadoc Brandybuck",2],[1,"Hero",null,"Peregrin Took",2],[1,"Hero",null,"Samwise Gangee",3]];
const SRNR = [["Mordor",["Gain 2","Vanquish"],["Move I-A","Play"]],["Minas Tirith",["Discard","Play"],["Vanquish","Fate"]],["Isengard",["Move I-A","Play"],["Play","Gain 3"]],["The Shire",["Gain 1","Fate"],["Discard","Play"]],[0,0]];
const SRN = new Villain("Sauron","RGB(28,28,28)",SRND,SRNFD,SRNR);

const WIZD = [[4,"Item",1,"Yellow Brick"],[3,"Ally",1,"The Gale Force",2],[3,"Animal",2,"Winged Monkeys",2],[3,"Effect",1,"The Wizard and I"],[3,"Item",2,"Cage",null,"Attachable"],[2,"Condition",null,"Sentimental"],[2,"Condition",null,"Wonderful"],[2,"Effect",2,"A Change in the Weather"],[2,"Effect",2,"Feed Your own Ambition"],[1,"Ally",2,"Dorothy",1],[1,"Ally",3,"Madame Morrible",4],[1,"Effect",1,"March of the Witch Hunters"],[1,"Effect",1,"No One Mourns The Wicked"],[1,"Effect",1,"Popular"],[1,"Item",3,"Mechanical Head"]];
const WIZFD = [[2,"Effect",null,"An Unexpected Departure"],[2,"Effect",null,"Defying Gravity"],[1,"Effect",null,"For Good"],[1,"Effect",null,"Free The Animals"],[1,"Effect",null,"The Grimmerie"],[1,"Animal",null,"Dr. Dillamond",3],[1,"Animal",null,"Chistery",3],[1,"Hero",null,"Boq",2],[1,"Hero",null,"Elphaba",6],[1,"Hero",null,"Fiyero",4],[1,"Hero",null,"Glinda",2],[1,"Hero",null,"Nessarose",2],[1,"Item",null,"Broomstick",2,"Attachable"]];
const WIZR = [["The Emerald City",["Play","Gain 2"],["Vanquish","Move I-A"]],["Shiz University",["Play","Discard"],["Gain 3","Play"]],["Munchkin Land",["Gain 1","Play"],["Discard","Fate"]],["Kiamo Ko",["Fate","Move I-A"],["Play","Gain 2"],[true]],[0,0]];
const WIZT = [[1,"The Emerald City Wonder",120],[1,"Shiz University Wonder",120],[1,"Munchkin Land Wonder",120],[1,"Kiamo Ko Wonder",120]];
const WIZ = new Villain("The Wizard of Oz","RGB(20,100,5)",WIZD,WIZFD,WIZR,WIZT,"png");

const KRMD = [[30,"Item",1,"Placeholder"]];
const KRMFD = [[15,"Item",null,"Placeholder"]];
const KRMR = [["Location 1",[],[]],["Location 2",[],[]],["Location 3",[],[]],["Location 4",[],[]],[0,0]];
const KRM = new Villain("Mrs. Krum","RGB(100,100,100)",KRMD,KRMFD,KRMR,null,"png");

let XXXD = [[30,"Item",1,"Placeholder"]];
let XXXFD = [[15,"Item",null,"Placeholder"]];
let XXXR = [["Location 1",[],[]],["Location 2",[],[]],["Location 3",[],[]],["Location 4",[],[]],[0,0]];
let XXXT = [[]];
const XXX = new Villain("Custom","RGB(30,30,30)",XXXD,XXXFD,XXXR,XXXT,"png");
export const villainList = [CHK,JAF,MAL,PJN,QOH,URS,DFR,EVQ,HDS,RAT,SCR,YZM,CDV,MGL,PTE,GAS,HKG,LDT,MAD,LOT,SYN,OGB,KCD,SKH,DVJ,TOA,ECZ,PHN,SAN,TOL,SRN,WIZ,KRM,XXX];





window.custom = custom;
window.actCopy = actCopy;
window.lockCopy = lockCopy;
import {getOffsetX,getOffsetY,setMove,setOx,setOy} from "./script.js";;
function custom(update){
  document.querySelector(":root").style.setProperty("--vColor",document.getElementById("cColor").value);
  if(update == "realm"){
    document.getElementById("board").src = URL.createObjectURL(document.getElementById("cRealm").files[0]);
  }else if(update == "back"){
    document.getElementById("board").src = URL.createObjectURL(document.getElementById("cRealm").files[0]);
  }else if(update == "fBack"){
    document.getElementById("board").src = URL.createObjectURL(document.getElementById("cRealm").files[0]);
  }
}

function actCopy(a){
  const img = document.createElement("img");
  img.src = a.src;
  img.classList.add("cAct");
  img.addEventListener("pointermove",function(){setMove(img)});
  setOx(getOffsetX(a) - event.pageX);
  setOy(getOffsetY(a) - 45 - event.pageY);
  img.style.left = getOffsetX(a) + "px";
  img.style.top = getOffsetY(a) + "px";
  img.style.zIndex = 99;
  document.getElementById("realm").appendChild(img);
  selected = img;
}

function lockCopy(a){
  const lockContainer = document.createElement("div");
  const lock = document.createElement("img");
  lock.src = "Tokens/Lock.png";
  lock.classList.add("clock");
  lockContainer.classList.add("clockCon");
  lockContainer.classList.add("token");
  lockContainer.addEventListener("pointermove",function(){setMove(lockContainer)});
  lockContainer.addEventListener("dblclick",function(){lockContainer.remove()})
  lockContainer.appendChild(lock);
  
  setOx(getOffsetX(a) - event.pageX);
  setOy(getOffsetY(a) - 45 - event.pageY);
  lockContainer.style.left = getOffsetX(a) + "px";
  lockContainer.style.top = getOffsetY(a) + "px";
  lockContainer.style.zIndex = 99;
  document.getElementById("realm").appendChild(lockContainer);
  selected = lockContainer;
}

function addCard(){
  XXD.push([document.getElementByName("cncCop").value,document.getElementByName("cncType").value,document.getElementByName("cncCost").value,document.getElementByName("cncName").value]);
}
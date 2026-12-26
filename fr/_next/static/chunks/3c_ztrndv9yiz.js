(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,77469,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(5847),e=a.i(37801),f=a.i(63238);let g=a=>a.normalize("NFD").replace(/\p{M}/gu,"").replace(/[’'-]/g," ").toLowerCase();function h(){let[a,b]=["fr"===d.t?"fr":"en-GB","fr"===d.t?"en-GB":"fr"].map(a=>new Intl.DisplayNames([a],{type:"region"})),c=new Intl.Collator(d.t);return e.countries.map(c=>{let d=a.of(c.iso)??c.iso;return{country:c,name:d,find:` ${g(`${d} ${b.of(c.iso)}`)}`}}).sort((a,b)=>c.compare(a.name,b.name))}a.s(["CountryList",0,function({iso:a,words:d,onPick:e,onClose:i}){let j=(0,c.useRef)(null),k=(0,c.useRef)(null),[l]=(0,c.useState)(h),[m,n]=(0,c.useState)(""),[o,p]=(0,c.useState)(0),q=g(m.trim()),r=/^\+?\d+$/.test(q)&&q.replace("+",""),s=({country:b,find:c})=>+(q?!c.startsWith(` ${q}`):b.iso!==a),t=l.filter(({country:a,find:b})=>r?a.dial.startsWith(r):!q||b.includes(` ${q}`)).sort((a,b)=>s(a)-s(b));return(0,c.useEffect)(()=>{j.current.focus({preventScroll:!0}),j.current.parentElement.scrollIntoView?.({block:"nearest"})},[]),(0,c.useEffect)(()=>{k.current.children[o]?.scrollIntoView?.({block:"nearest"})},[o,m]),(0,b.jsxs)("div",{className:"phone-list",children:[(0,b.jsx)("input",{ref:j,type:"text",role:"combobox","aria-expanded":"true","aria-controls":"phone-countries","aria-activedescendant":t[o]&&`country-${t[o].country.iso}`,"aria-autocomplete":"list","aria-label":d.search,placeholder:d.search,autoComplete:"off",spellCheck:!1,value:m,onInput:a=>a.stopPropagation(),onChange:a=>{n(a.target.value),p(0)},onKeyDown:function(a){let b={ArrowDown:1,ArrowUp:-1}[a.key];if(b)p(a=>Math.max(0,Math.min(t.length-1,a+b)));else if("Enter"===a.key)t[o]&&e(t[o].country);else{if("Escape"!==a.key)return;i()}a.preventDefault()}}),(0,b.jsx)("ul",{ref:k,id:"phone-countries",role:"listbox","aria-label":d.search,children:t.map(({country:c,name:d},g)=>(0,b.jsxs)("li",{id:`country-${c.iso}`,role:"option","aria-selected":c.iso===a,"data-active":g===o||void 0,onClick:()=>e(c),children:[(0,b.jsx)(f.Flag,{...c}),(0,b.jsx)("span",{children:d}),(0,b.jsxs)("small",{children:["+",c.dial]})]},c.iso))}),!t.length&&(0,b.jsx)("p",{role:"status",children:d.none})]})}])},37801,a=>{let b=`US,1,1,2,334 AG,1,1,2,334 AI,1,1,2,334 AS,1,1,6,334 BB,1,1,2,334 BM,1,1,4,334 BS,1,1,2,334 
CA,1,1,5,334 DM,1,1,7,334 DO,1,1,8,334 GD,1,1,4,334 GU,1,1,6,334 JM,1,1,8,334 KN,1,1,8,334 
KY,1,1,3,334 LC,1,1,7,334 MP,1,1,6,334 MS,1,1,6,334 PR,1,1,7,334 SX,1,1,7,334 TC,1,1,6,334 
TT,1,1,8,334 VC,1,1,7,334 VG,1,1,2,334 VI,1,1,3,334 RU,7,8,9,3322 KZ,7,8,7,334 EG,20,0,1,28 
ZA,27,0,7,234 GR,30,0,6,334 NL,31,0,6,18 BE,32,0,4,3222 FR,33,0,6,12222 ES,34,0,6,3222 
HU,36,06,2,234 IT,39,,3,334 VA,39,,3,334 RO,40,0,7,333 CH,41,0,7,2322 AT,43,0,6,36 
GB,44,0,7,46 GG,44,0,7,46 IM,44,0,7,46 JE,44,0,7,46 DK,45,0,3,2222 SE,46,0,7,2322 
NO,47,0,4,2222 SJ,47,0,4,2222 PL,48,0,5,333 DE,49,0,1,47 PE,51,0,9,333 MX,52,0,2,334 
CU,53,0,5,17 AR,54,0,9,1244 BR,55,0,1,254 CL,56,0,2,144 CO,57,0,3,37 VE,58,0,4,37 
MY,60,0,1,234 AU,61,0,4,333 CC,61,0,4,333 CX,61,0,4,333 ID,62,0,8,333 PH,63,0,9,334 
NZ,64,0,2,234 SG,65,0,8,44 TH,66,0,8,234 JP,81,0,9,244 KR,82,0,1,244 VN,84,0,9,333 
CN,86,0,1,344 TR,90,0,5,3322 IN,91,0,8,55 PK,92,0,3,37 AF,93,0,7,234 LK,94,0,7,234 
MM,95,0,9,134 IR,98,0,9,334 SS,211,0,9,333 MA,212,0,6,12222 EH,212,0,6,12222 DZ,213,0,5,3222 
TN,216,0,2,233 LY,218,0,9,27 GM,220,0,3,34 SN,221,0,7,2322 MR,222,0,2,2222 ML,223,0,6,2222 
GN,224,0,6,3222 CI,225,,0,2224 BF,226,0,7,2222 NE,227,0,9,2222 TG,228,0,9,2222 
BJ,229,,0,22222 MU,230,0,5,44 LR,231,0,7,234 SL,232,0,2,26 GH,233,0,2,234 NG,234,0,8,334 
TD,235,0,6,2222 CF,236,0,7,2222 CM,237,0,6,12222 CV,238,0,9,322 ST,239,0,9,34 GQ,240,0,2,333 
GA,241,,0,2222 CG,242,,0,234 CD,243,0,9,333 AO,244,0,9,333 GW,245,0,9,333 IO,246,0,3,34 
SC,248,0,2,133 SD,249,0,9,234 RW,250,0,7,333 ET,251,0,9,234 SO,252,0,7,17 DJ,253,0,7,2222 
KE,254,0,7,36 TZ,255,0,6,333 UG,256,0,7,36 BI,257,0,7,2222 MZ,258,0,8,234 ZM,260,0,9,27 
MG,261,0,3,2232 RE,262,0,6,3222 YT,262,0,6,3222 ZW,263,0,7,234 NA,264,0,8,234 MW,265,0,9,3222 
LS,266,0,5,44 BW,267,0,7,233 SZ,268,0,7,44 KM,269,0,3,322 SH,290,0,5,5 ER,291,0,7,133 
AW,297,0,5,34 FO,298,0,2,222 GL,299,0,2,222 GI,350,0,5,8 PT,351,0,9,333 LU,352,0,6,333 
IE,353,0,8,234 IS,354,0,6,34 AL,355,0,6,234 MT,356,0,9,44 CY,357,0,9,26 FI,358,0,4,27 
AX,358,0,4,27 BG,359,0,4,233 LT,370,0,6,35 LV,371,0,2,233 EE,372,0,5,44 MD,373,0,6,323 
AM,374,0,7,26 BY,375,8,2,2322 AD,376,0,3,33 MC,377,0,6,12222 SM,378,,6,2222 UA,380,0,5,234 
RS,381,0,6,27 ME,382,0,6,233 XK,383,0,4,233 HR,385,0,9,234 SI,386,0,3,233 BA,387,0,6,233 
MK,389,0,7,233 CZ,420,0,6,333 SK,421,0,9,333 LI,423,0,6,333 FK,500,0,5,5 BZ,501,0,6,34 
GT,502,0,5,44 SV,503,0,7,44 HN,504,0,9,44 NI,505,0,8,44 CR,506,0,8,44 PA,507,0,6,44 
PM,508,0,5,222 HT,509,0,3,224 GP,590,0,6,3222 BL,590,0,6,3222 MF,590,0,6,3222 BO,591,0,7,8 
GY,592,0,6,34 EC,593,0,9,234 GF,594,0,6,3222 PY,595,0,9,36 MQ,596,0,6,3222 SR,597,0,7,34 
UY,598,0,9,233 CW,599,0,9,134 BQ,599,0,3,34 TL,670,0,7,44 NF,672,0,3,15 BN,673,0,7,34 
NR,674,0,5,34 PG,675,0,7,44 TO,676,0,7,34 SB,677,0,7,25 VU,678,0,5,34 FJ,679,0,7,34 
PW,680,0,6,34 WF,681,0,8,222 CK,682,0,7,23 NU,683,0,8,34 WS,685,0,7,25 KI,686,0,7,8 
NC,687,0,7,222 TV,688,0,9,24 PF,689,0,8,2222 TK,690,0,7,4 FM,691,0,3,34 MH,692,1,2,34 
KP,850,0,1,334 HK,852,0,5,44 MO,853,0,6,44 KH,855,0,9,233 LA,856,0,2,2233 BD,880,0,1,46 
TW,886,0,9,333 MV,960,0,7,34 LB,961,0,7,233 JO,962,0,7,144 SY,963,0,9,333 IQ,964,0,7,334 
KW,965,0,5,35 SA,966,0,5,234 YE,967,0,7,333 OM,968,0,9,44 PS,970,0,5,333 AE,971,0,5,234 
IL,972,0,5,234 BH,973,0,3,44 QA,974,0,3,44 BT,975,0,1,2222 MN,976,0,8,44 NP,977,0,9,37 
TJ,992,0,9,234 TM,993,8,6,26 AZ,994,0,4,2322 GE,995,0,5,3222 KG,996,0,7,333 UZ,998,0,9,2322`.split(/\s+/).map((a,b)=>{let[c="",d="",e="",f="",g=""]=a.split(",");return{iso:c,dial:d,trunk:e,first:f,groups:[...g].map(Number),flag:b}});function c(a,b){let[d="",...e]=a;return b&&a.length?d.length>b?[d.slice(b),...e]:c(e,b-d.length):a}a.s(["countries",0,b,"countryOf",0,a=>b.find(b=>b.iso===a),"tidy",0,function(a,d){let e=a.trim();if(!/\d/.test(e)||!/^[+\d\s().\-\/]+$/.test(e))return{country:d,text:e};let f=d,g=e.match(/\d+/g);if(/^\(?(\+|00)/.test(e)){/^\(?\+/.test(e)||(g=c(g,2));let a=g.join(""),h=[d,...b].filter(({dial:b})=>a.startsWith(b)).sort((a,b)=>b.dial.length-a.dial.length)[0];if(!h)return{country:f,text:e};g=c(g,(f=h).dial.length)}let h=f.groups.reduce((a,b)=>a+b,0),{trunk:i}=f;i&&g.join("").startsWith(i)&&("0"===i||g.join("").length===h+i.length)&&(g=c(g,i.length));let j=g.join("");if(j.length===h&&j.startsWith(f.first)){let a=0;g=f.groups.map(b=>j.slice(a,a+=b))}return{country:f,text:e=g.join(" ")}}])}]);})()
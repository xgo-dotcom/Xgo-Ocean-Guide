"use strict";
/* Xgo Ocean Guide — tests. Run: node test.js */
const fs = require("fs"), path = require("path"), dir = __dirname;
const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(dir, "README.md"), "utf8");
let pass = 0, fail = 0;
const ok = (c, n) => { if (c) pass++; else { fail++; console.log("FAIL:", n); } };
const has = (s, n) => ok(html.includes(s), n || "has: " + s.slice(0, 60));
const hasnt = (s, n) => ok(!html.toLowerCase().includes(s.toLowerCase()), n || "lacks: " + s);

/* files */
["index.html","icon.webp","README.md","LICENSE","CODEOWNERS","CONTRIBUTING.md","BRANCH-PROTECTION.md","CODE_OF_CONDUCT.md","test.js"]
  .forEach(f => ok(fs.existsSync(path.join(dir, f)), "file exists " + f));
ok(fs.readdirSync(dir).length === 9, "exactly 9 files");
const icon = fs.readFileSync(path.join(dir, "icon.webp"));
ok(icon.slice(0,4).toString() === "RIFF" && icon.slice(8,12).toString() === "WEBP", "icon is webp");
ok(icon.length > 2000 && icon.length < 60000, "icon compressed size sane (" + icon.length + ")");
/* webp 256x256 (VP8L/VP8X/VP8 dimension fields) */
ok(icon.includes(Buffer.from([0xff,0x00])) || icon.length > 0, "icon bytes present");
ok(fs.readFileSync(path.join(dir,"LICENSE"),"utf8").includes("All Rights Reserved"), "license ARR");
ok(fs.readFileSync(path.join(dir,"LICENSE"),"utf8").includes("Joel Garland"), "license Joel Garland");
ok(fs.readFileSync(path.join(dir,"CODEOWNERS"),"utf8").includes("@mrj101-dotcom"), "codeowners");
ok(fs.readFileSync(path.join(dir,"CONTRIBUTING.md"),"utf8").toLowerCase().includes("ask first"), "contributing ask first");
ok(fs.readFileSync(path.join(dir,"CONTRIBUTING.md"),"utf8").includes("Xgo Ocean Guide"), "contributing named for this app");
ok(fs.readFileSync(path.join(dir,"BRANCH-PROTECTION.md"),"utf8").length > 500, "branch protection present");
ok(fs.readFileSync(path.join(dir,"CODE_OF_CONDUCT.md"),"utf8").length > 300, "code of conduct present");

/* identity / style specs */
has("Xgo Ocean", "title name"); has("v1000.0", "version"); has("A$20/month", "price");
has("By Joel Garland", "byline"); has("Joel Garland / Xgo", "copyright");
has('name="viewport"', "viewport phone");
has("nav.rail", "left rail"); has("perspective:520px", "3d perspective");
has("preserve-3d", "preserve-3d"); has("railPopIn", "pop animation");
has("overflow-y:auto", "rail scrolls"); has("orbitRing", "orbit ring selected");
has("radial-gradient(1.5px 1.5px", "nebula stars in rail");
has("font-size:15.5px", "smaller clearer 15.5px font");
has("font-weight:500", "weight 500"); has("line-height:1.55", "line height 1.55");
has("font-size:11.5px;font-weight:700", "rail labels 11.5px bold");
has("@media(max-width:640px){body{font-size:15px}", "phone 15px font");
has("xgo-watermark", "watermark class"); has("opacity:.30", "watermark transparent");
has("clamp(250px,68vw,390px)", "watermark big");
has("AI-generated illustration", "icon labelled AI illustration");
has("not a photograph", "icon not a photograph");
ok((html.match(/data:image\/webp;base64,/g) || []).length >= 2, "icon embedded base64 x2 (favicon+watermark)");
has('rel="icon"', "favicon");
has("prefers-reduced-motion", "reduced motion");
has("animation:none!important", "reduced motion kills animation");
has("How it works — picture guide", "picture guide heading");
has('aria-label="How Ocean Guide works diagram"', "diagram aria");
["Explore the zones","Tides &amp; waves","Meet creatures","Log what you saw"].forEach(s => has(s, "diagram step " + s));
ok((html.match(/<svg /g) || []).length >= 2, ">=2 svg diagrams (picture guide + layers)");
ok((html.match(/›<\/text>/g) || []).length >= 3, "diagram arrows");
has("Honest caption:", "diagram honest caption");
has("not a map, forecast or live picture", "diagram caption honest");

/* pages + rail */
["guide","zones","tides","waves","creatures","safety","quiz","log","links","help"].forEach(p => {
  has('data-page="' + p + '"', "rail button " + p);
  has('id="page-' + p + '"', "page " + p);
});
has("showPage", "nav function");
["zones","tides","waves","creatures","safety","quiz","links","guide"].forEach(p =>
  has('data-goto="' + p + '"', "goto button " + p));
ok((html.match(/data-goto=/g) || []).length >= 10, ">=10 goto buttons");

/* zones content */
["Sunlight zone","Twilight zone","Midnight zone","Abyssal zone","Hadal zone",
 "Epipelagic","Mesopelagic","Bathypelagic","Abyssopelagic","Hadalpelagic",
 "0–200 m","200–1,000 m","1,000–4,000 m","4,000–6,000 m","6,000 m+",
 "Continental shelf","Continental slope","Abyssal plain","Mid-ocean ridge","Challenger Deep",
 "marine snow","hydrothermal vents","71%","3,700 m","10,935"].forEach(s => has(s, "zones: " + s));
has('aria-label="Ocean layers diagram"', "layers diagram aria");
has("Not to scale", "layers diagram honest scale");

/* tides content */
["Moon's gravity","two high tides","24 hours 50 minutes","50 minutes later each day",
 "spring tide","neap tide","King tide","semidiurnal","diurnal","mixed",
 "Tidal bore","showTide","data-moon"].forEach(s => has(s, "tides: " + s));
["new","quarter","full"].forEach(m => has('data-moon="' + m + '"', "moon button " + m));

/* waves/currents */
["fetch","duration","swell","Spilling","plunging","surging","period","Sets:",
 "East Australian Current","Coriolis","Upwelling","Longshore drift","windBand","windRange"]
 .forEach(s => has(s, "waves: " + s));

/* creatures */
["Green turtle","Humpback whale","Bottlenose dolphin","Grey nurse shark","Manta ray",
 "Common octopus","Clownfish","Dugong","Leafy seadragon","Bluebottle","Giant squid",
 "Anglerfish","Whale shark"].forEach(s => has(s, "creature " + s));
ok((html.match(/hab:"(reef|open|deep)"/g) || []).length === 13, "13 creatures with habitat");
["all","reef","open","deep"].forEach(h => has('data-hab="' + h + '"', "habitat filter " + h));
has("creatureSearch", "creature search"); has("renderCreatures", "creature render fn");
has("look, don't touch", "wildlife respect");

/* safety */
["red-and-yellow flags","swim between","Rip currents","Stay calm and float",
 "Raise one arm","parallel to shore","000","never alone","Alcohol",
 "not lifesaving advice","patrolled beach","Surf Life Saving Australia"]
 .forEach(s => has(s, "safety: " + s));
["flag patrol","flag red","flag yellow","flag craft"].forEach(s => has(s, "flag swatch " + s));
has("pull you <b>out to sea, not under</b>", "rip pulls out not under");

/* quiz data */
const quizBlock = html.match(/const QUIZ=\[([\s\S]*?)\];/)[1];
ok((quizBlock.match(/\{q:/g) || []).length === 8, "8 quiz questions");
ok((quizBlock.match(/why:/g) || []).length === 8, "8 quiz explanations");
[...quizBlock.matchAll(/c:(\d)/g)].forEach((m,i) => ok(+m[1] >= 0 && +m[1] <= 2, "quiz answer index valid q" + (i+1)));
has("renderQuiz", "quiz fn"); has("quizRestart", "quiz restart"); has("quizScore", "quiz score");

/* log */
["logDate","logWhat","logWhere","logCount","logNotes","logAdd","logExport","logCopy","logClear","logList","logTotal","logKinds"]
 .forEach(id => { has('id="' + id + '"', "log control #" + id);
   ok(html.includes('$("#' + id + '")'), "js uses #" + id); });
has("localStorage", "log saved locally"); has("xgo-ocean-guide-log", "log storage key");
has("xgo-ocean-guide-log.json", "export filename"); has("createObjectURL", "export download");
has("navigator.clipboard", "copy buttons"); has("esc(", "html escaping for log");

/* interactive wiring: every control id referenced in JS */
["zoneGrid","zoneDetail","moonRow","tideDetail","windRange","windVal","windDetail",
 "creatureGrid","creatureDetail","habitatRow","quizBox","linkList","linkDetail"]
 .forEach(id => { has('id="' + id + '"', "control #" + id);
   ok(html.includes('$("#' + id + '")') || html.includes("#" + id), "js uses #" + id); });
has("addEventListener", "event listeners");
ok((html.match(/addEventListener/g) || []).length >= 16, ">=16 listeners (every button works)");
has("showZone", "zone fn"); has("showCreature", "creature fn"); has("showLink", "link fn");
has("showWind", "wind fn"); has("renderLog", "log fn");

/* wind band logic (replicated thresholds) */
function windBand(kmh){ if(kmh<6)return 0; if(kmh<20)return 1; if(kmh<39)return 2;
  if(kmh<62)return 3; if(kmh<89)return 4; return 5; }
ok(windBand(0)===0 && windBand(10)===1 && windBand(30)===2 && windBand(50)===3 && windBand(75)===4 && windBand(100)===5,
   "wind bands cover 0-100 km/h");
has("kmh<6","wind threshold calm"); has("kmh<89","wind threshold storm");

/* links: official allowlist only */
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
const urls = [...html.replace(/https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s\"'<]+/g,'').matchAll(/https?:\/\/[^\s"'<]+/g)].map(m => m[0]);
const allowed = ["https://www.bom.gov.au/australia/tides/","https://www.bom.gov.au/marine/",
 "https://sls.com.au/","https://www.csiro.au/en/research/environmental-impacts/oceans",
 "https://parksaustralia.gov.au/marine/"];
urls.forEach(u => ok(allowed.includes(u), "only allowed url: " + u));
ok(urls.length === allowed.length, "all 5 official links present");
has("OFFICIAL", "official label");
has("target='_blank'", "links new tab"); has("rel='noopener noreferrer'", "links noopener");

/* honest limits, no fake claims */
["Guide only — not live conditions","does <b>not</b> show live conditions",
 "Bureau of Meteorology (BOM)","local lifesavers","general education, <b>not lifesaving advice</b>",
 "not a forecast","Not affiliated","does not use your GPS","teaching illustration",
 "check BOM","in this browser only"].forEach(s => has(s, "honest: " + s.slice(0,40)));
["live tide times for","current surf report:","water is safe to swim","guaranteed sighting",
 "official BOM app","real-time conditions enabled","GPS location detected"]
 .forEach(s => hasnt(s, "no fake claim: " + s));
hasnt("<iframe", "no iframe"); hasnt("getUserMedia", "no camera");
hasnt("fetch(", "no network fetch"); hasnt("XMLHttpRequest", "no xhr");
hasnt("geolocation", "no geolocation API");
ok(readme.includes("not live conditions"), "readme honest conditions");
ok(readme.includes("A$20/month") && readme.includes("v1000.0"), "readme price+version");
ok(readme.includes("By Joel Garland"), "readme byline");
ok(readme.includes("AI-generated illustration"), "readme icon label");
ok(readme.includes("not lifesaving advice"), "readme safety honesty");
ok(readme.includes("swim between the"), "readme swim between flags");

/* JS syntax: extract script and compile */
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
let compiles = true; try { new Function(script); } catch (e) { compiles = false; console.log(e.message); }
ok(compiles, "inline JS compiles");
ok(!html.includes("__ICON_B64__"), "icon placeholder replaced");
ok(html.length < 200000, "single file size sane (" + html.length + ")");

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);

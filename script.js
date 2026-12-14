const $=id=>document.getElementById(id);
const FL=["Education","Healthcare","Agriculture","Environment","Transportation","Business","Finance","Engineering","Information Technology","Robotics","Smart Cities","Other"];
const DF=["Beginner","Intermediate","Advanced"];
const TY=["Any Technology","Artificial Intelligence","Machine Learning","Web Application","Mobile Application","Robotics","Automation","IoT"];
const TK={AI:1,ML:2,Web:3,Mobile:4,Robotics:5,Automation:6,IoT:7};
const TECH={1:["Python, a hosted LLM API, Streamlit","Python, FastAPI, vector search, prompt design","Fine-tuned models, RAG pipeline, Docker, evaluation suite"],
2:["Python, scikit-learn, Google Colab","Python, TensorFlow/PyTorch, pandas, a public dataset","PyTorch, MLOps tooling, model monitoring, cloud GPUs"],
3:["HTML, CSS, JavaScript, Netlify","React, TypeScript, Node.js, PostgreSQL","Microservices, cloud hosting, CI/CD, authentication, analytics"],
4:["Flutter or MIT App Inventor, Firebase","React Native or Flutter, REST API, offline storage","Native modules, cloud sync, push notifications, app store release"],
5:["Arduino, basic motors and sensors","Raspberry Pi, ROS basics, computer vision with OpenCV","ROS 2, SLAM, sensor fusion, custom PCB or chassis"],
6:["Python scripts, spreadsheets, scheduled tasks","Python, APIs, workflow tools such as n8n","Event-driven architecture, queues, RPA, monitoring"],
7:["ESP32, one sensor, a simple dashboard","ESP32/Raspberry Pi, MQTT, cloud dashboard","Edge computing, LoRaWAN, time-series database, OTA updates"]};
const SC=["Scope: one core feature, a simple interface and sample data. About 2–4 weeks.","Scope: three to four features, real data, a user test with 5+ people. About 6–10 weeks.","Scope: multi-component system, scalable design, formal evaluation and security review. About 3–6 months."];
// field|type|title|problem|solution|audience|benefit|limit
const R=`0|ML|Adaptive Study Planner|Students study without knowing their weak topics|Analyses quiz results and builds a daily revision plan focused on weak areas|University and A/L students|Better grades with less wasted time|Needs honest quiz input; small datasets limit accuracy
0|AI|Lecture-to-Quiz Assistant|Teachers spend hours writing practice questions|Turns lecture notes into quizzes with answer explanations for review|Teachers and tutors|Saves preparation time and boosts practice|Generated questions need human checking
0|Mobile|Offline Village Classroom|Rural learners lack stable internet|Delivers lessons, quizzes and progress tracking fully offline, syncing when online|Rural schools|Learning continues without connectivity|Content must be preloaded and updated manually
1|ML|Early Skin-Condition Screener|Patients delay seeing a doctor for skin changes|Classifies photos of skin into risk levels and advises when to see a clinician|Rural patients, clinics|Earlier referrals|Not a diagnosis; accuracy depends on varied images
1|IoT|Medication Reminder Box|Elderly patients miss doses|A smart pill box that lights up, sounds reminders and alerts family on missed doses|Elderly people, caregivers|Better adherence and peace of mind|Needs refilling and reliable power
1|Web|Clinic Queue Optimizer|Long waits overcrowd clinics|Online booking with estimated wait times and live queue status|Clinics and patients|Shorter waits, calmer waiting rooms|Needs staff to keep status updated
2|ML|Crop Disease Detector|Farmers identify plant diseases too late|Uses leaf photos to name likely diseases and suggest treatments|Small-scale farmers|Reduced crop loss|Struggles with unseen diseases and poor lighting
2|IoT|Smart Irrigation Controller|Fields are over- or under-watered|Soil moisture sensors drive pumps to water only when needed|Farmers, home gardeners|Saves water and effort|Sensors need calibration and maintenance
2|Mobile|Harvest Price Tracker|Farmers sell without market knowledge|Shows daily market prices and suggests the best selling day and place|Farmers|Fairer prices|Depends on price data availability
3|IoT|Neighbourhood Air Monitor|Local air quality is unmeasured|Low-cost sensors publish live air readings on a public map|Communities, schools|Evidence for action and health warnings|Cheap sensors drift and need calibration
3|ML|Waste Sorting Vision|People mis-sort recyclables|Camera identifies waste type and shows the correct bin|Households, schools|Higher recycling quality|Unusual items may be misclassified
3|Web|Carbon Footprint Coach|People do not know their impact|Tracks daily habits and suggests the three most effective reductions|Students, families|Practical eco-habits|Estimates are approximate
4|ML|Bus Arrival Predictor|Commuters cannot trust bus timetables|Predicts arrival times from GPS history and traffic patterns|Daily commuters|Less waiting|Needs enough historical GPS data
4|Mobile|Ride-Share Matcher for Campus|Students travel alone in separate vehicles|Matches students with similar routes and schedules|University students|Lower cost and emissions|Needs enough users; safety verification required
4|IoT|Pothole Reporter|Road damage is reported slowly|A phone or dashboard sensor detects bumps and logs locations for authorities|Municipal councils|Faster repair priorities|Vibrations can cause false positives
5|AI|Small-Shop Business Advisor|Small owners lack analytics skills|Reads sales records and explains trends in plain language|Shop owners|Smarter stock and pricing|Quality depends on clean records
5|Web|Local Marketplace Hub|Home businesses lack online reach|A simple storefront builder with orders and WhatsApp links|Home entrepreneurs|New customers at low cost|Needs delivery and payment partnerships
5|Automation|Invoice Auto-Organizer|Manual invoice filing wastes hours|Extracts invoice data and files it into spreadsheets automatically|Small offices|Fewer errors|Odd invoice layouts need review
6|ML|Fraud Pattern Spotter|Fraud is found after losses occur|Flags unusual transactions in sample data for review|Banks, students of finance|Early warnings|False alarms; privacy-sensitive data
6|Mobile|Student Budget Buddy|Students overspend without noticing|Logs expenses and warns before the budget is exhausted|University students|Better saving habits|Relies on manual entry
6|Web|Micro-Loan Risk Explainer|Applicants do not understand rejection reasons|Scores eligibility and explains each factor clearly|Micro-finance lenders|Transparent decisions|Scoring models can encode bias
7|IoT|Structural Health Monitor|Cracks in buildings go unnoticed|Sensors track vibration and tilt and alert on unsafe change|Building owners|Earlier maintenance|Needs long-term baseline data
7|Automation|Lab Equipment Scheduler|Lab equipment is double-booked|Automates booking, reminders and usage logs|Engineering departments|Better utilisation|Needs adoption by all users
7|Robotics|Line-Following Delivery Cart|Moving parts in workshops is manual|A small robot cart follows floor lines to deliver items|Workshops, factories|Saves labour|Limited to prepared routes
8|AI|Code Review Mentor|Beginners get little code feedback|Reviews student code and explains improvements|Programming students|Faster learning|May suggest incorrect fixes
8|Web|Campus Resource Finder|Students miss scholarships and services|Searchable directory with deadline reminders|University students|Fewer missed opportunities|Needs ongoing updates
8|ML|Phishing Email Detector|Users fall for scam emails|Classifies emails and highlights suspicious signs|General users|Fewer successful scams|Attackers adapt; false positives
9|Robotics|Pick-and-Place Arm|Repetitive sorting is slow|A low-cost arm sorts objects by colour|Small manufacturers, students|Teaches robotics basics|Limited payload and precision
9|Robotics|Autonomous Cleaning Rover|Cleaning large floors is tiring|A rover maps a room and cleans it without bumping into obstacles|Offices, homes|Time saving|Struggles with clutter and stairs
9|AI|Gesture-Controlled Assistive Robot|People with limited mobility need help|Hand gestures steer a helper robot to fetch light items|Disabled users|Greater independence|Needs careful safety testing
10|IoT|Smart Street-Light Controller|Street lights burn all night|Lights dim when roads are empty and brighten on movement|Municipal councils|Energy savings|Needs hardware installation
10|ML|Traffic Flow Forecaster|Junction congestion is unpredictable|Forecasts congestion using historical sensor counts|City planners|Better signal timing|Needs good traffic data
10|Web|Citizen Issue Reporter|Residents struggle to report local faults|Map-based reporting with status tracking|Residents, councils|Faster fixes and accountability|Requires council participation
11|AI|Personal Skills Roadmap|People are unsure which skills to learn|Builds a learning path from goals and current skills|Job seekers|Clearer career direction|Job market data can age quickly
11|Mobile|Community Skill Swap|People have skills but no marketplace|Lets neighbours exchange lessons and services|Communities|Free learning and bonding|Needs trust and moderation
11|Automation|Event Volunteer Coordinator|Organisers juggle volunteer sign-ups|Collects sign-ups, assigns shifts and sends reminders|Clubs, NGOs|Fewer no-shows|Needs people to respond to messages`;
const IDEAS=R.split("\n").map((l,k)=>{const a=l.split("|");return{k,f:+a[0],ty:TK[a[1]],title:a[2],problem:a[3],sol:a[4],aud:a[5],ben:a[6],lim:a[7]}});
const L=(k,s)=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch(e){return[]}};
const S=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){toast("Storage unavailable: changes won't persist")}};
let saved=L("ia_saved"),hist=L("ia_hist"),cur=[];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fill=(id,a)=>$(id).innerHTML=a.map(x=>`<option>${x}</option>`).join("");
fill("f",FL);fill("d",DF);fill("t",TY);
function toast(m){const t=$("toast");t.textContent=m;t.classList.add("on");clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove("on"),2200)}
function build(c,di,tsel){const ty=tsel||c.ty;return{id:c.k+"-"+di+"-"+ty,f:FL[c.f],d:DF[di],type:TY[ty],title:c.title,problem:c.problem,sol:c.sol+". "+SC[di],aud:c.aud,tech:TECH[ty][di],ben:c.ben,lim:c.lim,desc:`A ${DF[di].toLowerCase()} ${TY[ty].toLowerCase()} project in ${FL[c.f]} for ${c.aud.toLowerCase()}.`}}
function generate(f,di,tsel,n,interest){ // INTEGRATION POINT: replace with a call to your own backend that holds the API key
  const w=(interest||"").toLowerCase().split(/[^a-z0-9]+/).filter(x=>x.length>2);
  const sc=c=>{const t=(c.title+c.problem+c.sol+c.aud).toLowerCase();let s=(c.f===f?100:0)+(tsel&&c.ty===tsel?20:0);w.forEach(x=>{if(t.includes(x))s+=10});return s+Math.random()*5};
  return IDEAS.map(c=>[sc(c),c]).sort((a,b)=>b[0]-a[0]).slice(0,n).map(x=>build(x[1],di,tsel))}
function txt(x){return`${x.title}\n${x.f} | ${x.d} | ${x.type}\n\n${x.desc}\nProblem: ${x.problem}\nSolution: ${x.sol}\nTarget audience: ${x.aud}\nTechnologies: ${x.tech}\nBenefits: ${x.ben}\nLimitations: ${x.lim}`}
function road(x){const e=DF.indexOf(x.d);return[
["Phase 1 — Problem Identification",`${x.problem}. Interview at least ${[3,5,10][e]} people from your audience (${x.aud.toLowerCase()}) and write a one-sentence problem statement. Solving it matters because: ${x.ben.toLowerCase()}.`],
["Phase 2 — Research and Planning",`Review existing solutions and list what they miss. ${["Collect a small sample dataset or content set","Find a public dataset or API and plan your data model","Define requirements, risks, data privacy and evaluation metrics"][e]}. Write a feature list and a timeline.`],
["Phase 3 — Technology Selection",`Recommended: ${x.tech}. ${["Choose tools with free tiers and tutorials.","Pick tools you can finish with in your time frame.","Compare architecture options and justify your choices."][e]}`],
["Phase 4 — Development",`1) Build the smallest working version of the core feature. 2) ${["Add a simple interface.","Add data storage and a clean interface.","Add data pipelines, APIs and an admin view."][e]} 3) Improve iteratively with weekly demos. 4) Handle errors and edge cases. ${x.sol}`],
["Phase 5 — Testing",`Test with real users (${[3,8,20][e]}+ people), record mistakes and satisfaction. ${["Check that the core feature works every time.","Measure accuracy or task success rate.","Add automated tests, load tests and bias/safety checks."][e]} Keep in mind: ${x.lim.toLowerCase()}.`],
["Phase 6 — Deployment",`${["Share a demo link or video and collect feedback.","Host it online or distribute it to a pilot group; monitor issues.","Deploy with CI/CD, monitoring, backups and a maintenance plan."][e]} Write documentation and a short report.`]]}
function rtxt(x){return txt(x)+"\n\nDEVELOPMENT ROADMAP\n"+road(x).map(p=>"\n"+p[0]+"\n"+p[1]).join("")}
function card(x,i){const sv=saved.some(s=>s.id===x.id);return`<article class="card idea" style="animation-delay:${i*80}ms"><div><span class="pill">${esc(x.f)}</span><span class="pill v">${esc(x.d)}</span><span class="pill">${esc(x.type)}</span></div><h3>${esc(x.title)}</h3><p>${esc(x.desc)}</p>
<p><b>Problem:</b> ${esc(x.problem)}</p><p><b>Solution:</b> ${esc(x.sol)}</p><p><b>Audience:</b> ${esc(x.aud)}</p><p><b>Technologies:</b> ${esc(x.tech)}</p><p><b>Benefits:</b> ${esc(x.ben)}</p><p><b>Limitations:</b> ${esc(x.lim)}</p>
<div class="acts"><button class="btn sm" data-a="view" data-id="${x.id}">View Full Details</button><button class="btn s sm" data-a="copy" data-id="${x.id}">Copy Idea</button><button class="btn s sm" data-a="save" data-id="${x.id}">${sv?"★ Saved":"☆ Save Idea"}</button></div></article>`}
function show(list,el,empty){el.innerHTML=list.length?list.map(card).join(""):`<div class="empty" style="grid-column:1/-1">${empty}</div>`}
function renderAll(){show(cur,$("out"),"");if(!cur.length)$("out").innerHTML=`<div class="empty">Your ideas will appear here. Choose your options and press Generate.</div>`;else $("out").innerHTML=`<div class="grid">${cur.map(card).join("")}</div>`;
show(saved,$("sv"),"No saved ideas yet. Press “Save Idea” on any card.");show(hist,$("hs"),"No history yet. Generate some ideas first.")}
function run(f,di,t,n,i){cur=generate(f,di,t,n,i);hist=cur.concat(hist.filter(h=>!cur.some(c=>c.id===h.id))).slice(0,15);S("ia_hist",hist);renderAll();$("out").scrollIntoView({behavior:"smooth",block:"start"});toast(`${cur.length} idea${cur.length>1?"s":""} generated (demo mode)`)}
$("go").onclick=()=>{const i=$("i").value.trim();if(i.length>200){$("er").textContent="Interests must be 200 characters or fewer.";return}$("er").textContent="";
 run($("f").selectedIndex,$("d").selectedIndex,$("t").selectedIndex?TK[["","AI","ML","Web","Mobile","Robotics","Automation","IoT"][$("t").selectedIndex]]:0,+$("n").value,i)};
$("sur").onclick=()=>{const f=Math.floor(Math.random()*12),d=Math.floor(Math.random()*3);$("f").selectedIndex=f;$("d").selectedIndex=d;$("t").selectedIndex=0;$("n").value="1";run(f,d,0,1,"")};
function find(id){return cur.concat(saved,hist).find(x=>x.id===id)}
function copy(t){const ok=()=>toast("Copied to clipboard");const fb=()=>{const a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();try{document.execCommand("copy")?ok():toast("Copy failed")}catch(e){toast("Copy failed")}a.remove()};
 navigator.clipboard?navigator.clipboard.writeText(t).then(ok,fb):fb()}
function modal(x){$("md").innerHTML=`<div class="row" style="justify-content:space-between"><div><span class="pill">${esc(x.f)}</span><span class="pill v">${esc(x.d)}</span></div><button class="btn s sm" data-a="close">✕ Close</button></div><h2 style="margin-top:10px">${esc(x.title)}</h2><p class="sub">${esc(x.desc)}</p>${road(x).map(p=>`<div class="ph"><h4>${esc(p[0])}</h4><p>${esc(p[1])}</p></div>`).join("")}<div class="acts"><button class="btn sm" data-a="copyr" data-id="${x.id}">Copy Idea + Roadmap</button><button class="btn s sm" data-a="save" data-id="${x.id}">☆ Save Idea</button></div>`;$("mo").classList.add("on")}
function confirmBox(m,fn){$("md").innerHTML=`<h3>${m}</h3><p class="sub">This cannot be undone.</p><div class="row" style="justify-content:flex-start"><button class="btn" id="yes">Yes, clear</button><button class="btn s" data-a="close">Cancel</button></div>`;$("mo").classList.add("on");$("yes").onclick=()=>{fn();$("mo").classList.remove("on")}}
document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b){if(e.target===$("mo"))$("mo").classList.remove("on");return}
 const a=b.dataset.a,x=find(b.dataset.id);
 if(a==="close")$("mo").classList.remove("on");
 else if(a==="view"&&x)modal(x);
 else if(a==="copy"&&x)copy(txt(x));
 else if(a==="copyr"&&x)copy(rtxt(x));
 else if(a==="save"&&x){const i=saved.findIndex(s=>s.id===x.id);if(i>=0){saved.splice(i,1);toast("Removed from saved")}else{saved.unshift(x);toast("Idea saved")}S("ia_saved",saved);renderAll();if($("mo").classList.contains("on"))$("mo").classList.remove("on")}});
$("cs").onclick=()=>saved.length?confirmBox("Clear all saved ideas?",()=>{saved=[];S("ia_saved",saved);renderAll();toast("Saved ideas cleared")}):toast("Nothing to clear");
$("ch").onclick=()=>hist.length?confirmBox("Clear generation history?",()=>{hist=[];S("ia_hist",hist);renderAll();toast("History cleared")}):toast("Nothing to clear");
$("mb").onclick=()=>$("lk").classList.toggle("on");$("lk").onclick=()=>$("lk").classList.remove("on");
document.addEventListener("keydown",e=>{if(e.key==="Escape")$("mo").classList.remove("on")});
renderAll();

const $ = (s, scope=document) => scope.querySelector(s);
const $$ = (s, scope=document) => [...scope.querySelectorAll(s)];
const page = location.pathname.replace(/^\/techtruckers(?=\/|$)/,'').split('/').filter(Boolean).filter(s=>s!=='index.html').pop() || 'home';
const icon = (name,size=20) => `<svg class="icon" width="${size}" height="${size}" aria-hidden="true"><use href="/techtruckers/assets/icons.svg#${name}"></use></svg>`;
const brand = '<a class="brand" href="/techtruckers/" aria-label="TechTruckers home"><img src="/techtruckers/assets/logo.png" alt="TechTruckers" width="1095" height="155"></a>';
const contact = '<a href="tel:+18002017010">+1 800-201-7010</a>';
const mail = '<a href="mailto:info@bigwings.us">info@bigwings.us</a>';
const login = '<a class="login" href="https://etruckingsystem.com/" target="_blank" rel="noopener">Log in</a>';
const policies = '<a href="https://techtruckers.com/privacy-policy" target="_blank" rel="noopener">Privacy Policy</a><a href="https://techtruckers.com/terms-of-use" target="_blank" rel="noopener">Terms of Use</a>';
const routes = {home:"Home",solutions:"Solutions",tms:"TMS","driver-app":"Driver App",about:"About"};
const product = page==='tms'?'TMS':page==='driver-app'?'Driver App':'';
const cta = (title='Request a demo',value=product) => `<a class="btn primary" href="${page==='home'?'#contact':'/techtruckers/request-demo/'}${value?'?interest='+encodeURIComponent(value):''}">${title}</a>`;
const link = (href,title)=>`<a class="link" href="${href}">${title}${icon('ChevronRight',17)}</a>`;
const label = t=>`<div class="kicker">${t}</div>`;
const help = '<button class="link" data-action="help">Help & support</button>';
const tasks=[
 ['Route','Dispatch and load coordination','Assign loads, plan driver schedules and track each trip from pickup to delivery.','/techtruckers/tms/#dispatch','View TMS dispatch','yard'],
 ['MessagesSquare','Driver coordination','Send assignments to drivers and keep trip updates, calls and messages together.','/techtruckers/driver-app/#workflow','View driver workflow','driver'],
 ['Truck','Fleet oversight','Check vehicle status, inspection records and maintenance reminders before assigning a truck.','/techtruckers/tms/#fleet','View fleet management','yard'],
 ['ReceiptText','Trip accounting','Match fuel costs and receipts to each trip, then review invoices and driver settlements.','/techtruckers/tms/#accounting','View TMS accounting','finance']
];
const navigation = (mobile=false)=>Object.entries(routes).map(([k,t])=>{
 const a=`<a href="/techtruckers/${k==='home'?'':k+'/'}" ${page===k?'aria-current="page"':''}>${t}</a>`;
 return k==='solutions'&&!mobile?`<div class="navgroup">${a}<button class="disclose" aria-label="Solutions menu" aria-expanded="false" aria-controls="solutionsmenu">${icon('ChevronDown',16)}</button><div id="solutionsmenu" hidden>${tasks.map(([i,n,,,],j)=>`<a href="${tasks[j][3]}">${icon(i)}${n}</a>`).join('')}${link('/techtruckers/solutions/','All solutions')}</div></div>`:a;
}).join('');
$('#header').innerHTML=`<div class="wrap topbar">${brand}<nav class="mainNav" aria-label="Main">${navigation()}</nav><div class="hdrActions">${login}${page==='request-demo'?help:cta()}</div><button class="menuBtn" data-action="menu" aria-haspopup="dialog">Menu ${icon('Menu',23)}</button></div>`;
$('#footer').innerHTML=`<div class="wrap"><div class="footergrid"><div>${brand}<p>Fleet management software <br>by Big Wings LLC</p></div><div><h3>Products</h3><a href="/techtruckers/tms/">TMS</a><a href="/techtruckers/driver-app/">Driver App</a><a href="/techtruckers/solutions/">Solutions</a></div><div><h3>Company</h3><a href="/techtruckers/about/">About</a><a href="/techtruckers/request-demo/">Request a demo</a>${login}</div><div><h3>Sales & support</h3>${contact}${mail}${help}</div></div><div class="legal"><span>© ${new Date().getFullYear()} TechTruckers</span>${policies}</div></div>`;
const closeBtn = `<button class="close" data-action="close" aria-label="Close">${icon('X',24)}</button>`;
const questions = items=>`<div class="qa">${items.map(([title,answer])=>`<details><summary>${title}${icon('Plus',22)}</summary><div>${answer}</div></details>`).join('')}</div>`;
const features=[
 ['eld','ELD logs','Clock3','Electronic logging device (ELD) compliance','Check drive time, duty status and upcoming breaks on one screen. Drivers can review their daily logs before submitting them.'],
 ['assign','Dispatch','Radio','Dispatch updates','Send an assignment directly to the Driver App. Drivers can review pickup and delivery details, then accept the load from their phone.'],
 ['weather','Weather','CloudSun','Real-time weather alerts','Check conditions along the route and share a revised plan with dispatch when weather affects a delivery.'],
 ['chat','Team chat','MessagesSquare','In-app chat with dispatch','Keep trip questions and instructions in the Driver App. Drivers can check messages at a stop and confirm changes with dispatch.'],
 ['sheet','Trip sheets','FileText','Digital trip sheets','Record stops, mileage and trip activity in one place. The office can review each trip without collecting paper sheets.'],
 ['hours','HOS alerts','Bell','Hours of Service alerts','Review remaining hours and upcoming limits before the next leg of a trip. Drivers and dispatch can plan breaks around the available time.']
];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const playingIcon=paused=>`<svg width="20" height="20" class="icon" viewBox="0 0 24 24" aria-hidden="true">${paused?'<path d="M6 4v16l13-8z"/>':'<path d="M8 5v14M16 5v14" stroke-width="3"/>'}</svg>`;
const road=(id,d)=>`<path id="${id}" d="${d}" fill="none"/><use href="#${id}" class="trace" fill="none"/>`;
const routesArt=(id)=>`<svg aria-hidden="true" class="routesArt" viewBox="0 0 900 700" fill="none" preserveAspectRatio="none">
${road(id+'a','M-10 350 C100 330 130 124 305 124 S556 230 680 100 Q765 14 930 62')}
${road(id+'b','M30 721 Q92 583 246 592 C530 594 627 681 760 507 S890 432 940 390')}
<g class="nodes">${[[305,124],[680,100],[246,592],[760,507]].map(([x,y])=>`<g transform="translate(${x},${y})"><circle r="15" opacity=".16"/><circle r="7" stroke-width="3"/></g>`).join('')}</g></svg>`;
const band=(heading='See how TechTruckers fits your fleet',button='Request a demo')=>`<section class="end">${routesArt('end')}<div class="wrap"><h2>${heading}</h2><div>${cta(button)}<p>Prefer to talk? ${contact}</p></div></div></section>`;
function laptop(){
return `<div class="hardware" role="img" aria-label="Illustrative TMS dashboard and Driver App showing the same load from Sacramento to San Francisco">
<div class="notebook"><div class="screen"><div class="appBar"><img alt="" src="/techtruckers/assets/logo.png"><span>${icon('Bell')}<b>JD</b></span></div>
<div class="apprail">${['LayoutDashboard','Route','Users','FileText','Wallet','ChartNoAxesCombined','SlidersHorizontal'].map(v=>icon(v)).join('')}</div>
<div class="appbody"><div class="appTitle">Fleet overview <span>${icon('CalendarDays')} Today ${icon('ChevronDown')}</span></div>
<div class="stats">${[['Box','Total loads','128'],['Navigation','In transit','84'],['CircleCheck','Delivered','44']].map(([ic,name,value])=>`<div>${icon(ic)}<span>${name}<strong>${value}</strong></span></div>`).join('')}</div>
<div class="routeMap"><div class="live">Live tracking</div>
<svg viewBox="0 0 500 175" preserveAspectRatio="none">
<path d="M91 134 L135 116 155 123 206 117 229 87 271 82 292 63 346 63 369 39" id="shipment" fill="none" stroke="#1559ef" stroke-width="4"/>

<circle cx="91" cy="134" r="7" fill="#1159ef" stroke="white" stroke-width="3"/><circle cx="369" cy="39" r="7" fill="#1159ef" stroke="white" stroke-width="3"/>
<g class="traveller"><circle r="23" fill="#1564ff" opacity=".2"/><circle r="13" fill="#155df7" stroke="white" stroke-width="2.5"/><path fill="white" transform="rotate(180)" d="M-7 0L6 -6 0 7 -1 1Z"/></g></svg>
<span>San Francisco</span><span>Sacramento</span></div>
<div class="loads"><strong>Recent loads</strong>${[['Load ID','Origin','Destination','Status'],['#1001','Sacramento, CA','San Francisco, CA','In transit'],['#1002','Austin, TX','Dallas, TX','Delivered']].map(row=>`<div>${row.map(t=>`<span>${t}</span>`).join('')}</div>`).join('')}</div></div></div></div>
<div class="handset"><div class="mobileHead">9:41 <i></i> ▮▮▮</div><div class="phoneTitle">${icon('Menu')}My trips ${icon('Bell')}</div><div class="phoneLoad"><span>Current trip</span><strong>Load #1001</strong><small>In transit</small></div>
<div class="phoneStops"><div>Pickup<strong>Sacramento, CA</strong>08:30 AM</div><div>Delivery<strong>San Francisco, CA</strong>11:15 AM</div></div>
<div class="phoneCTA">${icon('Navigation')} View route</div><div class="phoneNav">${['LayoutDashboard','Route','MessagesSquare','UserRound'].map(i=>icon(i)).join('')}</div></div></div>`
}
function vignette(i){
 return `<div class="photo art${i}" aria-hidden="true">${[
 `<div class="mini tripMini"><strong>Load #1001</strong><span class="status">In transit</span><div class="tripline"><span>Pickup</span><span class="track"><i></i></span><span>Delivery</span></div></div>`,
 `<div class="bubbles"><span>${icon('MessagesSquare',17)}Pickup confirmed</span><span>On my way ${icon('CheckCheck',17)}</span></div>`,
 `<div class="mini financeMini"><strong>Trip expenses</strong>${icon('ChartNoAxesCombined')}<div>${[38,54,48,66,53,81,76,99,85,100].map(n=>`<i style="height:${n}%"></i>`).join('')}</div></div>`
 ][i]}</div>`;
}
function featureShowcase(){
 return `<section class="wrap section showcase" id="features" aria-label="Driver App features" aria-roledescription="carousel">
 ${label('Featured tools')}<div class="titleRow"><h2>Inside the Driver App</h2><button class="motion" id="rotation"></button></div>
 <div class="tabs" role="group" aria-label="Choose a feature">${features.map(([,name,ic],i)=>`<button aria-pressed="${i===0}">${icon(ic)}${name}<i></i></button>`).join('')}</div>
 <div class="showcaseBody"><button class="featureVisual" aria-label="Enlarge feature image">${features.map(([file,,,title],i)=>`<img loading="lazy" src="/techtruckers/assets/${file}.webp" alt="${title}" class="${i===0?'active':''}" aria-hidden="${i!==0}">`).join('')}<span class="expand">${icon('Maximize2')}</span></button>
 <div class="showcaseCopy"><div id="currentFeature"></div>${link('/techtruckers/driver-app/','Explore the Driver App')}</div></div></section>`;
}
const steps=[
 ['Dispatch assigns a load','The dispatcher selects a driver and vehicle, then shares pickup and delivery details.','Monitor','platform'],
 ['The driver receives the trip','The driver reviews the assignment, stops and trip sheet in the Driver App.','Smartphone','assign'],
 ['The office reviews progress','Dispatch checks load status, delivery records and costs as the trip progresses.','ClipboardCheck','access']
];
function walkthrough(){return `<section class="soft walkthrough" id="how-it-works"><div class="pin"><div class="wrap split flow"><div>${label('How it works')}<h2>From dispatch to delivery</h2>
<div class="steps">${steps.map(([s,d,ic],i)=>`<button class="step" aria-pressed="${i===0}" data-step="${i}"><span>${icon(ic,22)}</span><span><strong>${s}</strong><span>${d}</span></span></button>`).join('')}</div></div>
<div id="stepView"><div class="reel">${steps.map(([s,,,file],i)=>`<div class="frame"><img loading="lazy" alt="${s}" aria-hidden="${i!==0}" src="/techtruckers/assets/${file}.${file==='assign'?'webp':'png'}"></div>`).join('')}</div>
<button class="zoomStep" aria-label="Enlarge dispatch screen" data-action="platform"><span class="expand">${icon('Maximize2')}</span></button></div></div></div></section>`}

const homeCards = [['Coordinate dispatch','Assign loads and track progress from pickup to delivery.'],['Keep teams connected','Share trip details and updates between drivers and dispatch.'],['Manage trip finances','Review expenses, invoices and settlements for each trip.']];
const jobCards=(all=false)=>`<div class="jobgrid ${all?'all':''}">${(all?tasks:[tasks[0],tasks[1],tasks[3]]).map(([ic,title,info,url,action,pic],i)=>`<a class="job reveal" href="${url}">${all?'':vignette(i)}<div class="jobContent"><span class="tile">${icon(ic,24)}</span><h3>${all?title:homeCards[i][0]}</h3><p>${all?info:homeCards[i][1]}</p><span class="link">${all?action:'Explore solution'} ${icon('ChevronRight',16)}</span></div></a>`).join('')}</div>`;
const preview = (view='platform',action='Enlarge product view')=>`<button class="capture ${view}" data-action="${view}" aria-label="${action}"><img src="/techtruckers/assets/${view}.${view==='load'?'webp':'png'}" alt="${view==='mobile'?'Driver App assignment with pickup and drop-off details':view==='load'?'Dispatch board with status, pickup and delivery times':view==='dispatch'?'Dispatch board with trip details open':'TechTruckers on desktop, tablet and phone'}" loading="lazy"><span class="expand">${icon('Maximize2',19)}</span></button>`;
function home(){return `
<section class="hero"><div class="wrap">
<div class="heroText">${label('For carriers & logistics teams')}
<h1><span>One workspace.</span> <span>Your fleet,</span> <em>connected.</em></h1>
<p>Coordinate dispatch, drivers and trip finances with a transportation management system (TMS) and a connected Driver App.</p>
<div class="actions">${cta()}<a class="btn secondary" href="/techtruckers/tms/">Explore the TMS</a></div>
</div><div class="productStage">${routesArt("hero")}${laptop()}</div></div></section>
<aside class="byline"><div class="wrap"><span class="wings"><img alt="" src="/techtruckers/assets/big-wings.webp" width="574" height="122"></span><strong>Built by Big Wings LLC</strong><span class="bytext">Trucking experience behind the TMS and Driver App.</span>${link('/techtruckers/about/','About the company')}</div></aside>
<section class="wrap section start"><div class="titleRow"><h2>Start with the work you need to do</h2>${link('/techtruckers/solutions/','All solutions')}</div>${jobCards()}</section>
${walkthrough()}${featureShowcase()}
<section class="wrap section faq"><h2>Questions before your demo</h2>${questions([
 ['Is the Driver App available for my team?',`<p>TechTruckers is listed on the App Store and Google Play. Your carrier can confirm account access and setup for your fleet.</p>${link('/techtruckers/driver-app/#access','See app access options')}`],
 ['How do pricing and trial access work?',`<p>Ask the team about pricing for your fleet size and whether a trial is available. Requesting a demo doesn’t start a subscription.</p>${link('/techtruckers/request-demo/','Discuss pricing')}`],
 ['What do we need to get started?','<p>For a demo, share your name, email, phone number and company. It helps to have an example trip in mind, along with any tools or devices you want to keep using. Fleet details are optional.</p>']
])}</section>${band('Ready to see your workflow in action?')}${inlineDemo()}`}
function solutions(){return `<section class="intro wrap solutionintro"><div>${label('Solutions')}<h1>What do you need<br>to <em>manage?</em></h1><p>Find the part of your operation you want to improve and see how the TMS and Driver App support it.</p></div><img class="solutionspic" src="/techtruckers/assets/driver.webp" alt="Driver reviewing a trip on a phone beside a parked truck"></section><section class="wrap below">${jobCards(true)}</section>${band('Need several of these?')}`}
const modules=[
 ['fleet','Truck','Fleet & driver records','Keep drivers, vehicles and schedules together.','Check vehicle locations and availability before planning a load. Review inspections, maintenance reminders and driver documents alongside schedules.'],
 ['accounting','ReceiptText','Trip accounting','Follow the money from fuel receipt to settlement.','Review fuel and other trip expenses, match invoices to a load and check deductions before settling driver pay.'],
 ['access','Users','Access & reporting','Give each team member the right view of the operation.','Set roles for dispatch, drivers and administrators. Use the dashboard and reports to review trips, vehicle activity and costs.'],
 ['documents','FileCheck2','Documents & compliance','Organize records and check upcoming expirations.','Review trip documents, inspection records and expiry reminders. Confirm electronic logging device (ELD) compatibility and Hours of Service (HOS) requirements with the team.']
];
const sections=[['overview','Overview'],['dispatch','Dispatch'],['fleet','Fleet & drivers'],['accounting','Accounting'],['access','Access & reports'],['documents','Documents']];
const anchors=sections.map(([id,t])=>`<a href="#${id}">${t}</a>`).join('');
function tms(){return `<section class="wrap intro tmsintro" id="overview"><div>${label('TechTruckers TMS')}<h1>Transportation<br><em>Management System</em></h1><p>Plan loads, manage fleet records and review trip finances from one workspace.</p>${cta('Request a TMS demo')}</div>${preview('platform','See TechTruckers across devices')}</section>
<nav class="sublinks" aria-label="TMS sections"><div class="wrap"><div>${anchors}</div><details><summary>On this page ${icon('ChevronDown')}</summary>${anchors}</details></div></nav>
<section id="dispatch" class="wrap split section feature"><div>${preview('dispatch','Enlarge dispatch board')}</div><div>${label('Dispatch and scheduling')}<h2>Plan and track loads with your team</h2><p>Start with an available truck and driver. Follow the assignment through to delivery on the dispatch board.</p>
${checklist(['Assign loads and check trip status','Plan driver schedules and vehicle availability','Call or message drivers about a trip'])}<button class="link" data-action="dispatch">${icon('Maximize2',17)} Enlarge dispatch board</button></div></section>
<section class="section soft"><div class="wrap"><h2>Fleet, records and finances</h2><div class="modules">${modules.map(([id,ic,n,d,more])=>`<details id="${id}"><summary><span class="tile">${icon(ic,24)}</span><span><strong>${n}</strong><span>${d}</span></span>${icon('Plus')}</summary><p>${more}</p><button class="link" data-action="${id}">View product image ${icon('Maximize2',16)}</button></details>`).join('')}</div></div></section>
<section class="wrap section"><h2>Before you choose a platform</h2>${three([['FolderCheck','Setup & migration','Which dispatch records can you import, and who will help move them?'],['Blocks','Integrations & devices','Which tools and logging devices will you need to connect?'],['Headset','Support & access','Who should have access to each module, and how will your team get help?']])}</section>${band('Discuss your setup with the team','Request a TMS demo')}`}
function checklist(arr){return '<ul class="checks">'+arr.map(s=>`<li>${icon('CircleCheck',20)}${s}</li>`).join('')+'</ul>'}
function three(arr){return `<div class="three">${arr.map(([i,n,d])=>`<div class="reveal">${icon(i,30)}<h3>${n}</h3><p>${d}</p></div>`).join('')}</div>`}
function driver(){return `<section class="wrap split intro"><div>${label('Driver App')}<h1>Keep drivers <em>connected</em> to the trip</h1><p>Receive assignments, record trip activity and stay in touch with dispatch.</p><p class="note">Available on iOS and Android. Check with your carrier for account access.</p><div class="actions">${cta('Request app details')}${link('#workflow','See the workflow')}</div></div><div class="driverVisual">${preview('mobile','Enlarge driver assignment')}</div></section>
<section class="soft section" id="workflow"><div class="wrap"><h2>At every stage of a trip</h2>${three([['ClipboardList','Before pickup','Check pickup and delivery details, vehicle information and pre-trip records.'],['Route','On the road','When parked, review the route and weather alerts, update trip sheets or call dispatch.'],['PackageCheck','After delivery','Upload proof of delivery and receipts, then check the earnings breakdown and settlement.']])}</div></section>
<section class="wrap section faq" id="access"><h2>App access and requirements</h2><div><p>Choose your store to check compatibility and install the app. For help signing in, contact your fleet administrator.</p>
<div class="storeBadges"><a href="https://apps.apple.com/us/app/techtruckers/id6714475526" target="_blank" rel="noopener"><img src="/techtruckers/assets/app-store.svg" width="120" height="40" alt="Download on the App Store"></a><a class="googleBadge" href="https://play.google.com/store/apps/details?id=com.techtruckers" target="_blank" rel="noopener"><img src="/techtruckers/assets/google-play.png" width="646" height="250" alt="Get it on Google Play"></a></div>${questions([['How do ELD and HOS features work?','<p>Drivers can review duty status and Hours of Service (HOS) logs. Ask the team which electronic logging devices (ELDs) and configurations work with your operation.</p>'],['What if I don’t have a fleet account?',`<p>Contact your dispatcher if your carrier already uses TechTruckers. For a new fleet, ask about onboarding and access.</p>${link('/techtruckers/request-demo/?interest=Driver%20App','Request app details')}`]])}</div></section>${band('See the Driver App with your team','Request app details')}`}
function about(){return `<section class="wrap intro split"><div>${label('About TechTruckers')}<h1>Software built around <em>carrier operations</em></h1><p>Big Wings LLC developed TechTruckers to connect the dispatch office with the people moving freight.</p></div><img class="aboutpic" src="/techtruckers/assets/yard.webp" alt="Overhead view of tractors and trailers at a freight terminal"></section>
<section class="soft section"><div class="wrap story"><h2>Why this platform exists</h2><div><p>One trip can involve a dispatcher assigning a truck, a driver sharing a delivery receipt and an administrator settling the costs. When each person uses a different tool, the next person has to piece the trip back together.</p><p>TechTruckers brings assignments, conversations, documents and finances into one connected workflow. The TMS serves the office, and the Driver App keeps the trip record close to the driver.</p><div class="actions">${link('/techtruckers/tms/','Explore the TMS')}${link('/techtruckers/driver-app/','Explore the Driver App')}</div></div></div></section>${band('Talk through your daily operations')}`}
const fieldInfo={
 fullName:['Full name','name','text','Enter your full name.'],
 email:['Email address','email','email','Enter a complete email address.'],
 company:['Company name','organization','text','Enter your company name.'],
 phone:['Phone number','tel','tel','Enter a phone number with 6 to 15 digits.'],
 dot:['USDOT number','off','text','Enter your company identifier using digits only.'],
 trucks:['Truck count','off','text','Enter a whole number of trucks, zero or higher.'],
 trailers:['Trailer count','off','text','Enter a whole number of trailers, zero or higher.']
};
const required=page==='home'?['first','last','email','phone','company']:['fullName','email','company'];
if(page==='home'){
 delete fieldInfo.fullName;
 fieldInfo.first=['First name','given-name','text','Enter your first name.'];
 fieldInfo.last=['Last name','family-name','text','Enter your last name.'];
}
function field(key){
 const [lab,auto,type]=fieldInfo[key];
 const fleet=['dot','trucks','trailers'].includes(key);
 return `<div class="field"><label for="${key}">${lab} ${required.includes(key)?'<span aria-hidden="true">*</span>':'<small>(optional)</small>'}</label><input id="${key}" name="${key}" type="${type}" autocomplete="${auto}" ${required.includes(key)?'required':''} ${fleet?'inputmode="numeric"':''} maxlength="${fleet?15:120}" aria-describedby="${key}Error${key==='dot'?' dotHint':''}" ${key==='phone'?'placeholder="Phone number"':''}>${key==='dot'?'<small id="dotHint">Your company’s US Department of Transportation identifier, if applicable.</small>':''}<span class="error" id="${key}Error"></span></div>`;
}
const reviewPanel=`<section id="review" hidden><h2 tabindex="-1">Your request is ready</h2><p>Send the draft to info@bigwings.us from your email app. Nothing has been sent yet.</p><dl></dl><a class="btn primary" id="send">${icon('Mail')} Open email app</a><button id="edit" class="btn secondary">Edit details</button><p class="fine">Email app didn’t open? Copy your request and send it to ${mail}.</p><button class="link" id="copy">${icon('Copy')} Copy request</button><div role="status" id="copyStatus"></div><textarea id="fallback" aria-label="Request text" readonly hidden></textarea></section>`;
function inlineDemo(){
 const fields=['first','last','email','phone','company','dot','trucks','trailers'];
 const countries=[['US','+1','🇺🇸'],['CA','+1','🇨🇦'],['MX','+52','🇲🇽'],['GB','+44','🇬🇧'],['IN','+91','🇮🇳'],['AU','+61','🇦🇺'],['Other','','Intl.']];
 const country=`<select id="country" aria-label="Country calling code">${countries.map(([name,code,flag])=>`<option value="${code}" aria-label="${name} ${code}">${flag} ${code}</option>`).join('')}</select>`;
 return `<section class="section wrap connect" id="contact"><div>${label('Contact us')}<h2>Let’s connect and transform <em>your business.</em></h2><p>Book a personalized demo. Show us how you manage trips today, and we’ll walk you through dispatch, driver updates and accounting for your fleet.</p><div class="contactLinks">${icon('Phone')}${contact}${icon('Mail')}${mail}</div></div>
 <div><form id="demoForm" novalidate><div id="issues" class="issues" tabindex="-1" role="alert" hidden></div>
 <div class="fieldGrid">${fields.map(k=>k==='phone'?field(k).replace('<input','<div class="phoneRow">'+country+'<input').replace('<span class="error" id','</div><span class="error" id'):field(k)).join('')}</div>
 <p class="fine">Review your details and send the request from your email app. By sending, you agree to our ${policies.replace('</a><a','</a> and <a')}. You can unsubscribe from marketing emails at any time.</p>
 <button class="btn primary" type="submit">Schedule a demo ${icon('ChevronRight',18)}</button></form>${reviewPanel}</div></section>`;
}
function demo(){return `<div class="request"><section class="wrap demoGrid"><div class="demoIntro">${label('Product walkthrough')}<h1>Request a <em>demo</em></h1><p>Show us how your team handles a typical trip. We’ll walk through the parts of TechTruckers that fit your operation.</p>
<h3>What you can discuss</h3>${checklist(['Your dispatch and driver workflow','TMS features and Driver App access','Setup, pricing and trial options'])}
<div class="asideInfo"><p>Prefer to call? ${contact}</p><p>Already using TechTruckers?</p><div class="actions">${login}${help}</div></div></div>
<div class="formcard"><form id="demoForm" novalidate><div id="issues" class="issues" tabindex="-1" role="alert" hidden></div><p class="required">* Required fields</p>${Object.keys(fieldInfo).slice(0,4).map(field).join('')}
<details id="fleetFields"><summary>Add fleet details (optional) ${icon('Plus')}</summary>${field('dot')}<div class="counts">${field('trucks')}${field('trailers')}</div></details>
<fieldset><legend>Product interest <small>(optional)</small></legend><div class="radioRow">${['TMS','Driver App','Both'].map(v=>`<label><input type="radio" name="interest" value="${v}" ${new URLSearchParams(location.search).get('interest')===v?'checked':''}>${v}</label>`).join('')}</div><button type="button" class="link" id="clear" hidden>Clear selection</button></fieldset>
<p class="fine">Review your request, then send it from your email app to arrange a time. No meeting is booked here.</p><div class="policy">${policies}</div><button class="btn primary" type="submit">Review demo request</button></form>
${reviewPanel}
</div></section></div>`}
function setupForm(){
 const form=$('#demoForm'), review=$('#review'), summary=$('#issues');
 const phoneValue=v=>{
   const prefix=$('#country')?.value;
   if(!prefix||v.startsWith('+'))return v;
   if(prefix==='+1'&&/^1\d{10}$/.test(v.replace(/\D/g,'')))return '+'+v;
   return prefix+' '+v;
 };
 const values=()=>Array.from(new FormData(form)).map(([k,v])=>[fieldInfo[k]?.[0]||'Product interest',k==='phone'?phoneValue(v.trim()):v.trim()]).filter(([,v])=>v);
 const clearState=()=>$('#clear').hidden=!form.elements.interest.value;
 if($('#clear')){clearState();form.onchange=clearState;$('#clear').onclick=()=>{for(const input of form.elements.interest)input.checked=false;clearState();form.elements.interest[0].focus()};}
 if($('#country'))$('#country').onchange=()=>form.elements.phone.placeholder=$('#country').value?'Phone number':'+ country code and number';
 function validate(k){
  const el=form.elements[k],v=el.value.trim();
  const bad=(!v&&required.includes(k))||(v&&(k==='email'?el.validity.typeMismatch||!/^\S+@[^\s@]+\.[^\s@]+$/.test(v):k==='phone'?!/^\+?[0-9() .-]+$/.test(v)||!/^\d{6,15}$/.test(v.replace(/\D/g,''))||phoneValue(v).replace(/\D/g,'').length>15||($('#country')?.value===''&&!v.startsWith('+')):['dot','trucks','trailers'].includes(k)?!/^\d+$/.test(v):false));
  el.setAttribute('aria-invalid',String(!!bad));$('#'+k+'Error').textContent=bad?fieldInfo[k][3]:'';
  return !!bad
 }
 function updateSummary(){
  const errors=Object.keys(fieldInfo).filter(k=>form.elements[k].getAttribute('aria-invalid')==='true').sort((a,b)=>form.elements[a].compareDocumentPosition(form.elements[b])&4?-1:1);
  summary.hidden=!errors.length;
  summary.innerHTML=`<strong>Please check ${errors.length} field${errors.length===1?'':'s'}</strong>`+errors.map(k=>`<button type="button" data-field="${k}">${fieldInfo[k][0]}</button>`).join('');
  return errors.length;
 }
 summary.onclick=e=>{const k=e.target.dataset.field;if(k){if(form.elements[k].closest('details'))$('#fleetFields').open=true;form.elements[k].focus()}};
 Object.keys(fieldInfo).forEach(k=>form.elements[k].onblur=(event)=>{if(event.relatedTarget?.closest("button,summary,label,a"))return;validate(k);if(!summary.hidden)updateSummary()});
 let draft='';
 form.onsubmit=async e=>{
  e.preventDefault();Object.keys(fieldInfo).forEach(validate);
  if(updateSummary()){summary.focus();return}
  const submit=$('[type="submit"]',form);if(submit.disabled)return;
  const original=submit.innerHTML;submit.disabled=true;submit.textContent='Preparing request…';form.setAttribute('aria-busy','true');
  try{
   const list=values();const dl=$('dl',review);dl.replaceChildren();
   for(const [k,v] of list){const a=document.createElement('dt'),b=document.createElement('dd');a.textContent=k;b.textContent=v;dl.append(a,b)}
   draft='Hello TechTruckers,\n\nI’d like to arrange a product walkthrough for my team.\n\n'+list.map(([k,v])=>k+': '+v).join('\n')+'\n\nPlease contact me to arrange a time. Thank you.';
   $('#send').href='mailto:info@bigwings.us?subject=TechTruckers%20demo%20request&body='+encodeURIComponent(draft);
   $('#copyStatus').textContent='';$('#fallback').hidden=true;
   form.hidden=true;review.hidden=false;$('h2',review).focus();review.scrollIntoView({block:'start',behavior:'instant'});
  }catch{summary.hidden=false;summary.textContent='We couldn’t prepare your request. Your details are still here. Try again or contact sales.';summary.focus()}
  finally{submit.disabled=false;submit.innerHTML=original;form.removeAttribute('aria-busy')}
 };
 $('#edit').onclick=()=>{review.hidden=true;form.hidden=false;$('input',form).focus()};
 $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(draft);$('#copyStatus').textContent='Copied to clipboard.'}catch{const f=$('#fallback');f.hidden=false;f.value=draft;f.focus();f.select();$('#copyStatus').textContent='Select and copy your request below.'}};
}
const pages={home,solutions,tms,'driver-app':driver,about,'request-demo':demo};
if(page!=='home')document.title=(routes[page]||'Request a demo')+' | TechTruckers';
$('#content').innerHTML=(pages[page]||home)();
if($('#demoForm'))setupForm();
const dialog=$('#dialog'),toggle=$('.disclose'),menu=$('#solutionsmenu');
function dropdown(open){toggle.setAttribute('aria-expanded',String(open));menu.hidden=!open}
toggle.onclick=()=>dropdown(menu.hidden);
document.addEventListener('click',e=>{if(!e.target.closest('.navgroup'))dropdown(false)});
document.addEventListener('focusin',e=>{if(!e.target.closest('.navgroup'))dropdown(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){dropdown(false);toggle.focus()}});
const views={
 load:['Dispatch board','This example shows load #1001 on its way from Florida to California. The vehicle and driver appear on the right.'],
 platform:['TMS and Driver App','The office tracks loads on the dispatch board. Drivers check their assignments and route on a mobile device.'],
 dispatch:['Dispatch board','Select a load to review the assignment, its status and driver information.'],
 mobile:['Driver assignment','Upcoming loads show pickup and delivery details for the driver to review before departure.'],
 fleet:['Fleet and vehicle details','Review a vehicle and its assigned load alongside route information.'],
 accounting:['Trip accounting','Review invoice status and expenses for a selected trip.'],
 access:['Operations dashboard','Compare the status of loads, vehicles, drivers and trailers.'],
 documents:['Compliance records','Review driver duty status and remaining hours with your team.']
};
for(const [file,,,title,description] of features)views[file]=[title,description];
function helpContent(es=false){
 return `<div class="dialogtop"><h2 id="dialogtitle">${es?'Ayuda y soporte':'Help & support'}</h2>${closeBtn}</div><div class="support" lang="${es?'es':'en'}"><p>${es?'¿Qué quieres hacer?':'How can we help?'}</p>${link('/techtruckers/tms/',es?'Explorar el TMS':'Explore the TMS')}${link('/techtruckers/request-demo/',es?'Solicitar una demostración':'Request a demo')}<hr><h3>${es?'Contactar con soporte':'Contact support'}</h3>${contact}${mail}<button class="link" data-action="${es?'help':'es'}">${icon('Globe',17)} ${es?'English':'Español'}</button></div>`;
}
let previous;
function show(type){
 if(type==='close'){dialog.close();return}
 if(!dialog.open)previous=document.activeElement;
 dialog.className=type==='menu'?'navdialog':views[type]?'lightbox':'helpdialog';
 if(type==='menu')dialog.innerHTML=`<div class="dialogtop"><h2 id="dialogtitle">Menu</h2>${closeBtn}</div><nav>${navigation(true)}${cta()}${login}${help}</nav>`;
 else if(views[type]){const [title,desc]=views[type];dialog.innerHTML=`<div class="dialogtop"><h2 id="dialogtitle">${title}</h2>${closeBtn}</div><div class="zoomview"><img class="${type}" src="/techtruckers/assets/${type}.${type==='load'||features.some(f=>f[0]===type)?'webp':'png'}" alt="${title}"></div><p>${desc}</p><button class="link" data-action="zoom" aria-pressed="false">${icon('ZoomIn',18)}<span>Zoom in</span></button>`}
 else dialog.innerHTML=helpContent(type==='es');
 if(!dialog.open)dialog.showModal();$('.close',dialog).focus();
}
dialog.addEventListener('close',()=>previous?.focus({preventScroll:true}));
dialog.onclick=e=>{
 if(e.target.closest('a[href="#contact"]')){previous=null;dialog.close();return}
 if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}};
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-action]');
 if(a){const k=a.dataset.action;if(k==='zoom'){const zoom=$('.zoomview').classList.toggle('zoomed');a.setAttribute('aria-pressed',zoom);$('span',a).textContent=zoom?'Fit image':'Zoom in'}else show(k)}
 if(e.target.closest('.sublinks a'))$('.sublinks details').open=false;
});
function goToSection(initial=false){
 const t=document.getElementById(location.hash.slice(1));if(!t)return;
 if(t.matches('details'))t.open=true;
 t.tabIndex=-1;t.focus({preventScroll:true});t.scrollIntoView({behavior:initial?'instant':'auto',block:'start'});
}
window.addEventListener('hashchange',()=>goToSection());
if(location.hash)document.fonts.ready.then(()=>requestAnimationFrame(()=>goToSection(true)));
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.pathname===location.pathname&&a.hash&&a.hash===location.hash)goToSection()});
const scrollState=()=>$('#header').classList.toggle('scroll',scrollY>8);
addEventListener('scroll',scrollState,{passive:true});scrollState();
if('IntersectionObserver'in window){
 const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('arrive');observer.unobserve(e.target)}},{threshold:0.06});
 $$('.reveal').forEach(n=>observer.observe(n));
}

function setupWorkflow(){
 const section=$('.walkthrough'),pin=$('.pin'),buttons=$$('.step'),reel=$('.reel'),zoom=$('.zoomStep');
 let current=-1,sticky=false,frame;
 function select(i){
  if(i===current)return;
  current=i;
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
  $$('.reel img').forEach((img,j)=>img.setAttribute('aria-hidden',j!==i));
  reel.style.transform=`translateY(-${100*i}%)`;
  zoom.dataset.action=steps[i][3];zoom.setAttribute('aria-label','Enlarge image. '+steps[i][0]);
 }
 const header=()=>$('#header').offsetHeight;
 const distance=()=>section.offsetHeight-pin.offsetHeight;
 function update(){
  frame=null;
  if(!sticky)return;
  const progress=(header()-section.getBoundingClientRect().top)/distance();
  select(progress<.26?0:progress<.7?1:2);
 }
 function layout(){
  sticky=!reduced.matches&&pin.offsetHeight+header()<=innerHeight+3;
  section.classList.toggle('pinned',sticky);update();
 }
 select(0);layout();new ResizeObserver(layout).observe(pin);
 addEventListener('resize',layout);reduced.addEventListener('change',layout);
 addEventListener('scroll',()=>{if(sticky&&!frame)frame=requestAnimationFrame(update)},{passive:true});
 buttons.forEach((b,i)=>b.onclick=()=>{
   if(!sticky){select(i);return}
   const top=scrollY+section.getBoundingClientRect().top-header()+distance()*[.08,.49,.91][i];
   scrollTo({top,behavior:'instant'});select(i);
 });
}
function setupFeatures(){
 const box=$('.showcase'),tabs=$$('.tabs button'),photo=$('.featureVisual'),copy=$('#currentFeature'),control=$('#rotation');
 let current=0,paused=reduced.matches,elapsed=0,visible=false,last=0,hovering=false;
 const interval=8000;
 function change(i){
  elapsed=0;last=0;
  current=i;
  tabs.forEach((el,j)=>{el.setAttribute('aria-pressed',i===j);el.style.setProperty('--elapsed',0)});
  $$('img',photo).forEach((el,j)=>{el.classList.toggle('active',j===i);el.setAttribute('aria-hidden',i!==j)});
  const [file,,,title,description]=features[i];
  photo.dataset.action=file;photo.setAttribute('aria-label','Enlarge '+title);
  copy.innerHTML=`<div class="arrive"><h3>${title}</h3><p>${description}</p></div>`;
 }
 function pause(state){
  paused=state;last=0;control.innerHTML=playingIcon(state)+(state?'Play':'Pause');
  control.setAttribute('aria-label',state?'Play feature slideshow':'Pause feature slideshow');
  copy.setAttribute('aria-live',state?'polite':'off');
 }
 function tick(t){
  if(!visible)return;
  if(!paused&&!hovering&&!document.hidden&&!dialog.open&&!document.body.classList.contains('still')){
    if(last)elapsed+=Math.min(100,t-last);
    if(elapsed>=interval)change((current+1)%features.length);
    tabs[current].style.setProperty('--elapsed',elapsed/interval);
  }
  last=t;requestAnimationFrame(tick)
 }
 new IntersectionObserver(([entry])=>{
   if(entry.isIntersecting&&!visible){last=0;requestAnimationFrame(tick)}
   visible=entry.isIntersecting;
 },{threshold:.25}).observe(box);
 control.onclick=()=>{if(paused&&document.body.classList.contains('still'))toggleMotion();pause(!paused)};
 box.onfocusin=e=>{if(e.target!==control)pause(true)};
 for(const el of [$('.tabs')]){el.onpointerenter=e=>{if(e.pointerType==='mouse')hovering=true};el.onpointerleave=()=>hovering=false}
 tabs.forEach((button,i)=>{
  button.onclick=()=>{pause(true);change(i)};
  button.onkeydown=e=>{
   const next={ArrowLeft:(i+5)%6,ArrowRight:(i+1)%6,Home:0,End:5}[e.key];
   if(next!==undefined){e.preventDefault();tabs[next].focus();tabs[next].click()}
  };
 });
 document.addEventListener('stopmotion',()=>pause(true));pause(paused);change(0);reduced.addEventListener('change',()=>pause(reduced.matches));
}
function toggleMotion(){
 const stop=document.body.classList.toggle('still');
 if(stop)document.dispatchEvent(new Event('stopmotion'));
 $$('.motionToggle').forEach(btn=>{btn.innerHTML=playingIcon(stop);btn.setAttribute('aria-label',stop?'Play page animations':'Pause page animations');btn.title=btn.getAttribute('aria-label')});
}
if(!reduced.matches){
 for(const el of $$('.end,.hero')){
  const btn=document.createElement('button');btn.className='motionToggle';btn.onclick=toggleMotion;
  btn.innerHTML=playingIcon(false);btn.setAttribute('aria-label','Pause page animations');btn.title=btn.getAttribute('aria-label');el.append(btn);
 }
}
if(page==='home'){setupWorkflow();setupFeatures()}

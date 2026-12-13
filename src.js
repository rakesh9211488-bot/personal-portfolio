import projects from './data/projects.json';
import metadata from './data/github-metadata.json';
import {catalogOptions, matchingProjects, PROJECT_GROUPS, projectGroup} from './lib/project-catalog.js';
const escapeHTML=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const $=s=>document.querySelector(s);
const app=$('#app');
const email='rakesh9211488@gmail.com';
const linked='https://www.linkedin.com/in/rakesh-siripaka-b723511a1/';
const git='https://github.com/rakesh9211488-bot';
const cv='/assets/Rakesh_Siripaka_CV.pdf';
let audience='recruiter',filter='All',skill='All',query='';
const nav=[['Innovation','/#innovation'],['Projects','/projects'],['Skills','/expertise'],['Experience','/about'],['Contact','/contact']];
const GROUP_META={'AI Automation':'Workflow automation, local LLMs and LLM evaluation — built and tested hands-on.','IT & Change':'IT operations and change management: replacing manual processes without losing control.','Data & Research':'Empirical research with Python, MATLAB and R — methods, limits and results stated.','Digital Transformation':'Strategy, company and IoT projects connecting technology to business outcomes.'};
const groupId=g=>'group-'+g.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const groupedProjects=list=>PROJECT_GROUPS.map(g=>[g,list.filter(p=>projectGroup(p)===g)]).filter(([,items])=>items.length);
const DIAGRAMS={'careerorbit':['/assets/diagrams/careerorbit-pipeline.svg','CareerOrbit pipeline: Bundesagentur API to n8n, AI scoring, Supabase and dashboard with human approval'],'jarvis-personal-ai-os':['/assets/diagrams/jarvis-architecture.svg','Jarvis architecture: Open WebUI, Ollama local LLM, tools and search, voice prototype and testing'],'digital-intensity-score':['/assets/diagrams/digital-intensity-pipeline.svg','Digital Intensity pipeline: SEC 10-K filings in Python, Item 7 extraction, MATLAB indexer, diagnostics and regressions']};
function header(){const path=location.pathname.replace(/\/$/,'')||'/';return `<a class="skip" href="#main">Skip to content</a><header class="shell top"><a class="logo" href="/" aria-label="Rakesh Siripaka home">RS<span>.</span></a><nav id="nav" class="nav" aria-label="Main navigation">${nav.map(([n,p])=>`<a href="${p}"${(p==='/'?path==='/':path===p||path.startsWith(p+'/'))?' aria-current="page"':''}>${n}</a>`).join('')}<button id="cmd" class="btn btn-dark" aria-label="Open quick navigation search (Control or Command plus K)">Search ↗</button></nav><button class="menu" id="menu" aria-expanded="false" aria-controls="nav" aria-label="Open navigation menu">Menu ☰</button></header>`}
function footer(){return `<footer class="dark"><div class="shell footer"><span>© ${new Date().getFullYear()} Rakesh Siripaka. Built with intention.</span><span><a href="${linked}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a> &nbsp; · &nbsp; <a href="${git}" target="_blank" rel="noopener noreferrer">GitHub ↗</a> &nbsp; · &nbsp; <a href="mailto:${email}">Email ↗</a></span></div></footer>`}
function projectCard(p,i){
  const screenshotCount=(p.gallery||[]).length + (p.research?.figures||[]).length;
  return `<a class="project project-case-card" href="/projects/${p.slug}" aria-label="View ${p.title} case study">
    <div class="project-art ${i%2?'farming':'orbit'}">
      <img src="${p.image}" alt="${p.imageAlt||p.title+' project interface preview'}" loading="lazy">
      <span class="project-art-label">0${i+1} / ${projectGroup(p).toUpperCase()} · ${p.title}</span>
    </div>
    <div class="project-body">
      <div class="project-kicker"><span>${projectGroup(p)}</span><span class="project-badge">${p.badge||'Case study'}</span></div>
      <h3>${p.title}</h3>
      <p>${p.summary}</p>${p.metric?`<div class="project-metric"><strong>${p.metric}</strong><span>${p.outcome||''}</span></div>`:``}
      <div class="project-evidence"><span>${p.workLabel||'Contribution described'}</span>${screenshotCount?`<span>${screenshotCount} project ${screenshotCount===1?'image':'images'}</span>`:''}</div>
      <div class="project-foot"><span>${p.technologies.slice(0,3).join(' · ')}</span><span>VIEW CASE STUDY ↗</span></div>
    </div>
  </a>`
}
function home(){
  const best=projects.filter(p=>p.featured);
  return `<main id="main" class="home-page">
  <section class="hero"><div class="shell hero-grid"><div class="hero-copy"><span class="eyebrow">Rakesh Siripaka / Bremen, Germany</span><span class="hero-focus">AI Automation <span aria-hidden="true">×</span> IT Operations <span aria-hidden="true">×</span> Digital Transformation <span aria-hidden="true">×</span> Data</span><h1>Working Student for<br><span class="accent">AI automation, IT &amp;<br>digital transformation.</span></h1><p>M.A. Digitalization &amp; Transformation, Hochschule Bremen (grade 1.9, expected 09/2027). ~1 year IT administration + hands-on AI automation and data research. 20h/week, hybrid/remote Germany.</p><div class="actions"><a class="btn btn-light" href="mailto:${email}?subject=Working%20Student%20Opportunity">Hire / Contact me <span>↗</span></a><a class="btn btn-outline" href="${cv}" download>Download CV <span>↓</span></a><a class="btn btn-outline" href="#best-projects">Best projects <span>↓</span></a></div></div><figure class="hero-visual"><img src="/assets/diagrams/hero-workflow.svg" alt="Abstract AI workflow: data through n8n and APIs, AI scoring and Supabase to a dashboard, with human approval" /><figcaption><span>CareerOrbit</span><span>Jarvis</span><span>Digital Intensity</span><a href="#innovation">See how they work ↓</a></figcaption></figure></div><div class="shell hero-foot"><span>ENGLISH-SPEAKING · 20H/WEEK · HYBRID / REMOTE GERMANY</span><a class="hero-scroll-link" href="#best-projects">SCROLL TO BEST PROJECTS <span aria-hidden="true">↓</span></a></div></section>

  <section class="recruiter-scan" aria-label="Recruiter quick scan"><div class="shell"><div class="scan-head"><span class="eyebrow">Recruiter scan · 30 seconds</span><strong>Everything you need to decide the interview.</strong></div><div class="scan-grid">${[['Role','Working Student — AI Automation / IT / Data'],['Availability','20h/week · start-ready'],['Location','Bremen · hybrid / remote Germany'],['Languages','English fluent · German A2, improving toward B1'],['Education','M.A. Hochschule Bremen · grade 1.9 · 09/2027']].map(([a,b])=>`<div class="scan-item"><span>${a}</span><strong>${b}</strong></div>`).join('')}</div><div class="scan-skills" aria-label="Top skills">${['n8n','REST APIs','Microsoft 365','Intune','Active Directory','Python','MATLAB','R','Power BI','LLM evaluation'].map(x=>`<span>${x}</span>`).join('')}</div><div class="proof-strip" data-reveal aria-label="Proof points">${[['8','Tier 1 projects, honestly labelled'],['933','firms in co-authored data research'],['26,124','firm-years analysed (Python/MATLAB)'],['~1 year','IT system administration'],['1.9','current M.A. average grade']].map(([a,b])=>`<div><strong>${a}</strong><span>${b}</span></div>`).join('')}</div></div></section>

  <section class="section shell section-tight" id="why-hire" data-reveal><div class="section-head"><div><span class="eyebrow">01 / Why hire me</span><h2>Three reasons,<br><em class="palette">in ten seconds.</em></h2></div></div><div class="why-grid">${[['Builds, not just studies','Working prototypes: CareerOrbit (n8n/APIs/Supabase) and Jarvis (local LLM) — tested and documented, with human approval built in.'],['IT operations + data','~1 year Microsoft 365 / Intune / Active Directory at work, plus Python, MATLAB and R research on 26,124 firm-years.'],['Ready and reliable','20h/week from Bremen, hybrid/remote across Germany. English fluent; German A2 and improving toward B1. Grade 1.9, thesis planned 04–09/2027.']].map(([a,b],i)=>`<article class="why-card"><span>0${i+1}</span><h3>${a}</h3><p>${b}</p></article>`).join('')}</div></section>

  <section class="innovation-band" id="innovation"><div class="shell"><div class="section-head" data-reveal><div><span class="eyebrow">02 / Innovation, visualised</span><h2>See how<br><em class="palette">it actually works.</em></h2></div><p>Real pipelines from my three strongest builds — no stock screenshots, no invented metrics.</p></div><div class="innovation-grid" data-reveal>${[['careerorbit','CareerOrbit','Job-matching workflow with human approval'],['jarvis-personal-ai-os','Jarvis / Personal AI OS','Local LLM assistant, tested on-device'],['digital-intensity-score','Digital Intensity Score','SEC text to regression evidence']].map(([slug,title,line])=>`<a class="innovation-card" href="/projects/${slug}"><img src="${DIAGRAMS[slug][0]}" alt="${DIAGRAMS[slug][1]}" loading="lazy"><div><h3>${title}</h3><p>${line}</p><span>Open case study ↗</span></div></a>`).join('')}</div></div></section>

  <section class="section shell" id="best-projects"><div class="section-head" data-reveal><div><span class="eyebrow">03 / Best projects</span><h2>Start with<br><em class="palette">my best three.</em></h2></div><p>Metric, tools, outcome, my contribution — on every card.</p></div><div class="projects projects-best" data-reveal>${best.map(projectCard).join('')}</div></section>

  <section class="section shell section-tight" id="all-projects"><div class="section-head" data-reveal><div><span class="eyebrow">04 / All projects</span><h2>Grouped by<br><em class="palette">what you hire for.</em></h2></div><p>${projects.length} case studies in four areas — every project appears once, labelled personal, group, co-authored or coursework.</p></div><div class="group-tiles" data-reveal>${groupedProjects(projects).map(([g,items])=>`<article class="group-tile"><span class="eyebrow">${items.length} project${items.length===1?'':'s'}</span><h3>${g}</h3><p>${GROUP_META[g]}</p><ul>${items.map(p=>`<li><a href="/projects/${p.slug}">${p.title} <span class="group-tile-badge">${p.badge||''}</span></a></li>`).join('')}</ul><a class="inline-link" href="/projects#${groupId(g)}">View ${g} projects ↗</a></article>`).join('')}</div><p style="margin-top:25px"><a class="inline-link" href="/projects">Explore all projects with filters ↗</a></p></section>

  <section class="section shell skills-visual" id="skills" data-reveal><div class="section-head"><div><span class="eyebrow">05 / Skills by evidence</span><h2>Not just keywords.<br><em class="palette">Proof behind them.</em></h2></div><p>Professional = used at work. Project = built/analysed hands-on. Academic = studied and applied in coursework.</p></div><div class="skill-rows">${[['AI automation','Project','n8n · REST APIs · Supabase · LLM evaluation · AI governance',92],['IT operations','Professional','Microsoft 365 · Intune · Active Directory · onboarding · tickets',88],['Data & research','Project','Python · MATLAB · R · regression · Power BI · visualisation',84],['Digital transformation','Academic + project','Change management · process automation · strategy · presentations',80]].map(([a,l,b,w])=>`<div class="skill-row"><div><strong>${a}</strong><span class="skill-level">${l}</span><p>${b}</p></div><div class="skill-bar" role="img" aria-label="${a}: ${l} evidence"><span style="--w:${w}%"></span></div></div>`).join('')}</div><p style="margin-top:25px"><a class="inline-link" href="/expertise">All skills in detail ↗</a></p></section>

  <section class="section shell section-tight" id="experience" data-reveal><div class="section-head"><div><span class="eyebrow">06 / Experience</span><h2>IT operations,<br><em class="palette">in practice.</em></h2></div><p>May 2024 — May 2025</p></div><div class="experience-strip-body"><div><h3 class="experience-title">IT System Administrator <span class="experience-employer">· Accel IT, India</span></h3><p class="muted">Microsoft 365, Intune and Active Directory administration; user onboarding, device provisioning, ticket workflows, functional testing, ERP user support and process documentation.</p></div><a class="inline-link" href="/about">View my experience ↗</a></div></section>

  <section class="section shell section-tight" id="education" data-reveal><div class="section-head"><div><span class="eyebrow">07 / Education</span><h2>Management meets<br><em class="palette">digitalization.</em></h2></div></div><ol class="journey-line journey-education">${[['10/2025 — 09/2027','M.A. Management – Digitalization & Transformation · Hochschule Bremen · grade 1.9 · 54 ECTS'],['2023','B.Tech. Electronics & Communication Engineering · India'],['Thesis','Planned April–September 2027'],['Now','Working Student · 20h/week · Bremen / hybrid / remote']].map(([a,b])=>`<li><strong>${a}</strong><span>${b}</span></li>`).join('')}</ol></section>

  <section class="dark section" id="contact"><div class="shell" data-reveal><span class="eyebrow">08 / Contact</span><h2 class="contact-title">Hire a Working Student<br><span class="accent">who builds &amp; documents.</span></h2><p>Bremen-based · English fluent · German A2, improving toward B1 · 20h/week hybrid or remote across Germany.</p><div class="actions"><a class="btn btn-light" href="mailto:${email}?subject=Working%20Student%20Opportunity">Email me ↗</a><a class="btn btn-outline" href="${linked}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a class="btn btn-outline" href="${cv}" download>Download CV ↓</a></div></div></section></main>`}


function projectGroupsHTML(list){
  return groupedProjects(list).map(([g,items])=>`<section class="project-group" id="${groupId(g)}" aria-labelledby="${groupId(g)}-title"><div class="project-group-head"><div><span class="eyebrow">${items.length} project${items.length===1?'':'s'}</span><h2 id="${groupId(g)}-title">${g}</h2></div><p>${GROUP_META[g]}</p></div><div class="projects">${items.map((p,i)=>projectCard(p,projects.indexOf(p))).join('')}</div></section>`).join('');
}
function projectsPage(){
  const options=catalogOptions(projects);
  const selected=matchingProjects(projects,{category:filter,skill,query});
  const grouped=filter==='All'&&skill==='All'&&!query.trim();
  return `<main id="main"><section class="shell page-head"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Projects</span></nav><span class="eyebrow">All projects / ${projects.length} case studies</span><h1>Work with<br><em class="palette">substance.</em></h1><p>Grouped by the role you are hiring for. Every project appears once and is labelled personal, group, co-authored or coursework — filter by area, technology or search.</p><div class="filter" role="group" aria-label="Filter projects by area">${['All',...options.categories].map(name=>`<button type="button" data-filter="${escapeHTML(name)}" class="${filter===name?'active':''}" aria-pressed="${filter===name}">${name==='All'?'All areas':escapeHTML(name)}</button>`).join('')}</div><div class="project-search-controls"><label>Technology / skill<select class="search" id="project-skill"><option value="All">All technologies and skills</option>${options.skills.map(name=>`<option value="${escapeHTML(name)}" ${skill===name?'selected':''}>${escapeHTML(name)}</option>`).join('')}</select></label><label>Search projects<input class="search" id="project-search" type="search" value="${escapeHTML(query)}" placeholder="Project name, area or skill"></label><button class="btn btn-case-outline" id="project-reset" type="button">Reset filters</button></div><p id="project-count" class="smallnote" role="status">${selected.length} of ${projects.length} projects${grouped?' · grouped by area':''}</p></section><section class="shell" style="padding-bottom:110px"><div id="project-grid">${grouped?projectGroupsHTML(selected):`<div class="projects">${selected.map((p)=>projectCard(p,projects.indexOf(p))).join('')||'<p>No projects match these filters. Try another area or reset the filters.</p>'}</div>`}</div><p class="smallnote" style="margin-top:25px">Areas and skills reflect each published project’s details; type badges show how the work was done.</p></section></main>`;
}

function projectNodes(p){
  if(p.nodes)return p.nodes;
  if(p.slug==='careerorbit')return [
    {title:'Career workspace',description:'The user-facing application workspace was run locally during development. It brings job and application activities into one place.'},
    {title:'n8n workflows',description:'Multi-step job-matching and application-related workflows were customized, configured and tested.'},
    {title:'API integrations',description:'API connections were used between selected workflow steps and external services during development and troubleshooting.'},
    {title:'Supabase',description:'Database tables and CV document storage were configured to support the application workflow.'}
  ];
  const figures=p.research?.figures||[];
  const figure=filename=>figures.find(item=>item.src.endsWith(filename));
  return [
    {title:'Arduino Uno & rover',description:'Figure 1 names Arduino Uno as the controller. The rover CAD assembly illustrates the mechanical design. It is a design model from the paper, not a photograph of a running rover.',image:figure('rover-cad.jpeg')},
    {title:'Camera & plant images',description:'The paper describes a live camera for plant monitoring and cotton-leaf image acquisition. Figure 5 shows a captured leaf image used in MATLAB analysis; the paper does not include a photograph identifying the camera module.',image:figure('leaf-analysis.jpeg')},
    {title:'MATLAB classification',description:'The cotton-leaf analysis uses K-means segmentation, GLCM features and multiclass SVM classification. Figure 8 shows the published MATLAB execution environment. Select the image to inspect its original resolution.',image:figure('matlab-results.jpeg')},
    {title:'Soil-moisture sensing',description:'The robotic arm positions a soil-moisture probe for measurement. Figure 1 shows its connection within the proposed Arduino Uno system, together with the camera, motor driver, receiver and power supplies.',image:figure('rover-system.png')}
  ];
}
function componentImage(node,p){
  const image=node.image;
  if(!image)return '';
  return `<figure class="component-figure"><a class="component-image-link" href="${image.src}" target="_blank" rel="noopener noreferrer" aria-label="Open original research image: ${image.title}"><img src="${image.src}" alt="${image.caption}"></a><figcaption><strong>${image.title}</strong><p>${image.caption}</p><a href="${p.publication.pdfUrl}#page=${Number(image.page)-232}" target="_blank" rel="noopener noreferrer">Original paper · p. ${image.page} ↗</a><span>Click image to view full size ↗</span></figcaption></figure>`;
}

function researchEvidence(p){
  const r=p.research;
  if(!r)return '';
  return `<section class="shell section paper-research" id="research-details" aria-labelledby="research-details-title">
    <div class="case-study-section-heading"><span class="eyebrow">From the original paper</span><h2 id="research-details-title">The rover. The method.<br><em class="palette">The original evidence.</em></h2><p>${r.intro}</p></div>
    <div class="paper-hardware"><h3>Hardware documented in the paper</h3><div class="paper-hardware-grid">${r.hardware.map(h=>`<article><h4>${h.name}</h4><p>${h.detail}</p><span class="paper-source">${h.source}</span></article>`).join('')}</div></div>
    <div class="paper-method"><h3>Cotton-leaf analysis in MATLAB</h3><ol>${r.steps.map(step=>`<li><h4>${step.title}</h4><p>${step.detail}</p></li>`).join('')}</ol><p class="paper-feature-note">Reported features: energy, entropy, homogeneity, contrast, mean, standard deviation, RMS, variance, smoothness, kurtosis, skewness, IDM and correlation (p. 237).</p></div>
    <div class="paper-figures"><h3>Original research figures</h3><p>Extracted from the supplied publication without visual alteration. Select any image to inspect its original resolution.</p><div class="paper-figure-grid">${r.figures.map(g=>`<figure><a href="${g.src}" target="_blank" rel="noopener noreferrer" aria-label="Open original figure: ${g.title}"><img src="${g.src}" alt="${g.caption}" loading="lazy"></a><figcaption><strong>${g.title}</strong><p>${g.caption}</p><a href="${p.publication.pdfUrl}#page=${Number(g.page)-232}" target="_blank" rel="noopener noreferrer">Source: paper p. ${g.page} ↗</a></figcaption></figure>`).join('')}</div></div>
    <aside class="case-study-scope"><strong>Source and interpretation</strong><p>Figures: ${p.publication.authors}. ${p.publication.venue}. See the linked publication for the full research context. The hardware description follows the proposed method and design illustrations.</p><p>${r.limits}</p></aside>
  </section>`;
}
function detail(p){
  const nodes=projectNodes(p);
  const career=p.slug==='careerorbit';
  const projectIndex=projects.findIndex(x=>x.slug===p.slug)+1;
  const scopeNote=p.scopeNote||'Project type and contribution are labelled honestly; no production impact is claimed beyond the evidence shown.';
  return `<main id="main" class="case-study-page">
    <section class="shell page-head case-study-hero">
      <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/projects">Projects</a><span aria-hidden="true">/</span><a href="/projects#${groupId(projectGroup(p))}">${projectGroup(p)}</a><span aria-hidden="true">/</span><span aria-current="page">${p.title}</span></nav><a href="/projects#${groupId(projectGroup(p))}" class="back">← Back to ${projectGroup(p)} projects</a>
      <span class="eyebrow case-study-eyebrow">PROJECT CASE STUDY / ${String(projectIndex).padStart(2,'0')} · ${projectGroup(p)} · ${p.badge||'Case study'}</span>
      <h1>${p.title}<span class="palette">.</span></h1>
      <p>${p.summary}</p>${p.metric?`<div class="project-metric"><strong>${p.metric}</strong><span>${p.outcome||''}</span></div>`:``}
      <div class="case-study-tags" aria-label="Project technologies">${p.technologies.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
      <div class="actions case-study-actions">
        <a class="btn btn-dark" href="#components">Explore technical components ↓</a>
        <a class="btn btn-case-outline" href="${p.research?'#research-details':'#evidence'}">${p.research?'See original research figures ↓':'See development evidence ↓'}</a>
      </div>
    </section>
    <nav class="shell case-study-nav" aria-label="On this project">
      <a href="#challenge">Challenge</a><a href="#approach">Approach</a><a href="#contribution">My contribution</a><a href="#components">Components</a>${p.publication?'<a href="#publication">Publication</a>':''}${p.research?'<a href="#research-details">Research figures</a>':''}${(p.gallery||[]).length?'<a href="#evidence">Evidence</a>':''}
    </nav>
    <section class="shell case-study-overview" aria-label="Project at a glance">
      <div><span class="eyebrow">Area</span><strong>${projectGroup(p)}</strong></div>
      <div><span class="eyebrow">My work</span><strong>${p.workLabel||'Contribution described below'}</strong></div>
      <div><span class="eyebrow">Documentation</span><strong>${((p.gallery||[]).length + (p.research?.figures||[]).length)?((p.gallery||[]).length + (p.research?.figures||[]).length)+' project images · ':''}Case study</strong></div>
    </section>
    <section class="shell section case-study-story" aria-label="Project narrative">
      <article id="challenge" class="case-study-chapter">
        <div><span class="eyebrow">01 / The challenge</span><h2>What problem was explored?</h2></div>
        <p>${p.problem}</p>
      </article>
      <article id="approach" class="case-study-chapter">
        <div><span class="eyebrow">02 / The approach</span><h2>How was it approached?</h2></div>
        <p>${p.approach}</p>
      </article>
      <article id="contribution" class="case-study-chapter case-study-contribution">
        <div><span class="eyebrow">03 / My contribution</span><h2>What did I work on?</h2></div>
        <p>${p.contribution}</p>
      </article>
    </section>
    ${p.publication?`<section class="shell section case-study-story" id="publication" aria-labelledby="publication-title">
      <article class="case-study-chapter">
        <div><span class="eyebrow">Research publication / 2023</span><h2 id="publication-title">The academic foundation.</h2></div>
        <div><h3>${p.publication.title}</h3><p>${p.publication.authors}</p><p>${p.publication.venue}</p><p>${p.publication.note}</p><div class="actions"><a class="btn btn-dark" href="${p.publication.url}" target="_blank" rel="noopener noreferrer">Journal article ↗</a><a class="btn btn-case-outline" href="${p.publication.pdfUrl}" target="_blank" rel="noopener noreferrer">Read research paper ↗</a></div></div>
      </article>
      ${(p.phases||[]).map(phase=>`<article class="case-study-chapter"><div><span class="eyebrow">Project evolution</span><h3>${phase.title}</h3></div><p>${phase.description}</p></article>`).join('')}
    </section>`:''}
    ${researchEvidence(p)}
    <section class="case-study-map-section" id="components">
      <div class="shell">
        <div class="case-study-section-heading">
          <span class="eyebrow">04 / Technical overview</span>
          <h2>Explore the <em class="palette">components.</em></h2>
          <p>${p.research?'Choose a component to see its matching original research image and explanation. Each figure links to its source page in the paper.':'Choose a component to learn about its role. This is an illustrative overview of the project work, not a verified production architecture.'}</p>
        </div>
        ${DIAGRAMS[p.slug]?`<figure class="diagram-figure"><img src="${DIAGRAMS[p.slug][0]}" alt="${DIAGRAMS[p.slug][1]}" loading="lazy"><figcaption>Architecture diagram drawn from the documented project — illustrative, not a production claim.</figcaption></figure>`:''}
        <div class="system-map" role="group" aria-label="${p.title} component explorer">
          ${nodes.map((node,i)=>`<button type="button" class="system-node ${i===0?'is-selected':''}" data-node="${i}" aria-pressed="${i===0?'true':'false'}" aria-controls="node-detail"><span class="system-node-num">0${i+1}</span><span class="system-node-title">${node.title}</span><span class="system-node-cta">EXPLORE <span aria-hidden="true">↗</span></span></button>`).join('')}
        </div>
        <div id="node-detail" class="system-detail" role="status" aria-live="polite" aria-atomic="true">
          <span id="node-counter" class="eyebrow">Component 1 of ${nodes.length}</span>
          <h3 id="node-title">${nodes[0].title}</h3>
          <p id="node-description">${nodes[0].description}</p>
          <div id="node-media">${componentImage(nodes[0],p)}</div>
        </div>
      </div>
    </section>
    ${(p.gallery||[]).length ? `<section class="section shell project-gallery case-study-evidence" id="evidence">
      <span class="eyebrow">05 / ${p.galleryTitle||'Development evidence'}</span>
      <h2>${p.galleryTitle?'The current <em class="palette">web platform.</em>':'Inside the <em class="palette">project.</em>'}</h2>
      <p>${p.galleryIntro||'Selected development screenshots with descriptive captions.'}</p>
      <div class="gallery-grid">${(p.gallery||[]).map(g=>`<figure><a href="${g.src}" target="_blank" rel="noopener noreferrer" aria-label="Open full-size screenshot: ${escapeHTML(g.alt||g.caption)}"><img src="${g.src}" alt="${escapeHTML(g.alt||g.caption)}" loading="lazy" decoding="async"></a><figcaption>${g.caption}</figcaption></figure>`).join('')}</div>
      <aside class="case-study-scope"><strong>Evidence &amp; limitations</strong><p>${scopeNote}</p></aside>
    </section>` : ''}
    ${!(p.gallery||[]).length?`<section class="section shell"><aside class="case-study-scope"><strong>Evidence &amp; limitations</strong><p>${scopeNote}</p></aside></section>`:''}
    <section class="shell case-study-end">
      <a class="btn btn-dark" href="/projects#${groupId(projectGroup(p))}">← ${projectGroup(p)} projects</a>
      ${projects[projectIndex]?`<a class="inline-link" href="/projects/${projects[projectIndex].slug}">Next project: ${projects[projectIndex].title} ↗</a>`:`<a class="inline-link" href="/projects">All projects ↗</a>`}
      <a class="inline-link" href="mailto:${email}">Discuss this project ↗</a>
    </section>
  </main>`
}
function about(){return `<main id="main" class="interior-page about-page"><section class="shell page-head interior-head"><nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Experience</span></nav><span class="eyebrow">Experience &amp; education</span><h1>Curiosity meets<br><em class="palette">practical thinking.</em></h1><p>I'm Rakesh Siripaka, based in Bremen, Germany — a Working Student candidate for AI automation, IT operations, digital transformation and data roles, available up to 20 hours per week, hybrid or remote across Germany.</p></section><section class="section shell intro-panel about-intro"><img src="/assets/diagrams/hero-workflow.svg" alt="Abstract AI workflow visual" class="about-portrait" loading="lazy"><div><span class="eyebrow">My perspective</span><h3>Connecting people, processes and systems.</h3><p>Around one year as an IT System Administrator (Microsoft 365, Intune, Active Directory, onboarding, device provisioning, ticket workflows) combined with hands-on AI/workflow automation (n8n, REST APIs, Supabase), LLM evaluation, and empirical data research using Python, MATLAB and R at project level.</p><p>English fluent; German A2 and improving toward B1.</p><div class="actions"><a class="btn btn-dark" href="${cv}" download>Download CV ↓</a><a class="btn btn-dark" href="${linked}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></div></div></section><section class="section shell" id="experience"><div class="section-head"><div><span class="eyebrow">01 / Experience</span><h2>IT operations,<br><em class="palette">in practice.</em></h2></div></div><div class="timeline"><div class="timeline-item"><strong>May 2024 — May 2025</strong><div><h3>IT System Administrator · Accel IT, India</h3><p>Microsoft 365 Admin Center, Outlook/Exchange, Teams, SharePoint, OneDrive, Intune, Active Directory, licences and permissions, onboarding, device provisioning, IT asset tracking, ticket workflows, functional testing and ERP user support.</p></div></div></div></section><section class="section shell section-tight" id="education"><div class="section-head"><div><span class="eyebrow">02 / Education</span><h2>Management meets<br><em class="palette">digitalization.</em></h2></div></div><div class="timeline"><div class="timeline-item"><strong>10/2025 — Expected 09/2027</strong><div><h3>M.A. Management – Digitalization and Transformation · Hochschule Bremen</h3><p>Current average grade 1.9 · 54 ECTS · Business Process Management, IT Governance, Digital Transformation Strategy, Supply Chain Digitalization. Thesis planned April–September 2027.</p></div></div><div class="timeline-item"><strong>2023</strong><div><h3>B.Tech. Electronics and Communication Engineering</h3><p>Malla Reddy Engineering College &amp; Management Sciences, India · Digital electronics, microprocessors, embedded systems, computer networks.</p></div></div></div></section><section class="shell interior-cta"><span class="eyebrow">Explore the evidence</span><h2>From experience to <em class="palette">practical projects.</em></h2><p>${projects.length} case studies grouped by AI Automation, IT &amp; Change, Data &amp; Research and Digital Transformation — each labelled by type.</p><a class="btn btn-dark" href="/projects">View projects ↗</a></section></main>`}

function expertise(){return `<main id="main" class="interior-page expertise-page"><section class="shell page-head interior-head"><span class="eyebrow">Skills by evidence</span><h1>Technical understanding.<br><em class="palette">Business context.</em></h1><p>Capabilities grounded in professional responsibilities, practical projects and academic learning — project-level tools are labelled as such.</p></section><section class="section shell"><div class="projects capability-grid">${[['AI & workflow automation','n8n, AI model integration, AI agents, LLM evaluation, AI governance, workflow design, process automation and human-in-the-loop approval.'],['Data & programming (project level)','Python for SEC EDGAR download and text extraction, MATLAB for text indexing and regressions, R (dplyr/tidyr, Quarto) for empirical analysis; Power BI dashboards, Excel, REST APIs, JSON, Supabase and data visualisation.'],['IT operations & digital workplace','Microsoft 365 Admin Center, Outlook/Exchange, Teams, SharePoint, OneDrive, Intune, Active Directory, Windows, device provisioning, onboarding, permissions and IT asset tracking.'],['Delivery & quality','IT support, ticket management, troubleshooting, functional testing, QA/UAT support, change management, stakeholder communication, process documentation, ERP user support, Git/GitHub and Docker.']].map(([a,b],i)=>`<article class="project-body capability-card"><span class="eyebrow">0${i+1} / Capability</span><h3>${a}</h3><p>${b}</p></article>`).join('')}</div><div class="capability-evidence"><span class="eyebrow">Explore supporting work</span><p>Review project evidence and contributions rather than relying on skill labels alone.</p><a class="btn btn-dark" href="/projects">See case studies ↗</a></div></section></main>`}

function contact(){return `<main id="main" class="interior-page contact-page"><section class="shell page-head interior-head"><span class="eyebrow">Let's connect</span><h1>Let's talk about<br><em class="palette">what's next.</em></h1><p>I welcome conversations about English-speaking Working Student roles in AI automation, IT operations, digital transformation and data.</p><div class="contact-status">Bremen, Germany · 20h/week · Hybrid / remote across Germany · M.A. expected 09/2027 (grade 1.9) · English fluent, German A2 improving toward B1</div><div class="actions contact-actions"><a class="btn btn-dark" href="mailto:${email}?subject=Working%20Student%20Opportunity">Email me ↗</a><a class="btn btn-dark" href="${cv}" download>Download CV ↓</a><a class="btn btn-dark" href="${linked}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a class="btn btn-dark" href="${git}" target="_blank" rel="noopener noreferrer">GitHub ↗</a></div><p class="smallnote" style="margin-top:32px">Employment-focused portfolio · Public contact is email and LinkedIn.</p></section></main>`}

function render(){const path=decodeURI(location.pathname).replace(/\/$/,'')||'/';const p=projects.find(p=>path===`/projects/${p.slug}`);document.title=(p?p.title:path==='/'?'Home':path==='/expertise'?'Skills':path==='/about'?'Experience':path.slice(1).replace(/^./,c=>c.toUpperCase()))+' — Rakesh Siripaka';app.innerHTML=header()+(p?detail(p):path==='/projects'?projectsPage():path==='/about'?about():path==='/expertise'?expertise():path==='/contact'?contact():home())+footer()+`<nav class="sticky-cta" aria-label="Quick contact"><a href="mailto:${email}?subject=Working%20Student%20Opportunity">Contact</a><a href="${cv}" download>CV ↓</a><a href="${linked}" target="_blank" rel="noopener noreferrer">LinkedIn</a></nav>`;$('#menu')?.addEventListener('click',()=>{const n=$('#nav');const menu=$('#menu');const open=n.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');menu.textContent=open?'Close ×':'Menu ☰';if(open)n.querySelector('a')?.focus()});$('#cmd')?.addEventListener('click',openPalette);const nodeButtons=[...document.querySelectorAll('.system-node')];const currentNodes=p?projectNodes(p):[];const selectNode=index=>{const node=currentNodes[index];if(!node)return;nodeButtons.forEach((button,i)=>{const active=i===index;button.classList.toggle('is-selected',active);button.setAttribute('aria-pressed',String(active))});$('#node-counter').textContent=`Component ${index+1} of ${currentNodes.length}`;$('#node-title').textContent=node.title;$('#node-description').textContent=node.description;$('#node-media').innerHTML=componentImage(node,p);};nodeButtons.forEach((button,index)=>{button.addEventListener('click',()=>selectNode(index));button.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();const direction=e.key==='ArrowRight'?1:-1;const next=(index+direction+nodeButtons.length)%nodeButtons.length;nodeButtons[next].focus();selectNode(next)})});document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));updateGrid()}));$('#project-search')?.addEventListener('input',e=>{query=e.target.value;updateGrid()});$('#project-skill')?.addEventListener('change',e=>{skill=e.target.value;updateGrid()});$('#project-reset')?.addEventListener('click',()=>{filter='All';skill='All';query='';$('#project-skill').value='All';$('#project-search').value='';document.querySelectorAll('[data-filter]').forEach(x=>{x.classList.toggle('active',x.dataset.filter==='All');x.setAttribute('aria-pressed',String(x.dataset.filter==='All'))});updateGrid()});setupHomeReveals();}
function setupHomeReveals(){
  const home=document.querySelector('.home-page');
  if(!home||!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const items=[...home.querySelectorAll('[data-reveal]')];
  if(!items.length)return;
  const observer=new IntersectionObserver((entries)=>{
    for(const entry of entries){
      if(entry.isIntersecting){
        entry.target.classList.remove('reveal-prep');
        entry.target.classList.add('reveal-visible');
        observer.unobserve(entry.target);
      }
    }
  },{threshold:0.08,rootMargin:'0px 0px 40px 0px'});
  for(const element of items){
    if(element.getBoundingClientRect().top<window.innerHeight*0.94){
      element.classList.add('reveal-visible');
    }else{
      element.classList.add('reveal-prep');
      observer.observe(element);
    }
  }
}
function updateGrid(){
  const selected=matchingProjects(projects,{category:filter,skill,query});
  const grouped=filter==='All'&&skill==='All'&&!query.trim();
  $('#project-grid').innerHTML=grouped?projectGroupsHTML(selected):`<div class="projects">${selected.map((p)=>projectCard(p,projects.indexOf(p))).join('')||'<p>No projects match these filters. Try another area or reset the filters.</p>'}</div>`;
  $('#project-count').textContent=`${selected.length} of ${projects.length} projects${grouped?' · grouped by area':''}`;
}

let paletteReturnFocus=null;
function closePalette(restoreFocus=true){
  const modal=$('.modal');
  if(!modal)return;
  modal.remove();
  if(restoreFocus && paletteReturnFocus?.isConnected)paletteReturnFocus.focus();
  paletteReturnFocus=null;
}
function openPalette(){
  if($('.modal'))return;
  paletteReturnFocus=document.activeElement;
  const modal=document.createElement('div');
  modal.className='modal';
  modal.innerHTML=`<div class="modal-inner" role="dialog" aria-modal="true" aria-label="Quick navigation"><button id="close" style="float:right;background:none;border:0" aria-label="Close">✕</button><strong>Quick navigation</strong><input id="palette-search" placeholder="Search pages and projects…" aria-label="Search navigation"><div id="palette-items"></div><p class="smallnote">Press Esc to close · Ctrl/⌘ + K to open</p></div>`;
  document.body.append(modal);
  const input=$('#palette-search');
  const links=[...nav,...projects.map(p=>[p.title,`/projects/${p.slug}`])];
  function refresh(){
    const s=input.value.toLowerCase();
    $('#palette-items').innerHTML=links.filter(x=>x[0].toLowerCase().includes(s)).map(x=>`<a href="${x[1]}">${x[0]} ↗</a>`).join('')||'No matches';
  }
  refresh();
  input.addEventListener('input',refresh);
  input.focus();
  $('#close').addEventListener('click',()=>closePalette());
  modal.addEventListener('click',e=>{if(e.target===modal)closePalette()});
  modal.addEventListener('keydown',e=>{
    if(e.key!=='Tab')return;
    const controls=[...modal.querySelectorAll('button,input,a')];
    const first=controls[0],last=controls[controls.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  });
}
function closeMobileMenu(){
  const menu=$('#menu'),navbar=$('#nav');
  if(!menu||!navbar)return;
  navbar.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
  menu.setAttribute('aria-label','Open navigation menu');
  menu.textContent='Menu ☰';
}
function scrollToSection(hash,behavior='instant'){
  if(!hash)return false;
  let id;
  try{id=decodeURIComponent(hash.slice(1))}catch{return false}
  const target=document.getElementById(id);
  if(!target)return false;
  target.setAttribute('tabindex','-1');
  target.focus({preventScroll:true});
  target.scrollIntoView({behavior,block:'start'});
  return true;
}
function updateRoute(scrollY=0){
  const apply=()=>{
    render();
    if(scrollToSection(location.hash))return;
    window.scrollTo({top:scrollY,left:0,behavior:'instant'});
    const heading=document.querySelector('#main h1')||$('#main');
    if(heading){heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true})}
  };
  if(typeof document.startViewTransition==='function'&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    document.startViewTransition(apply);
  }else{apply()}
}
function navigateTo(path){
  const destination=new URL(path,location.href);
  const samePage=destination.pathname+destination.search===location.pathname+location.search;
  history.replaceState({...history.state,scrollY:window.scrollY},'',location.href);
  const next=destination.pathname+destination.search+destination.hash;
  if(next!==location.pathname+location.search+location.hash){history.pushState({scrollY:0},'',next)}
  closeMobileMenu();
  if(samePage){
    const behavior=window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';
    if(!scrollToSection(destination.hash,behavior))window.scrollTo({top:0,left:0,behavior});
    return;
  }
  updateRoute(0);
}
document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const anchor=e.target.closest('a[href]');
  if(!anchor||anchor.hasAttribute('download')||(anchor.target&&anchor.target!=='_self'))return;
  const url=new URL(anchor.href,location.href);
  if(url.origin!==location.origin||!['http:','https:'].includes(url.protocol)||url.pathname.startsWith('/assets/'))return;
  e.preventDefault();
  if(anchor.closest('.modal'))closePalette(false);
  navigateTo(url.pathname+url.search+url.hash);
});
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openPalette()}
  if(e.key==='Escape'){
    if($('.modal'))closePalette();
    else if($('#nav')?.classList.contains('open')){closeMobileMenu();$('#menu')?.focus()}
  }
});
document.addEventListener('click',e=>{
  if($('#nav')?.classList.contains('open')&&!e.target.closest('.top'))closeMobileMenu();
});
history.scrollRestoration='manual';
window.addEventListener('popstate',()=>updateRoute(history.state?.scrollY??0));
render();
if(location.hash){
  requestAnimationFrame(()=>scrollToSection(location.hash));
  window.addEventListener('load',()=>scrollToSection(location.hash),{once:true});
}






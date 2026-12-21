const projects=[
 {id:'TFI-01',name:'Rail Baltica',sector:'Cross-border rail',partner:'EE · LV · LT · PL',score:32,status:'Critical',trend:291,budget:'€18.189B',original:'€4.648B',delay:'>4 years; full-project date unavailable',opening:'Phase 1: 2030',icon:'⇄',factors:[['Cost stability',18],['Schedule confidence',35],['Estimate maturity',33],['Cross-border governance',52]]},
 {id:'TFI-02',name:'Lyon–Turin rail link',sector:'Cross-border rail',partner:'FR · IT',score:34,status:'Critical',trend:127,budget:'€11.828B',original:'€5.203B',delay:'18 years',opening:'2033',icon:'↔',factors:[['Cost stability',32],['Schedule confidence',28],['Estimate maturity',59],['Cross-border governance',54]]},
 {id:'TFI-03',name:'Brenner Base Tunnel',sector:'Cross-border rail',partner:'AT · IT',score:56,status:'Elevated',trend:40,budget:'€8.373B',original:'€5.972B',delay:'16 years',opening:'2032',icon:'△',factors:[['Cost stability',66],['Schedule confidence',42],['Estimate maturity',74],['Cross-border governance',63]]},
 {id:'TFI-04',name:'Fehmarn Belt fixed link',sector:'Rail and road',partner:'DK · DE',score:65,status:'Elevated',trend:52,budget:'€7.630B',original:'€5.016B',delay:'11 years',opening:'2029',icon:'═',factors:[['Cost stability',61],['Schedule confidence',58],['Estimate maturity',73],['Cross-border governance',68]]},
 {id:'TFI-05',name:'Basque Y',sector:'High-speed rail',partner:'ES',score:53,status:'Elevated',trend:47,budget:'€6.888B',original:'€4.675B',delay:'20 years',opening:'2030 EU view; promoter points to 2035',icon:'Y',factors:[['Cost stability',63],['Schedule confidence',31],['Estimate maturity',69],['Cross-border governance',58]]},
 {id:'TFI-06',name:'Canal Seine Nord Europe',sector:'Inland waterway',partner:'FR',score:25,status:'Critical',trend:225,budget:'€5.400B',original:'€1.662B',delay:'22 years',opening:'2032',icon:'≈',factors:[['Cost stability',20],['Schedule confidence',24],['Estimate maturity',46],['Cross-border governance',55]]},
 {id:'TFI-07',name:'A1 motorway Romania',sector:'Motorway',partner:'RO',score:76,status:'Lower pressure',trend:-11,budget:'€6.410B',original:'€7.244B',delay:'Varies by section',opening:'2029 by section',icon:'⋮',factors:[['Cost stability',86],['Schedule confidence',67],['Estimate maturity',78],['Cross-border governance',74]]},
 {id:'TFI-08',name:'E59 railway line',sector:'Rail',partner:'PL',score:78,status:'Lower pressure',trend:-18,budget:'€1.737B',original:'€2.113B',delay:'Varies by section',opening:'Varies by section',icon:'∥',factors:[['Cost stability',91],['Schedule confidence',66],['Estimate maturity',79],['Cross-border governance',76]]}
];
const signals=[
 {id:'S-01',level:'High',project:'Rail Baltica',title:'Estimate maturity compounds cost risk',age:'ECA 2026',confidence:92,why:'The revised estimate is 291% above the original in 2019 values, while mature design studies covered only one third of the total distance.',evidence:['ECA Special Report 02/2026 · Table 1','ECA Special Report 02/2026 · Box 1','Baltic SAIs joint audit · June 2024']},
 {id:'S-02',level:'High',project:'Canal Seine Nord Europe',title:'Cost and schedule pressure coincide',age:'ECA 2026',confidence:95,why:'The latest estimate is 225% above the original and the revised opening date implies a 22-year delay against the earliest plan.',evidence:['ECA Special Report 02/2026 · Table 1','ECA Special Report 02/2026 · Table 2','Project promoter information cited by ECA']},
 {id:'S-03',level:'High',project:'Lyon–Turin rail link',title:'Material escalation remains unresolved',age:'ECA 2026',confidence:94,why:'The reindexed estimate is 127% above the original and the revised 2033 opening is 18 years later than the earliest plan.',evidence:['ECA Special Report 02/2026 · Table 1','ECA Special Report 02/2026 · Table 2','Commission and national authorities cited by ECA']}
];
const evidence=[
 ['PDF','Special Report 02/2026','European Court of Auditors','19 Jan 2026','https://www.eca.europa.eu/ECAPublications/SR-2026-02/SR-2026-02_EN.pdf'],
 ['WEB','Report publication page','European Court of Auditors','19 Jan 2026','https://www.eca.europa.eu/en/publications/sr-2026-02'],
 ['PDF','Special Report 10/2020','European Court of Auditors','16 Jun 2020','https://www.eca.europa.eu/en/publications/sr-2020-10'],
 ['DATA','CINEA project portfolio','European Climate, Infrastructure and Environment Executive Agency','Current public portal','https://cinea.ec.europa.eu/programmes/connecting-europe-facility_en'],
 ['LAW','TEN-T Regulation 2024/1679','EUR-Lex','13 Jun 2024','https://eur-lex.europa.eu/eli/reg/2024/1679/oj'],
 ['WEB','TEN-T infrastructure overview','European Commission DG MOVE','Current public portal','https://transport.ec.europa.eu/transport-themes/infrastructure-and-investment/trans-european-transport-network-ten-t_en'],
 ['API','Eurostat statistics APIs','Fiscal, inflation, producer-price and labour indicators','Updated twice daily','https://ec.europa.eu/eurostat/web/user-guides/data-browser/api-data-access/api-introduction'],
 ['DATA','EIB financed projects','Project characteristics and financing context','Public project database','https://www.eib.org/en/projects/loans/index.htm'],
 ['API','ECMWF Open Data','Medium-range weather and extreme-event inputs','Rolling forecast archive','https://www.ecmwf.int/en/forecasts/datasets/open-data']
];
const comparableDelays=[
 {project:'Lyon–Turin rail link',years:18,sector:'Rail',countries:['France','Italy']},
 {project:'Brenner Base Tunnel',years:16,sector:'Rail',countries:['Austria','Italy']},
 {project:'Fehmarn Belt fixed link',years:11,sector:'Multimodal',countries:['Denmark','Germany']},
 {project:'Basque Y',years:20,sector:'Rail',countries:['Spain']},
 {project:'Canal Seine Nord Europe',years:22,sector:'Waterway',countries:['France']}
];
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
function statusClass(s){return s.toLowerCase().replaceAll(' ','-')}
function sectorGroup(project){return project.sector==='Inland waterway'?'Waterway':project.sector==='Motorway'?'Road':project.sector==='Rail and road'?'Multimodal':'Rail'}
function delayStats(dimension){
 const rows=[];
 comparableDelays.forEach(item=>{const keys=dimension==='country'?item.countries:[item.sector];keys.forEach(key=>rows.push({key,years:item.years,project:item.project}))});
 return Object.values(rows.reduce((all,row)=>{const item=all[row.key]||(all[row.key]={label:row.key,total:0,count:0,projects:[]});item.total+=row.years;item.count++;item.projects.push(row.project);return all},{})).map(item=>({...item,average:Math.round(item.total/item.count*10)/10})).sort((a,b)=>b.average-a.average||a.label.localeCompare(b.label));
}
function renderDelayBenchmarks(){
 const render=stats=>stats.map(item=>`<div class="benchmark-row"><div><strong>${item.label}</strong><small>${item.count} project${item.count===1?'':'s'} · ${item.projects.join(', ')}</small></div><div class="benchmark-track"><i style="width:${item.average/22*100}%"></i></div><b>${item.average}y</b></div>`).join('');
 $('#country-delay-bars').innerHTML=render(delayStats('country'));$('#sector-delay-bars').innerHTML=render(delayStats('sector'));
}
function renderBars(){const vals=projects.map(p=>p.score);$('#readiness-bars').innerHTML=vals.map(v=>`<i style="height:${Math.max(7,v/3)}px;background:${v<40?'#c95043':v<70?'#d78a19':'#8fbd48'}"></i>`).join('')}
function renderProjectList(){const shown=[projects[5],projects[0],projects[1],projects[4],projects[2]];$('#project-list').innerHTML=shown.map(p=>`<div class="project-row" data-project="${p.id}" tabindex="0"><div class="project-name"><span class="project-icon">${p.icon}</span><div><strong>${p.name}</strong><small>${p.partner}</small></div></div><span class="score">${p.score}<small>/100</small></span><span class="status ${statusClass(p.status)}">${p.status}</span><span class="arrow">›</span></div>`).join('')}
function renderSignals(){const html=signals.map(s=>`<div class="signal ${s.level==='High'?'high':''}" data-signal="${s.id}" tabindex="0"><span class="signal-dot"></span><div><strong>${s.title}</strong><small>${s.project} · ${s.confidence}% confidence</small></div><time>${s.age}</time></div>`).join('');$('#signal-list').innerHTML=html}
function renderTable(filter='all',query='',sector='all'){const list=projects.filter(p=>(filter==='all'||p.status===filter)&&(sector==='all'||sectorGroup(p)===sector)&&(`${p.name} ${p.partner} ${p.sector}`.toLowerCase().includes(query.toLowerCase())));$('#projects-table').innerHTML=`<div class="table-header"><span></span><span>PROJECT</span><span>COUNTRIES</span><span>IZERE INDEX</span><span>PRESSURE</span><span>COST Δ</span></div>`+list.map(p=>`<div class="table-row" data-project="${p.id}"><input type="checkbox" aria-label="Select ${p.name}"><div class="project-name"><span class="project-icon">${p.icon}</span><div><strong>${p.name}</strong><small>${p.id} · ${p.sector}</small></div></div><span>${p.partner}</span><span><b>${p.score}/100</b><div class="bar"><i style="width:${p.score}%"></i></div></span><span class="status ${statusClass(p.status)}">${p.status}</span><span style="color:${p.trend>0?'#b24a3e':'#639039'}">${p.trend>0?'+':''}${p.trend}%</span></div>`).join('');if(!list.length)$('#projects-table').innerHTML+='<div class="table-empty">No projects match these filters.</div>';bindProjectRows()}
function renderSignalBoard(){ $('#signal-board').innerHTML=signals.map(s=>`<article class="signal-card ${s.level==='High'?'high':''}"><p class="eyebrow">${s.level.toUpperCase()} · ${s.age.toUpperCase()}</p><h3>${s.title}</h3><p>${s.project}</p><div class="why"><strong>WHY IZERE FLAGGED THIS</strong><p>${s.why}</p></div><footer><span class="confidence">${s.confidence}% model confidence</span><button class="text-btn" data-signal="${s.id}">Review evidence →</button></footer></article>`).join('')}
function renderEvidence(){ $('#evidence-grid').innerHTML=evidence.map(e=>`<article class="evidence-card"><div class="file-type">${e[0]}</div><h3>${e[1]}</h3><p>${e[2]}</p><div class="meta-line"><span>${e[3]}</span><span class="verified">✓ Public source</span></div><a class="source-link" href="${e[4]}" target="_blank" rel="noopener">Open official source ↗</a></article>`).join('')}
function drawChart(){const svg=$('#trend-chart'),w=700,h=240,pad=38,vals=projects.map(p=>p.trend),barW=52,gap=(w-pad*2)/vals.length,names=['Rail B.','Lyon–T.','Brenner','Fehmarn','Basque Y','Canal','A1','E59'];svg.innerHTML=`${[0,100,200,300].map(v=>`<g><line x1="${pad}" x2="${w-pad}" y1="${h-40-v*.55}" y2="${h-40-v*.55}" stroke="#e5ebe7"/><text x="4" y="${h-36-v*.55}" fill="#91a09c" font-size="9">${v}%</text></g>`).join('')}${vals.map((v,i)=>{const positive=Math.max(0,v),x=pad+i*gap+9,height=positive*.55;return `<rect x="${x}" y="${h-40-height}" width="${barW}" height="${height}" rx="5" fill="${v>100?'#c95043':v>0?'#d78a19':'#78a557'}"/><text x="${x+barW/2}" y="${v>=0?h-47-height:h-48}" text-anchor="middle" fill="#52615e" font-size="9" font-weight="700">${v>0?'+':''}${v}%</text><text x="${x+barW/2}" y="220" text-anchor="middle" fill="#7d8b88" font-size="8">${names[i]}</text>`}).join('')}`}
function navigate(id){$$('.view').forEach(v=>v.classList.toggle('active',v.id===id));$$('.nav-item').forEach(n=>n.classList.toggle('active',n.dataset.view===id));$('#page-title').textContent={overview:'Delivery overview',forecast:'Procurement forecast',projects:'Projects',signals:'Risk signals',evidence:'Evidence',reports:'Reports'}[id];$('.sidebar').classList.remove('open');window.scrollTo(0,0)}
function openDrawer(content){$('#drawer-content').innerHTML=content;$('#drawer').classList.add('open');$('#drawer').setAttribute('aria-hidden','false');$('#drawer-backdrop').classList.add('open')}
function closeDrawer(){$('#drawer').classList.remove('open');$('#drawer').setAttribute('aria-hidden','true');$('#drawer-backdrop').classList.remove('open')}
function projectDetail(id){const p=projects.find(x=>x.id===id);openDrawer(`<p class="eyebrow">${p.id} · ${p.sector.toUpperCase()}</p><h2>${p.name}</h2><p>${p.partner} · revised estimate ${p.budget}</p><div class="detail-score"><div><small>IZERE READINESS INDEX</small><br><span class="status ${statusClass(p.status)}">${p.status}</span></div><strong>${p.score}<small>/100</small></strong></div><div class="audit-note"><strong>Published facts</strong><br>Original estimate: ${p.original}<br>Latest reindexed estimate: ${p.budget}<br>Cost change: ${p.trend>0?'+':''}${p.trend}%<br>Delay: ${p.delay}<br>Revised opening: ${p.opening}</div><p class="eyebrow" style="margin-top:24px">IZERE-DERIVED FACTORS</p>${p.factors.map(f=>`<div class="factor"><div class="factor-head"><strong>${f[0]}</strong><span>${f[1]}/100</span></div><div class="factor-bar"><i style="width:${f[1]}%;background:${f[1]<60?'#c95043':f[1]<75?'#d78a19':'#246b65'}"></i></div></div>`).join('')}<div class="audit-note"><strong>Decision-support demonstration.</strong><br>The index is an Izere interpretation of published ECA cost and schedule evidence, not an official EU rating. Source status: November 2025.</div>`) }
function signalDetail(id){const s=signals.find(x=>x.id===id);openDrawer(`<p class="eyebrow">${s.level.toUpperCase()} SIGNAL · ${s.confidence}% RULE CONFIDENCE</p><h2>${s.title}</h2><p>${s.project} · Evidence set: ${s.age}</p><div class="detail-score"><div><small>REVIEW PRIORITY</small><br><b>${s.level}</b></div><strong>${s.id}</strong></div><p class="eyebrow">EXPLANATION</p><p style="font-size:16px;line-height:1.65">${s.why}</p><p class="eyebrow" style="margin-top:28px">SOURCE EVIDENCE</p>${s.evidence.map((e,i)=>`<div class="factor"><div class="factor-head"><strong>${i+1}. ${e}</strong><span class="verified">✓ Cited</span></div></div>`).join('')}<div class="audit-note"><strong>Suggested human review</strong><br>Validate the latest promoter data, examine scope and dependency changes, and record the accountable owner's response before escalating the signal.</div>`) }
function bindProjectRows(){$$('[data-project]').forEach(el=>{el.addEventListener('click',e=>{if(e.target.type!=='checkbox')projectDetail(el.dataset.project)});el.addEventListener('keydown',e=>{if(e.key==='Enter')projectDetail(el.dataset.project)})})}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600)}
let activeWeather={penalty:0,label:'Unavailable',metrics:null,reasons:[]};
let lastForecast=null;
let weatherRequest = 0;
const fieldNumber=id=>Number($(`#${id}`).value);
const selectedProjectKey = 'izere-forecast-active-project';
const baselineKey = reference => `izere-baseline-v3:${encodeURIComponent(reference)}`;
let activeProjectReference = '';
let activeBaseline = {version: 1, history: []};

function storedValue(key) {
 try {
  return JSON.parse(localStorage.getItem(key));
 } catch {
  return null;
 }
}

function saveValue(key, value) {
 try {
  localStorage.setItem(key, JSON.stringify(value));
 } catch {
  toast('Browser storage is unavailable. Changes could not be saved.');
 }
}

function compareForecast(input, probability, save) {
 if (!input.reference || input.reference !== activeProjectReference || !activeBaseline.locked || !input.asOfDate) return null;

 const baseline = activeBaseline.history.at(-1);
 const prefix = `izere-forecast-history:${encodeURIComponent(input.reference)}:${baseline.version}:${baseline.frozenAt}:`;
 const current = {probability, inputs: JSON.stringify(input)};
 const currentKey = prefix + input.asOfDate;
 if (save) saveValue(currentKey, current);

 const saved = storedValue(currentKey);
 if (saved?.probability !== probability || saved.inputs !== current.inputs) return null;

 let priorDate = '';
 for (const key of Object.keys(localStorage)) {
  if (!key.startsWith(prefix)) continue;
  const date = key.slice(prefix.length);
  if (/^\d{4}-\d{2}-\d{2}$/.test(date) && date < input.asOfDate && date > priorDate) priorDate = date;
 }
 if (!priorDate) return null;

 const prior = storedValue(prefix + priorDate);
 return Number.isFinite(prior?.probability)
  ? {difference: probability - prior.probability, priorDate, currentDate: input.asOfDate, version: baseline.version}
  : null;
}
function forecastInput(){const location=$('#forecast-location'),sector=$('#forecast-sector');return{name:$('#forecast-name').value.trim()||'Untitled project',reference:$('#forecast-reference').value.trim(),sector:sector.value,sectorLabel:sector.options[sector.selectedIndex].text,country:location.options[location.selectedIndex].dataset.country,location:location.options[location.selectedIndex].text,startDate:$('#forecast-start').value,value:fieldNumber('forecast-value'),duration:fieldNumber('forecast-duration'),contractType:$('#forecast-contract').value,siteCondition:$('#forecast-site').value,setting:$('#forecast-setting').value,stakeholders:fieldNumber('forecast-stakeholders'),jurisdictions:fieldNumber('forecast-jurisdictions'),bidders:fieldNumber('forecast-bidders'),bidDelta:fieldNumber('forecast-bid-delta'),design:fieldNumber('forecast-design'),permits:fieldNumber('forecast-permits'),dependencies:fieldNumber('forecast-dependencies'),crossBorder:$('#forecast-cross-border').checked,funding:$('#forecast-funding').checked,institutionalQuality:fieldNumber('context-quality'),debtGDP:fieldNumber('context-debt'),fiscalBalance:fieldNumber('context-balance'),electionMonths:fieldNumber('context-election'),eiaStatus:$('#context-eia').value,legalChallenges:fieldNumber('context-legal'),referenceDelay:fieldNumber('context-reference-delay'),referenceCount:fieldNumber('context-reference-count'),asOfDate:$('#execution-date').value,progress:fieldNumber('execution-progress'),spi:fieldNumber('execution-spi'),cpi:fieldNumber('execution-cpi'),costGrowth:fieldNumber('execution-cost-growth'),resources:fieldNumber('execution-resources'),changeOrders:fieldNumber('execution-changes'),changeValue:fieldNumber('execution-change-value'),paymentDelay:fieldNumber('execution-payment-delay'),rfiDays:fieldNumber('execution-rfi'),contractorHealth:$('#execution-health').value,weatherEvent:$('#external-weather').value,materialChange:fieldNumber('external-materials'),labourMarket:$('#external-labour').value,supplyChain:$('#external-supply').value}}
function bandClass(band){return band.startsWith('Lower')?'lower':band.startsWith('High')?'high':'elevated'}
function formatForecastDate(iso){return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB',{month:'short',year:'numeric',timeZone:'UTC'})}
function renderForecast(showToast=false){
 const input=forecastInput(),result=IzereForecast.calculate(input,activeWeather.penalty);
 lastForecast={input,result,comparison:compareForecast(input,result.probability,showToast)};
 $('#forecast-result-name').textContent=input.name;$('#on-time-probability').textContent=`${result.probability}%`;$('#delay-range').textContent=`${result.delayLow}–${result.delayHigh} months`;$('#cost-risk').textContent=`${result.costRisk}%`;$('#forecast-confidence').textContent=`${result.confidence}%`;$('#rule-total').textContent=`−${result.deductions} pts`;
 $('#probability-ring').style.background=`conic-gradient(var(--lime) 0 ${result.probability}%,#294541 ${result.probability}%)`;
 const band=$('#forecast-band');band.textContent=result.band;band.className=`risk-band ${bandClass(result.band)}`;
 const top=result.factors[0];$('#decision-line').textContent=top?`Priority review: ${top.label.toLowerCase()}. ${top.detail}.`:'Inputs currently show no material rule deductions; validate against comparable projects.';
 const d=result.distribution;$('#contract-date').textContent=formatForecastDate(d.contractDate);$('#p50-date').textContent=formatForecastDate(d.p50);$('#p80-date').textContent=formatForecastDate(d.p80);$('#p90-date').textContent=formatForecastDate(d.p90);$('#distribution-copy').textContent=`P50 is ${d.delayP50>0?`${d.delayP50} months after`:`${Math.abs(d.delayP50)} months before`} contract; the prudent P80 date is ${formatForecastDate(d.p80)}. Cost simulation: €${result.costP50}m P50 / €${result.costP80}m P80.`;
 const maxDelay=Math.max(1,d.delayP90);$('#dist-p50').style.left=`${Math.max(3,Math.min(92,(d.delayP50/maxDelay)*88))}%`;$('#dist-p80').style.left=`${Math.max(5,Math.min(95,(d.delayP80/maxDelay)*88))}%`;$('#dist-p90').style.left='96%';
 const stage=input.progress>0?`${input.progress}% COMPLETE · ${input.asOfDate}`:'AT-AWARD FORECAST';$('#forecast-stage-label').textContent=stage;$('#execution-stage').textContent=input.progress>0?`${input.progress}% complete`:'Pre-start';
 $('#forecast-drivers').innerHTML=result.factors.length?result.factors.slice(0,6).map(f=>`<div class="driver-row"><div><strong>${f.label}</strong><small>${f.detail}</small></div><span>−${f.points}</span></div>`).join(''):'<div class="driver-row"><div><strong>No material deductions</strong><small>Keep the evidence current as procurement progresses.</small></div><span>0</span></div>';
 $('#evidence-gaps').innerHTML=result.gaps.slice(0,5).map(g=>`<div class="gap-row"><span>!</span><div><strong>${g.title}</strong><small>${g.detail}</small></div></div>`).join('');$('#gap-count').textContent=`${result.gaps.length} open`;
 syncScenario(false);if(showToast)toast('Forecast recalculated from current assumptions');
}
function syncScenario(updateControls=true){
 if(!lastForecast)return;
 const base=lastForecast.result,input=lastForecast.input;
 if(updateControls){$('#scenario-design').value=Math.max(input.design,80);$('#scenario-permits').value=Math.max(input.permits,90);$('#scenario-duration').value=Math.min(144,Math.max(input.duration,base.benchmark));}
 const scenario={...input,design:Number($('#scenario-design').value),permits:Number($('#scenario-permits').value),duration:Number($('#scenario-duration').value)};
 const adjusted=IzereForecast.calculate(scenario,activeWeather.penalty),delta=adjusted.probability-base.probability;
 $('#scenario-design-value').textContent=`${scenario.design}%`;$('#scenario-permits-value').textContent=`${scenario.permits}%`;$('#scenario-duration-value').textContent=`${scenario.duration} mo`;
 $('#baseline-score').textContent=`${base.probability}%`;$('#scenario-score').textContent=`${adjusted.probability}%`;$('#baseline-bar').style.width=`${base.probability}%`;$('#scenario-bar').style.width=`${adjusted.probability}%`;
 $('#scenario-delta').textContent=`${delta>=0?'+':''}${delta} pts`;$('#scenario-copy').textContent=delta>0?`This scenario raises on-time probability by ${delta} points. It remains a planning test until the assumptions are evidenced.`:delta<0?`This scenario lowers on-time probability by ${Math.abs(delta)} points. Revisit the duration and readiness assumptions.`:'These changes do not alter the rounded forecast. Test a larger change or validate another risk driver.';
}
async function loadWeather(){
 const request = ++weatherRequest;
 activeWeather = {penalty: 0, label: 'Unavailable', metrics: null, reasons: []};
 const select=$('#forecast-location'),[latitude,longitude]=select.value.split(',');$('#weather-place').textContent=`${select.options[select.selectedIndex].text} · next 7 days`;$('#weather-status').textContent='Loading…';$('#weather-status').className='weather-status';$('#weather-metrics').innerHTML='<span>Connecting to forecast…</span>';
 try{
  const url=`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=precipitation_sum,wind_gusts_10m_max,snowfall_sum,temperature_2m_min,temperature_2m_max&forecast_days=7&timezone=auto`;
  const response=await fetch(url);if(!response.ok)throw new Error('Weather service unavailable');const data=await response.json();if(request!==weatherRequest)return;activeWeather=IzereForecast.weatherExposure(data.daily);
  const m=activeWeather.metrics;$('#weather-status').textContent=`${activeWeather.label} · −${activeWeather.penalty} pts`;$('#weather-status').className=`weather-status ${activeWeather.label.toLowerCase()}`;$('#weather-metrics').innerHTML=`<div><strong>${m.rain} mm</strong><small>MAX DAILY RAIN</small></div><div><strong>${m.gust} km/h</strong><small>PEAK GUST</small></div><div><strong>${m.snow} cm</strong><small>TOTAL SNOW</small></div><div><strong>${m.minTemp}°C</strong><small>LOWEST TEMP</small></div>`;$('#weather-impact').textContent=activeWeather.reasons.length?`Short-horizon exposure detected: ${activeWeather.reasons.join(', ')}. The rule applies a capped ${activeWeather.penalty}-point adjustment.`:'No material short-horizon weather threshold is crossed. Long-term seasonal planning still requires climate data.';
 }catch(error){if(request!==weatherRequest)return;activeWeather={penalty:0,label:'Unavailable',metrics:null,reasons:[]};$('#weather-status').textContent='Unavailable';$('#weather-metrics').innerHTML='<span>Live weather could not be reached. The baseline remains usable with no weather deduction.</span>';$('#weather-impact').textContent='Weather is excluded until the forecast service reconnects; this limitation is visible in the result.';}
 refreshForecastReport();
}
function loadRailBalticaExample(){
 selectForecastProject('Example · Rail Baltica');
 if (activeBaseline.locked) {
  navigate('forecast');
  toast('Frozen Rail Baltica example loaded');
  return;
 }
 $('#forecast-name').value='Rail Baltica procurement package';$('#forecast-sector').value='rail';$('#forecast-location').selectedIndex=1;$('#forecast-reference').value='Example · Rail Baltica';$('#forecast-start').value='2027-04-01';$('#forecast-value').value=1200;$('#forecast-duration').value=42;$('#forecast-contract').value='db';$('#forecast-site').value='brownfield';$('#forecast-setting').value='mixed';$('#forecast-stakeholders').value=28;$('#forecast-jurisdictions').value=4;$('#forecast-bidders').value=2;$('#forecast-bid-delta').value=-18;$('#forecast-design').value=33;$('#forecast-permits').value=58;$('#forecast-dependencies').value=4;$('#forecast-cross-border').checked=true;$('#forecast-funding').checked=false;$('#context-quality').value=73;$('#context-election').value=18;$('#context-eia').value='pending';$('#context-reference-delay').value=40;$('#context-reference-count').value=5;updateRangeLabels();loadWeather();navigate('forecast');toast('Illustrative Rail Baltica assumptions loaded');
}
function updateRangeLabels(){$('#forecast-design-value').textContent=`${$('#forecast-design').value}%`;$('#forecast-permits-value').textContent=`${$('#forecast-permits').value}%`}
function baselineControls(){return $$('.baseline-fields input,.baseline-fields select').filter(el=>el.id!=='forecast-reference')}
function freezeBaseline(){
 const values = {};
 baselineControls().forEach(el => { values[el.id] = el.type === 'checkbox' ? el.checked : el.value; });
 const snapshot = {version: activeBaseline.version, frozenAt: new Date().toISOString(), values};
 activeBaseline.history.push(snapshot);
 activeBaseline.locked = true;
 saveValue(baselineKey(activeProjectReference), activeBaseline);
 applyBaselineState(activeBaseline);
 refreshForecastReport();
 toast(`At-award profile frozen as v${snapshot.version}`);
}
function reviseBaseline(){
 activeBaseline.version += 1;
 activeBaseline.locked = false;
 saveValue(baselineKey(activeProjectReference), activeBaseline);
 applyBaselineState(activeBaseline);
 refreshForecastReport();
 toast(`Draft baseline v${activeBaseline.version} created`);
}
function applyBaselineState(state){const locked=Boolean(state?.locked);baselineControls().forEach(el=>el.disabled=locked);$('#freeze-baseline').hidden=locked;$('#revise-baseline').hidden=!locked;$('#baseline-status').textContent=locked?`Frozen v${state.version}`:`Draft v${state?.version||1}`;$('#baseline-status').className=locked?'frozen':''}

function restoreProjectBaseline(state) {
 activeBaseline = state || {version: 1, history: []};
 const snapshot = activeBaseline.history.at(-1);
 baselineControls().forEach(el => {
  if (!Object.hasOwn(snapshot?.values ?? {}, el.id)) return;
  if (el.type === 'checkbox') el.checked = snapshot.values[el.id];
  else el.value = snapshot.values[el.id];
 });
 applyBaselineState(activeBaseline);
}

function restoreBaseline() {
 const selected = storedValue(selectedProjectKey);
 if (typeof selected === 'string') {
  activeProjectReference = selected;
  restoreProjectBaseline(storedValue(baselineKey(selected)));
 } else {
  const legacy = storedValue('izere-baseline-v2');
  const reference = legacy?.history?.at(-1)?.values?.['forecast-reference'];
  activeProjectReference = typeof reference === 'string' ? reference.trim() : '';
  if (legacy) {
   // The legacy history could mix projects. Preserve the visible profile only.
   legacy.history = legacy.history.slice(-1);
   saveValue(baselineKey(activeProjectReference), legacy);
   restoreProjectBaseline(legacy);
  }
  saveValue(selectedProjectKey, activeProjectReference);
 }
 $('#forecast-reference').value = activeProjectReference;
}

function selectForecastProject(reference) {
 if (reference === activeProjectReference) return;
 const previousLocation = $('#forecast-location').value;
 const state = storedValue(baselineKey(reference));
 if (activeProjectReference || activeBaseline.locked || state) $('#forecast-form').reset();
 activeProjectReference = reference;
 $('#forecast-reference').value = reference;
 saveValue(selectedProjectKey, reference);
 restoreProjectBaseline(state);
 updateRangeLabels();
 if (previousLocation !== $('#forecast-location').value) loadWeather();
 refreshForecastReport();
}

function refreshForecastReport() {
 renderForecast(false);
 generateReport(false);
}

function forecastComparisonText(comparison) {
 if (!comparison) return 'No comparable prior forecast.';
 const {difference, priorDate, currentDate, version} = comparison;
 const movement = difference === 0 ? 'No change' : `${difference > 0 ? 'Up' : 'Down'} ${Math.abs(difference)} percentage point${Math.abs(difference) === 1 ? '' : 's'}`;
 return `${movement} from ${priorDate} to ${currentDate} (frozen baseline v${version}).`;
}
function escapeHtml(value){return String(value).replace(/[&<>'"]/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]))}
function generateReport(showToast=true){
 if(!lastForecast)renderForecast(false);
 const {input,result}=lastForecast,top=result.factors.slice(0,3),weatherReady=Boolean(activeWeather.metrics),overallConfidence=result.confidence>=85?'High':'Moderate',projectionConfidence=result.confidence>=90?'High':'Moderate',weatherConfidence=weatherReady?'Moderate':'Low',today=new Date().toLocaleDateString('en-GB',{day:'2-digit',month:'long',year:'numeric'}),basis=$('#report-period').value;
 const sectorKey={rail:'Rail',bridge:'Multimodal',waterway:'Waterway'}[input.sector],sectorComparison=delayStats('sector').find(item=>item.label===sectorKey),countryComparison=delayStats('country').find(item=>item.label===input.country),benchmarkConfidence=sectorComparison&&sectorComparison.count>=2?'Moderate':'Low';
 const benchmarkText=sectorComparison||countryComparison?`${sectorComparison?`The available ${sectorComparison.label.toLowerCase()} comparator averages ${sectorComparison.average} years of published delay across ${sectorComparison.count} project${sectorComparison.count===1?'':'s'}. `:''}${countryComparison?`${input.country}'s available comparator averages ${countryComparison.average} years across ${countryComparison.count} project${countryComparison.count===1?'':'s'}.`:''}`:'No comparable whole-project delay average is available for the selected country or sector in the current eight-project ECA evidence set.';
 const dominant=top[0]?.label.toLowerCase()||'currently evidenced assumptions',dist=result.distribution;
 const bluf=result.probability<45?`${input.name} has a high risk of missing its ${formatForecastDate(dist.contractDate)} contractual date, with an estimated ${result.probability}% on-time probability. The prudent P80 completion date is ${formatForecastDate(dist.p80)}, driven principally by ${dominant}; contract award or continued execution should be conditional on closing the highest-impact evidence gaps.`:result.probability<72?`${input.name} faces elevated delivery risk, with an estimated ${result.probability}% probability of completing by ${formatForecastDate(dist.contractDate)}. The P50 date is ${formatForecastDate(dist.p50)} and the prudent P80 date is ${formatForecastDate(dist.p80)}; ${dominant} should be addressed before the remaining timetable becomes difficult to reverse.`:`${input.name} currently shows a comparatively resilient delivery outlook, with an estimated ${result.probability}% on-time probability and a P80 completion date of ${formatForecastDate(dist.p80)}. This judgment remains conditional on the at-award baseline and execution evidence being verified.`;
 const driverText=top.length?top.map(f=>`${f.label.toLowerCase()} (−${f.points} points)`).join(', '):'no material rule deductions';
 const weatherText=weatherReady?`The selected seven-day forecast is rated ${activeWeather.label.toLowerCase()} exposure and applies a capped ${activeWeather.penalty}-point schedule adjustment${activeWeather.reasons.length?` for ${activeWeather.reasons.join(' and ')}`:''}. This is an operational near-term signal, not a climate projection.`:'Live weather was unavailable when this report was generated. No weather deduction was applied, which makes the short-horizon exposure incomplete.';
 $('#report-preview').innerHTML=`
  <header class="report-cover"><p class="report-kicker">IZERE · DELIVERY INTELLIGENCE</p><h1>${escapeHtml(input.name)}</h1><p class="report-meta">Procurement-to-delivery assessment · ${today} · ${escapeHtml(basis)}</p></header>
  <section class="report-section"><h2>1. BLUF — Bottom Line Up Front</h2><div class="report-bluf"><p>${escapeHtml(bluf)}</p><p id="forecast-comparison">${escapeHtml(forecastComparisonText(lastForecast.comparison))}</p></div></section>
  <section class="report-section"><h2>2. Key judgments</h2><ol class="judgment-list"><li><div><span class="confidence-tag ${overallConfidence.toLowerCase()}">${overallConfidence}</span>The current tender assumptions indicate a ${result.band.toLowerCase()} delivery profile, with ${result.probability}% on-time probability.</div></li><li><div><span class="confidence-tag ${projectionConfidence.toLowerCase()}">${projectionConfidence}</span>The most material forecast pressures are ${escapeHtml(driverText)}.</div></li><li><div><span class="confidence-tag ${weatherConfidence.toLowerCase()}">${weatherConfidence}</span>${weatherReady?`Near-term weather exposure is ${activeWeather.label.toLowerCase()} and changes the baseline by ${activeWeather.penalty} points.`:'Near-term weather exposure is not assessed because the live feed was unavailable.'}</div></li><li><div><span class="confidence-tag ${benchmarkConfidence.toLowerCase()}">${benchmarkConfidence}</span>${escapeHtml(benchmarkText)}</div></li></ol></section>
  <section class="report-section"><h2>3. Supporting analysis</h2><div class="analysis-theme"><strong>Distribution</strong><p>Contract date ${formatForecastDate(dist.contractDate)} · P50 ${formatForecastDate(dist.p50)} · P80 ${formatForecastDate(dist.p80)} · P90 ${formatForecastDate(dist.p90)}. The simulation used ${dist.runs.toLocaleString()} deterministic reference-class draws. Estimated cost is €${result.costP50}m at P50 and €${result.costP80}m at P80.</p></div><div class="analysis-theme"><strong>Administrative</strong><p>Permit readiness is ${input.permits}% and design maturity is ${input.design}%. The model penalises unresolved approvals and immature design because both can delay mobilisation, trigger scope changes and weaken cost certainty after award.</p></div><div class="analysis-theme"><strong>Commercial</strong><p>The ${escapeHtml(input.contractType.toUpperCase())} procurement assumes ${input.bidders} bidder${input.bidders===1?'':'s'} and a lowest bid ${input.bidDelta>0?'+':''}${input.bidDelta}% against the estimate. Limited competition or a materially low bid can signal exclusions or optimism that later reappears as claims.</p></div><div class="analysis-theme"><strong>Execution</strong><p>At the ${input.asOfDate||'current'} cut-off, physical completion is ${input.progress}%, SPI is ${input.spi.toFixed(2)}, CPI is ${input.cpi.toFixed(2)}, and change orders equal ${input.changeValue}% of budget. These metrics are excluded from the at-award forecast when progress is zero.</p></div><div class="analysis-theme"><strong>Technical</strong><p>The planned duration is ${input.duration} months against a ${result.benchmark}-month demonstration reference for ${escapeHtml(input.sectorLabel)} projects, with ${input.dependencies} critical external dependenc${input.dependencies===1?'y':'ies'}. ${escapeHtml(weatherText)}</p></div><div class="analysis-theme"><strong>Benchmark</strong><p>${escapeHtml(benchmarkText)} These averages are contextual comparators, not predictions for this project.</p></div><div class="analysis-theme"><strong>Financial</strong><p>Funding is ${input.funding?'reported as secured':'not yet reported as fully secured'}. Debt-to-GDP is recorded at ${input.debtGDP}% and the fiscal balance at ${input.fiscalBalance}% of GDP.</p></div></section>
  <section class="report-section"><h2>4. Implications — So what?</h2><div class="implication-grid"><div><strong>For the project sponsor</strong><p>Resolve the leading evidence gaps before award and assign named owners to permits, interfaces and funding conditions.</p></div><div><strong>For investors and funders</strong><p>Treat the ${result.costRisk}% cost-risk figure as a diligence trigger. Test contingency, drawdown conditions and governance capacity.</p></div><div><strong>Decision points to watch</strong><p>Final design freeze, permit clearance, bid reconciliation, funding authority and the mobilisation readiness review.</p></div></div><p><strong>Trends to monitor:</strong> bidder withdrawal, procurement challenge periods, permit slippage, inflation or scope changes, dependency-owner delays and worsening site-weather thresholds.</p></section>
  <section class="report-section"><h2>5. Sources & methods — SOFI</h2><ul class="source-list"><li>Frozen at-award profile and dated execution updates entered by the user.</li><li>European Court of Auditors, Special Report 02/2026, used as public EU megaproject context.</li><li>Country and sector averages derived from five audited projects with comparable whole-project delays; cross-border delays are attributed to every participating country.</li><li>Open-Meteo seven-day forecast for the selected project point${weatherReady?'':' (unavailable at generation time)'}.</li><li>Izere reference-class simulation v0.2: 2,000 deterministic draws with visible adjustments for project profile, institutions, execution performance and external shocks.</li></ul><p class="method-note"><strong>Limitations.</strong> This is a decision-support demonstrator, not a trained production model or contractual prediction. The reference sample is small, contextual fields are user-provided rather than automatically verified, and the coefficients require calibration against completed projects.</p></section>
  <section class="report-section"><h2>6. Confidence assessment</h2><table class="confidence-table"><thead><tr><th>Judgment</th><th>Confidence</th><th>Rationale</th></tr></thead><tbody><tr><td>Input-based delivery profile</td><td>${overallConfidence}</td><td>All core model fields are present; ${input.reference?'a tender reference is recorded':'the tender reference is not recorded'}.</td></tr><tr><td>On-time probability and delay range</td><td>${projectionConfidence}</td><td>Transparent rules and visible deductions, but coefficients are not yet calibrated on a completed-project dataset.</td></tr><tr><td>Country and sector delay benchmark</td><td>${benchmarkConfidence}</td><td>Arithmetic is traceable to published ECA figures, but the comparable sample is small and not representative of all EU infrastructure.</td></tr><tr><td>Cost-overrun risk proxy</td><td>Moderate</td><td>Consistent with schedule and bid-risk logic; not based on project-specific Monte Carlo cost data.</td></tr><tr><td>Near-term weather exposure</td><td>${weatherConfidence}</td><td>${weatherReady?'Current public forecast available, but limited to seven days and one location.':'Live forecast unavailable; no weather adjustment applied.'}</td></tr></tbody></table></section>
  <footer class="report-footer">Human review required before circulation or decision. Forecast confidence: ${result.confidence}%. Generated by Izere from the active evidence set.</footer>`;
 if(showToast)toast('Decision intelligence report generated');
}
renderBars();renderProjectList();renderSignals();renderTable();renderSignalBoard();renderEvidence();renderDelayBenchmarks();drawChart();bindProjectRows();
$$('.nav-item').forEach(n=>n.onclick=()=>navigate(n.dataset.view));$$('[data-go]').forEach(n=>n.onclick=()=>navigate(n.dataset.go));$$('[data-signal]').forEach(n=>n.onclick=()=>signalDetail(n.dataset.signal));$$('.period button').forEach(b=>b.onclick=()=>{$$('.period button').forEach(x=>x.classList.remove('active'));b.classList.add('active');toast(`Evidence view: ${b.textContent}`)});$$('.chips button').forEach(b=>b.onclick=()=>{$$('.chips button').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderTable(b.dataset.status,$('#project-search').value,$('#sector-filter').value)});$('#project-search').oninput=e=>renderTable($('.chips .active').dataset.status,e.target.value,$('#sector-filter').value);$('#sector-filter').onchange=e=>renderTable($('.chips .active').dataset.status,$('#project-search').value,e.target.value);$('#close-drawer').onclick=closeDrawer;$('#drawer-backdrop').onclick=closeDrawer;$('.menu').onclick=()=>$('.sidebar').classList.toggle('open');
const dialog=$('#upload-dialog');function openUpload(){dialog.showModal()}$('#upload-btn').onclick=openUpload;$('#evidence-upload').onclick=openUpload;$('#file-input').onchange=e=>{const f=e.target.files[0];if(f){$('#file-result').textContent=`Ready to ingest: ${f.name}`;$('#ingest-btn').disabled=false}};$('#ingest-btn').onclick=()=>{dialog.close();toast('Client evidence added to the demo audit trail');$('#file-input').value='';$('#file-result').textContent='';$('#ingest-btn').disabled=true};$('#filter-btn').onclick=()=>toast('Showing all signal priorities');$('#compare-btn').onclick=()=>{const count=$$('#projects-table input:checked').length;toast(count?`${count} project${count>1?'s':''} selected for comparison`:'Select at least one project')};$('#explain-btn').onclick=()=>signalDetail('S-01');$('#report-btn').onclick=()=>generateReport(true);$('#print-report').onclick=()=>window.print();
$('#forecast-reference').onchange=e=>selectForecastProject(e.target.value.trim());
$('#forecast-form').onsubmit=e=>{e.preventDefault();selectForecastProject($('#forecast-reference').value.trim());renderForecast(true);generateReport(false)};$('#load-example').onclick=loadRailBalticaExample;$('#freeze-baseline').onclick=freezeBaseline;$('#revise-baseline').onclick=()=>reviseBaseline(true);$('#forecast-location').onchange=loadWeather;['#forecast-design','#forecast-permits'].forEach(id=>$(id).oninput=updateRangeLabels);['#scenario-design','#scenario-permits','#scenario-duration'].forEach(id=>$(id).oninput=()=>syncScenario(false));$('#add-gap-evidence').onclick=openUpload;restoreBaseline();updateRangeLabels();renderForecast(false);generateReport(false);loadWeather();
if(document.modelContext?.registerTool){
 const ac=new AbortController();
 const register=tool=>Promise.resolve(document.modelContext.registerTool(tool,{signal:ac.signal})).catch(()=>{});
 register({name:'open_project_review',title:'Open project review',description:'Open the visible Izere project detail panel for a specified TFI project ID.',inputSchema:{type:'object',properties:{projectId:{type:'string'}},required:['projectId'],additionalProperties:false},annotations:{readOnlyHint:true,untrustedContentHint:false},execute(input){const p=projects.find(x=>x.id===input?.projectId);if(!p)throw new Error('Unknown projectId');projectDetail(p.id);return{projectId:p.id,name:p.name,score:p.score,status:p.status}}});
 register({name:'filter_project_portfolio',title:'Filter project portfolio',description:'Navigate to the visible EU infrastructure portfolio and filter it by Izere pressure band.',inputSchema:{type:'object',properties:{status:{type:'string',enum:['all','Lower pressure','Elevated','Critical']}},required:['status'],additionalProperties:false},annotations:{readOnlyHint:false,untrustedContentHint:false},execute(input){if(!['all','Lower pressure','Elevated','Critical'].includes(input?.status))throw new Error('Invalid status');navigate('projects');renderTable(input.status,'');$$('.chips button').forEach(b=>b.classList.toggle('active',b.dataset.status===input.status));return{status:input.status,visibleProjects:projects.filter(p=>input.status==='all'||p.status===input.status).length}}});
 register({name:'calculate_procurement_forecast',title:'Calculate procurement forecast',description:'Open the Izere forecast lab and calculate an explainable delivery outlook from tender-stage assumptions.',inputSchema:{type:'object',properties:{name:{type:'string'},sector:{type:'string',enum:['rail','road','tunnel','bridge','waterway','port','airport','energy','water','digital','social']},value:{type:'number'},duration:{type:'number'},design:{type:'number',minimum:0,maximum:100},permits:{type:'number',minimum:0,maximum:100},bidders:{type:'number',minimum:1},bidDelta:{type:'number'},dependencies:{type:'number',minimum:0},crossBorder:{type:'boolean'},funding:{type:'boolean'}},required:['name','sector','value','duration','design','permits','bidders','bidDelta','dependencies','crossBorder','funding'],additionalProperties:false},annotations:{readOnlyHint:false,untrustedContentHint:false},execute(input){selectForecastProject('');const ids={name:'forecast-name',sector:'forecast-sector',value:'forecast-value',duration:'forecast-duration',design:'forecast-design',permits:'forecast-permits',bidders:'forecast-bidders',bidDelta:'forecast-bid-delta',dependencies:'forecast-dependencies'};Object.entries(ids).forEach(([key,id])=>{$(`#${id}`).value=input[key]});$('#forecast-cross-border').checked=input.crossBorder;$('#forecast-funding').checked=input.funding;updateRangeLabels();navigate('forecast');renderForecast(false);return{name:input.name,...lastForecast.result}}});
}

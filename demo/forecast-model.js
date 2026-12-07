(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports) module.exports=api;
  else root.IzereForecast=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const clamp=(value,min,max)=>Math.min(max,Math.max(min,value));
  const round=value=>Math.round(value);
  const number=(value,fallback=0)=>Number.isFinite(Number(value))?Number(value):fallback;

  function weatherExposure(daily){
    if(!daily) return {penalty:0,label:'Unavailable',metrics:null,reasons:[]};
    const rain=Math.max(...(daily.precipitation_sum||[0]));
    const gust=Math.max(...(daily.wind_gusts_10m_max||[0]));
    const snow=(daily.snowfall_sum||[]).reduce((sum,value)=>sum+value,0);
    const minTemp=Math.min(...(daily.temperature_2m_min||[10]));
    let penalty=0;
    const reasons=[];
    if(rain>=25){penalty+=3;reasons.push('heavy rainfall');}else if(rain>=12){penalty+=1;reasons.push('material rainfall');}
    if(gust>=70){penalty+=3;reasons.push('high wind');}else if(gust>=50){penalty+=1;reasons.push('wind exposure');}
    if(snow>=2){penalty+=2;reasons.push('snowfall');}
    if(minTemp<=-3){penalty+=2;reasons.push('freeze conditions');}
    penalty=clamp(penalty,0,8);
    return {penalty,label:penalty>=5?'High':penalty>=2?'Watch':'Low',metrics:{rain:round(rain),gust:round(gust),snow:round(snow*10)/10,minTemp:round(minTemp)},reasons};
  }

  function addMonths(dateString,months){
    const date=new Date(`${dateString||'2027-01-01'}T12:00:00Z`);date.setUTCMonth(date.getUTCMonth()+Math.round(months));return date.toISOString().slice(0,10);
  }
  function seeded(seed){let state=(seed>>>0)||123456789;return()=>{state^=state<<13;state^=state>>>17;state^=state<<5;return((state>>>0)+1)/4294967297}}
  function simulate(input,probability,confidence){
    const duration=Math.max(6,number(input.duration,48)),progress=clamp(number(input.progress),0,100),referenceDelay=clamp(number(input.referenceDelay,20),-20,300),scale=Math.max(1.5,duration*(.045+Math.max(0,referenceDelay)/100*.07)*(1-progress*.0045)*(1+(100-confidence)/180));
    const p=clamp(probability/100,.02,.98),location=-scale*Math.log(p/(1-p)),rng=seeded(round(duration*97+number(input.value)*3+number(input.design)*11+progress*17+referenceDelay*23)),draws=[];
    for(let i=0;i<2000;i++){const u=clamp(rng(),.0001,.9999),delay=clamp(location+scale*Math.log(u/(1-u)),-duration*.15,duration*2);draws.push(delay)}
    draws.sort((a,b)=>a-b);const q=x=>Math.round(draws[Math.floor((draws.length-1)*x)]*10)/10,onTime=round(draws.filter(x=>x<=0).length/draws.length*100),contractDate=addMonths(input.startDate,duration);
    return{runs:draws.length,onTime,contractDate,p50:addMonths(contractDate,q(.5)),p80:addMonths(contractDate,q(.8)),p90:addMonths(contractDate,q(.9)),delayP50:q(.5),delayP80:q(.8),delayP90:q(.9)};
  }

  function calculate(rawInput,weatherPenalty=0){
    const input={...rawInput,design:number(rawInput.design,60),permits:number(rawInput.permits,60),bidders:number(rawInput.bidders,3),bidDelta:number(rawInput.bidDelta),duration:number(rawInput.duration,48),dependencies:number(rawInput.dependencies),stakeholders:number(rawInput.stakeholders,8),jurisdictions:number(rawInput.jurisdictions,1),institutionalQuality:number(rawInput.institutionalQuality,70),debtGDP:number(rawInput.debtGDP,60),fiscalBalance:number(rawInput.fiscalBalance,-3),electionMonths:number(rawInput.electionMonths,36),legalChallenges:number(rawInput.legalChallenges),referenceDelay:number(rawInput.referenceDelay,20),referenceCount:number(rawInput.referenceCount),progress:number(rawInput.progress),spi:number(rawInput.spi,1),cpi:number(rawInput.cpi,1),costGrowth:number(rawInput.costGrowth),resources:number(rawInput.resources,90),changeOrders:number(rawInput.changeOrders),changeValue:number(rawInput.changeValue),paymentDelay:number(rawInput.paymentDelay),rfiDays:number(rawInput.rfiDays,7),materialChange:number(rawInput.materialChange)};
    const benchmark={rail:60,road:36,tunnel:84,bridge:48,waterway:60,port:54,airport:48,energy:48,water:42,digital:24,social:36}[input.sector]||48;
    const factors=[];
    const add=(label,points,detail)=>{const value=round(points);if(value>0)factors.push({label,points:value,detail});return value};
    let deductions=0;
    deductions+=add('Design maturity',clamp((75-input.design)*.36,0,18),`${input.design}% complete; 75% is the tender-stage reference`);
    deductions+=add('Permit readiness',clamp((85-input.permits)*.34,0,18),`${input.permits}% ready; unresolved approvals can block mobilisation`);
    deductions+=add('Bid competition',input.bidders<=1?12:input.bidders===2?7:input.bidders===3?3:0,`${input.bidders} expected bidder${input.bidders===1?'':'s'}`);
    deductions+=add('Bid realism',input.bidDelta<=-20?12:input.bidDelta<=-10?6:input.bidDelta>=25?6:0,`${input.bidDelta>0?'+':''}${input.bidDelta}% against the estimate`);
    deductions+=add('Delivery timetable',clamp((benchmark-input.duration)*.38,0,15),`${input.duration} months versus a ${benchmark}-month ${input.sector} reference`);
    deductions+=add('Contract structure',{dbb:4,db:1,epc:2,ppp:5,framework:3}[input.contractType]||0,`${input.contractType||'unspecified'} procurement risk allocation`);
    deductions+=add('Site conditions',{normal:0,complex:6,brownfield:7,uncertain:12}[input.siteCondition]||0,`${input.siteCondition||'normal'} site conditions`);
    deductions+=add('Urban interface',input.setting==='urban'?3:input.setting==='mixed'?2:0,`${input.setting||'unspecified'} delivery setting`);
    deductions+=add('Stakeholder complexity',clamp((input.stakeholders-8)*.35,0,10),`${input.stakeholders} stakeholders recorded at award`);
    deductions+=add('Jurisdiction complexity',clamp((input.jurisdictions-1)*3,0,12),`${input.jurisdictions} jurisdictions involved`);
    deductions+=add('Cross-border governance',input.crossBorder?6:0,'Multiple national approvals and interfaces');
    deductions+=add('Funding certainty',input.funding?0:12,'Full funding is not yet secured');
    deductions+=add('Critical dependencies',clamp(input.dependencies*3,0,12),`${input.dependencies} ${input.dependencies===1?'dependency':'dependencies'} outside the core contract`);
    deductions+=add('Institutional capacity',clamp((65-input.institutionalQuality)*.28,0,10),`${input.institutionalQuality}/100 regional institutional-quality input`);
    deductions+=add('Fiscal headroom',(input.debtGDP>100?4:input.debtGDP>80?2:0)+(input.fiscalBalance<-6?4:input.fiscalBalance<-3?2:0),`Debt ${input.debtGDP}% and fiscal balance ${input.fiscalBalance}% of GDP`);
    deductions+=add('Political cycle',input.electionMonths<=12?5:input.electionMonths<=24?3:0,`Next election in ${input.electionMonths} months`);
    deductions+=add('Environmental approvals',{approved:0,pending:5,challenged:8,'not-started':12}[input.eiaStatus]||0,`${input.eiaStatus||'unrecorded'} EIA status`);
    deductions+=add('Legal challenges',clamp(input.legalChallenges*2.5,0,10),`${input.legalChallenges} current or anticipated challenges`);
    deductions+=add('Reference-class pressure',clamp((input.referenceDelay-10)*.08,0,12),`${input.referenceDelay}% median delay across ${input.referenceCount} comparators`);
    if(input.progress>0){
      deductions+=add('Schedule performance',clamp((1-input.spi)*50,0,20),`SPI ${input.spi.toFixed(2)} at ${input.progress}% completion`);
      deductions+=add('Cost performance',clamp((1-input.cpi)*38,0,15),`CPI ${input.cpi.toFixed(2)} at the reporting cut-off`);
      deductions+=add('Cost growth',clamp(Math.max(0,input.costGrowth-1)*1.5,0,10),`${input.costGrowth}% monthly cost growth`);
      deductions+=add('Resource utilisation',clamp((80-input.resources)/6,0,10),`${input.resources}% labour and equipment utilisation`);
      deductions+=add('Change orders',clamp(input.changeOrders*.12+input.changeValue*.35,0,12),`${input.changeOrders} orders worth ${input.changeValue}% of budget`);
      deductions+=add('Payment delay',clamp(input.paymentDelay/12,0,8),`${input.paymentDelay} days average payment delay`);
      deductions+=add('Coordination latency',clamp((input.rfiDays-14)/4,0,8),`${input.rfiDays} days average RFI turnaround`);
      deductions+=add('Contractor health',{strong:0,stable:0,watch:5,distressed:12}[input.contractorHealth]||0,`${input.contractorHealth||'unrecorded'} financial-health status`);
    }
    deductions+=add('Material prices',clamp((input.materialChange-8)*.35,0,10),`${input.materialChange}% sector-material price movement`);
    deductions+=add('Labour market',{normal:0,tight:3,severe:7}[input.labourMarket]||0,`${input.labourMarket||'normal'} regional labour market`);
    deductions+=add('Supply chain',{none:0,watch:2,material:5,critical:9}[input.supplyChain]||0,`${input.supplyChain||'none'} disruption classification`);
    const classifiedWeather=input.weatherEvent==='auto'?weatherPenalty:{normal:0,flood:8,heat:5,blizzard:8,wind:6}[input.weatherEvent]||0;
    deductions+=add('Weather exposure',clamp(classifiedWeather,0,8),input.weatherEvent==='auto'?'Live seven-day site exposure':`${input.weatherEvent||'normal'} event classification`);
    const probability=clamp(round(88-deductions),8,94);
    const delayLow=Math.max(1,round((100-probability)/11));
    const delayHigh=delayLow+Math.max(4,round((100-probability)/8));
    const costRisk=clamp(round(30+(100-probability)*.62+(input.bidDelta<=-10?5:0)),18,88);
    const band=probability>=72?'Lower risk':probability>=45?'Elevated risk':'High risk';
    const gaps=[];
    if(input.design<75)gaps.push({title:'Validate design maturity',detail:'Confirm quantities, interfaces and change exposure before award.'});
    if(input.permits<85)gaps.push({title:'Close the permit register',detail:'Name each approval, owner, target date and dependency.'});
    if(input.bidders<=3)gaps.push({title:'Test market capacity',detail:'Record supplier feedback and the reason for limited competition.'});
    if(Math.abs(input.bidDelta)>=10)gaps.push({title:'Reconcile the bid delta',detail:'Challenge exclusions, optimism and estimate assumptions.'});
    if(input.dependencies>0)gaps.push({title:'Evidence dependency owners',detail:'Link every external interface to an accountable owner and date.'});
    if(!input.funding)gaps.push({title:'Confirm funding authority',detail:'Do not treat anticipated funding as committed funding.'});
    if(!gaps.length)gaps.push({title:'Refresh reference data',detail:'Validate assumptions against comparable completed projects.'});
    if(input.referenceCount<10)gaps.push({title:'Expand the reference class',detail:`Only ${input.referenceCount} comparable completed projects are recorded.`});
    if(input.progress>0&&input.spi===1&&input.cpi===1)gaps.push({title:'Validate EVM inputs',detail:'SPI and CPI remain at default values despite reported execution progress.'});
    const confidence=clamp(94-(input.reference?0:5)-(input.value?0:8)-(input.duration?0:8)-(input.referenceCount<5?8:input.referenceCount<20?4:0)-(input.progress>0&&!input.asOfDate?5:0),48,94);
    const distribution=simulate(input,probability,confidence),value=number(input.value),costPressure=Math.max(0,(100-probability)*.22+(input.cpi<1?(1/input.cpi-1)*100:0)+Math.max(0,input.materialChange)*.2),costP50=round(value*(1+costPressure/100)),costP80=round(value*(1+(costPressure*1.55+8)/100));
    return {probability:distribution.onTime,readinessProbability:probability,delayLow:Math.max(0,round(distribution.delayP50)),delayHigh:Math.max(0,round(distribution.delayP80)),costRisk,confidence,band:distribution.onTime>=72?'Lower risk':distribution.onTime>=45?'Elevated risk':'High risk',deductions:round(deductions),factors:factors.sort((a,b)=>b.points-a.points),gaps,benchmark,distribution,costP50,costP80};
  }
  return {calculate,weatherExposure};
});

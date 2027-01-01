(()=>{
 const planner=document.querySelector('#slots')
 if(planner){
  const link=document.querySelector('#venueQuote')
  function calculate(){
   const [panels,minutes,slot,reserve]=Array.from(planner.querySelectorAll('input'),el=>el.valueAsNumber)
   const capacity=panels*Math.floor(minutes/slot)
   const valid=planner.checkValidity()&&reserve<=capacity
   planner.querySelector('output').value=valid?String(capacity-reserve):'—'
   link.href='partner-enquiry.html?service=venue'+(valid?'&count='+(capacity-reserve):'')
  }
  planner.addEventListener('input',calculate)
  calculate()
 }
 const topic=document.querySelector('#topic')
 if(!topic)return
 const form=topic.form,details=form.elements.details
 const names={venue:'Interview venue',sourcing:'Candidate sourcing',sponsor:'Guide sponsorship',ads:'Direct advertising',affiliate:'Affiliate programme',workshop:'Sponsored workshop'}
 const params=new URLSearchParams(location.search),kind=params.get('service'),count=params.get('count')
 if(Object.hasOwn(names,kind))topic.value=kind
 const placements={trade:'Trade test preparation',cv:'CV and work video tips',interview:'Interview checklists'}
 const placement=params.get('placement')
 const chosen=kind==='sponsor'&&Object.hasOwn(placements,placement)?placements[placement]:''
 const deal=document.querySelector('#deal'),wrap=document.querySelector('#dealWrap')
 const hint=document.querySelector('#briefHint')
 const models={
  ads:['Fixed placement','Monthly campaign'],
  affiliate:['Commission per sale','Fixed fee per sale','Hybrid fee and commission'],
  workshop:['Single session','Session series']
 }
 const briefs={
  ads:'Website, banner size, target page, dates and budget',
  affiliate:'Product URL, qualifying sale, commission, attribution window, returns and payout terms',
  workshop:'Company website, trainer, topic, language, dates and sponsor budget'
 }
 function refreshDeal(){
  if(!deal)return
  const choices=Object.hasOwn(models,topic.value)?models[topic.value]:[]
  wrap.hidden=hint.hidden=deal.disabled=!choices.length
  hint.textContent=choices.length?briefs[topic.value]:''
  deal.replaceChildren(new Option('Discuss terms · चर्चा करें · تفاوض',''),...choices.map(s=>new Option(s,s)))
 }
 refreshDeal()
 const modelPrefix=()=>deal&&!deal.disabled&&deal.value?'[Model: '+deal.value+'] ':''
 const prefixForTopic=()=>names[topic.value]?'[Quote: '+names[topic.value]+'] '+modelPrefix()+(topic.value==='sponsor'&&chosen?'[Guide: '+chosen+'] ':''):''
 const summary=document.querySelector('#guideChoice')
 const limit=()=>{
  if(summary){
   summary.hidden=topic.value!=='sponsor'||!chosen
   summary.textContent=chosen
  }
  const prefix=prefixForTopic()
  details.maxLength=1200-prefix.length
  details.setCustomValidity(details.value.length>details.maxLength?'Please shorten the message.':'')
 }
 if(kind==='venue'&&/^[1-9][0-9]{0,4}$/.test(count)&&+count<=72000&&!details.value)details.value='Planned attendance: '+count+'\n'
 topic.addEventListener('change',()=>{refreshDeal();limit()})
 deal?.addEventListener('change',limit)
 details.addEventListener('input',limit)
 form.addEventListener('formdata',e=>{
  if(names[topic.value])e.formData.set('details',prefixForTopic()+details.value.trim())
 })
 limit()
})()

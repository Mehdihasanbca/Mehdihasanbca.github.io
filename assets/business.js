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
 const names={venue:'Interview venue',sourcing:'Candidate sourcing',sponsor:'Guide sponsorship'}
 const params=new URLSearchParams(location.search),kind=params.get('service'),count=params.get('count')
 if(Object.hasOwn(names,kind))topic.value=kind
 const placements={trade:'Trade test preparation',cv:'CV and work video tips',interview:'Interview checklists'}
 const placement=params.get('placement')
 const chosen=kind==='sponsor'&&Object.hasOwn(placements,placement)?placements[placement]:''
 const prefixForTopic=()=>names[topic.value]?'[Quote: '+names[topic.value]+'] '+(topic.value==='sponsor'&&chosen?'[Guide: '+chosen+'] ':''):''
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
 topic.addEventListener('change',limit)
 details.addEventListener('input',limit)
 form.addEventListener('formdata',e=>{
  if(names[topic.value])e.formData.set('details',prefixForTopic()+details.value.trim())
 })
 limit()
})()

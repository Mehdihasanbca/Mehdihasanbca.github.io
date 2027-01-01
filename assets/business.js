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
 const limit=()=>{
  const prefix=names[topic.value]?'[Quote: '+names[topic.value]+'] ':''
  details.maxLength=1200-prefix.length
  details.setCustomValidity(details.value.length>details.maxLength?'Please shorten the message.':'')
 }
 if(kind==='venue'&&/^[1-9][0-9]{0,4}$/.test(count)&&+count<=72000&&!details.value)details.value='Planned attendance: '+count+'\n'
 topic.addEventListener('change',limit)
 details.addEventListener('input',limit)
 form.addEventListener('formdata',e=>{
  if(names[topic.value])e.formData.set('details','[Quote: '+names[topic.value]+'] '+details.value.trim())
 })
 limit()
})()

(()=>{
 const box=document.getElementById('compare')
 const fmt=new Intl.NumberFormat('en-AE',{maximumFractionDigits:2})
 function calculate(){
  const totals=Array.from(box.querySelectorAll('fieldset'),group=>{
   const values=Array.from(group.querySelectorAll('input'),i=>i.validity.valid?Math.round(i.valueAsNumber*100):NaN)
   const total=values.reduce((sum,v,i)=>sum+(i<2?v:-v),0)
   group.querySelector('output').value=Number.isFinite(total)?'AED '+fmt.format(total/100):'—'
   return total
  })
  const diff=totals[0]-totals[1]
  box.querySelector('[role=status]').textContent=!Number.isFinite(diff)?'Complete each field with an amount from 0 to 1,000,000 (up to two decimals).':diff===0?'Both offers leave the same amount.':'Offer '+(diff>0?'A':'B')+' leaves AED '+fmt.format(Math.abs(diff)/100)+' more per month.'
 }
 box.addEventListener('input',calculate)
 box.querySelector('button').onclick=()=>{box.querySelectorAll('input').forEach(i=>i.value=i.defaultValue);calculate()}
 box.hidden=false
 calculate()
})()

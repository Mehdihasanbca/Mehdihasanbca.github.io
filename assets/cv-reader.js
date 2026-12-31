// PDF.js 5.4.624, Apache 2.0. Run only on the applicant's device.
(() => {
 const form=document.querySelector('#candidate-apply-form, #builder')
 if(!form)return
 const input=form.elements.attachment, box=document.createElement('div')
 box.className='wide';box.setAttribute('role','status')
 input.parentElement.after(box)
 const say=(en,hi,ar)=>({hi,ar}[form.lang||document.documentElement.lang]||en)
 input.addEventListener('change',async()=>{
  const file=input.files[0]
  box.replaceChildren()
  if(!file||file.size>5242880||!file.name.toLowerCase().endsWith('.pdf'))return
  box.textContent=say('Reading on this device…','इस डिवाइस पर पढ़ रहे हैं…','تجري القراءة على جهازك…')
  let task,timer
  try{
   const pdf=await import('./pdfjs/pdf.min.mjs')
   pdf.GlobalWorkerOptions.workerSrc=new URL('./assets/pdfjs/pdf.worker.min.mjs',location.href).href
   task=pdf.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false,stopAtErrors:false})
   task.onPassword=()=>task.destroy()
   timer=setTimeout(()=>task.destroy(),15000)
   const doc=await task.promise
   let text=''
   for(let i=1;i<=Math.min(doc.numPages,5);i++){
    const page=await doc.getPage(i),content=await page.getTextContent()
    text+=content.items.map(a=>a.str+(a.hasEOL?'\n':' ')).join('')+'\n'
    page.cleanup()
   }
   if(file!==input.files[0])return
   const lines=text.split('\n').map(l=>l.trim()).filter(Boolean)
   const info={
    full_name:lines.slice(0,6).map(l=>l.replace(/^(?:full )?name\s*[:–-]\s*/i,'')).find(l=>/^[\p{L}\p{M}.']+(?: +[\p{L}\p{M}.']+){1,4}$/u.test(l)&&!/curriculum|vitae|resume|profile|career|objective|experience|biodata/i.test(l)),
    email:text.match(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/i)?.[0],
    phone:text.match(/\+?\d[\d ().-]{7,20}\d/)?.[0]?.replace(/[ ().-]/g,''),
    trade:text.match(/(?:trade|position|job title|designation)\s*[:–-]\s*([^\n]{2,80})/i)?.[1]
   }
   const found=Object.entries(info).filter(([k,v])=>v&&!form.elements[k].value&&v.length<=form.elements[k].maxLength)
   if(!found.length)throw Error()
   box.textContent=say('Review suggestions','सुझाव जाँचें','راجع الاقتراحات')
   for(const [k,v] of found){
    const b=document.createElement('button')
    b.type='button';b.className='row';b.style.cssText='width:100%;background:white;color:#123054;overflow-wrap:anywhere;text-align:start;cursor:pointer'
    b.textContent='+ '+form.elements[k].parentElement.firstChild.textContent+' · '+v
    b.onclick=()=>{if(!form.elements[k].value){form.elements[k].value=v;form.elements[k].dispatchEvent(new Event('input',{bubbles:true}))}b.remove()}
    box.append(b)
   }
  }catch(err){if(file===input.files[0])box.textContent=say('No suggestions. Enter your details manually.','जानकारी खुद भरें।','أدخل بياناتك يدوياً.')}
  finally{clearTimeout(timer);await task?.destroy().catch(()=>{})}
 })
})()

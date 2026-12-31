(()=>{
 const f=document.querySelector('#builder'),sheet=document.querySelector('#sheet')
 const presets=[
 ['#143956','work skills education training languages','List Gulf and home-country experience with dates.'],
 ['#171717','work education skills training languages','Use standard job titles and plain text.'],
 ['#8d3714','skills training work education languages','Name the tools, processes and tests you know.'],
 ['#084e65','skills work training education languages','Include vehicle types and diagnostic equipment.'],
 ['#14624c','work education skills training languages','Include accounting software and reporting duties.'],
 ['#702347','languages work skills training education','Mention guest services and languages spoken.'],
 ['#254aa1','training work skills languages education','List licence categories without ID numbers.'],
 ['#483385','education training skills work languages','Describe projects or internships under experience.'],
 ['#37445a','skills work education languages training','Include office software and coordination duties.'],
 ['#075855','languages skills work education training','Use Arabic or English. Each entry follows its own writing direction.']
 ]
 function add(tag,text){
  const el=document.createElement(tag)
  el.textContent=text
  el.dir='auto'
  sheet.append(el)
 }
 function render(){
  const field=k=>f.elements.namedItem(k),value=k=>field(k).value.trim()
  const i=Number(value('layout')),[color,order,hint]=presets[i]
  sheet.style.setProperty('--accent',color)
  sheet.dataset.design=i
  sheet.dir=i===9?'rtl':'ltr'
  const tips=[["खाड़ी देशों और अपने देश का अनुभव तारीखों के साथ लिखें।", "اذكر خبراتك في الخليج وبلدك مع التواريخ."], ["सामान्य पदनाम और सादा टेक्स्ट लिखें।", "استخدم مسميات وظيفية مألوفة ونصاً بسيطاً."], ["औज़ार, काम के तरीके और टेस्ट लिखें।", "اذكر الأدوات والعمليات والاختبارات التي تتقنها."], ["गाड़ियों के प्रकार और जाँच उपकरण लिखें।", "اذكر أنواع المركبات وأجهزة التشخيص."], ["अकाउंटिंग सॉफ़्टवेयर और रिपोर्ट की ज़िम्मेदारी लिखें।", "اذكر برامج المحاسبة ومهام إعداد التقارير."], ["अतिथि सेवा और भाषाएँ लिखें।", "اذكر خدمات الضيوف واللغات التي تتحدث بها."], ["लाइसेंस की श्रेणी लिखें, नंबर नहीं।", "اذكر فئات الرخص دون أرقام الهوية."], ["अनुभव में प्रोजेक्ट या इंटर्नशिप लिखें।", "اذكر المشاريع والتدريب العملي ضمن الخبرات."], ["ऑफ़िस सॉफ़्टवेयर और समन्वय का काम लिखें।", "اذكر البرامج المكتبية ومهام التنسيق."], ["अरबी या अंग्रेज़ी लिखें। टेक्स्ट के अनुसार दिशा बदलती है।", "اكتب بالعربية أو الإنجليزية. يتبع كل إدخال اتجاه النص."]]
  document.querySelector('#hint').textContent=({ar:tips[i][1],hi:tips[i][0]})[document.documentElement.lang]||hint
  sheet.replaceChildren()
  add('h2',value('full_name')||field('full_name').parentElement.firstChild.textContent)
  add('strong',value('trade')||field('trade').parentElement.firstChild.textContent)
  add('div',['phone','email','location'].map(value).filter(Boolean).join('  ·  '))
  for(const key of ['summary',...order.split(' ')]){
   if(!value(key))continue
   const label=field(key).parentElement.firstChild.textContent
   add('h3',label)
   add('p',value(key))
  }
 }
 f.addEventListener('input',render)
 f.addEventListener('change',render)
 document.querySelector('#pdf').onclick=()=>{if(f.reportValidity()){render();window.print()}}
 document.querySelector('#clear').onclick=()=>{
  if(confirm('Clear all entries? / सारी जानकारी मिटाएँ? / مسح البيانات؟')){
   f.reset();f.elements.attachment.dispatchEvent(new Event('change'));render()
  }
 }
 document.querySelector('.notice select').addEventListener('change',render)
 render()
})()

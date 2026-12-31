(() => {
  const form = document.querySelector('form[data-intake]');
  if (!form) return;
  const button = form.querySelector('button[type=submit]');
  const feedback = document.querySelector('#feedback');
  const file = form.elements.attachment;
  const job = new URLSearchParams(location.search).get('job')?.trim();
  const notice = document.querySelector('#job-info');
  let sending = false;
  function report(text,error=false) {
    feedback.textContent = text;
    feedback.toggleAttribute('data-error',error);
    feedback.focus();
  }
  async function verifyJob() {
    if (!job || !notice) return true;
    try {
      const target = (await loadAvcJobs()).find(j => j.id === job);
      if (target) {
        form.elements.job.value = target.id;
        notice.textContent = target.title + ' · ' + target.country + ' · ' + target.id;
        return true;
      }
      notice.textContent = 'This listing is no longer available. Open the job board or start a general profile.';
    } catch {
      notice.textContent = 'We could not check this job. Reload the page to try again.';
    }
    form.hidden = true;
    document.querySelector('#other-options').hidden = false;
    return false;
  }
  if (job && notice) {
    button.disabled = true;
    verifyJob().then(ok => { button.disabled = !ok; });
  }
  function validate() {
    for (const input of form.querySelectorAll('input[type=text],input[type=tel],textarea')) {
      input.setCustomValidity('');
      if (input.required && !input.value.trim()) input.setCustomValidity('Please complete this field.');
      if (input.type === 'tel' && !/^\+?[0-9 ()-]+$/.test(input.value.trim()))
        input.setCustomValidity('Enter a phone number with country code.');
      if (input.type === 'tel' && !/^\d{7,15}$/.test(input.value.replace(/\D/g,'')))
        input.setCustomValidity('Use 7 to 15 digits including your country code.');
    }
    const years = form.elements.years, gulf = form.elements.gulf;
    if (gulf) gulf.setCustomValidity(+gulf.value > +years.value ? 'Gulf experience cannot exceed total experience.' : '');
    if (file) file.setCustomValidity('');
  }
  form.addEventListener('input',validate);
  form.addEventListener('submit',async event => {
    event.preventDefault();
    if (sending) return;
    validate();
    if (!form.reportValidity()) return;
    sending = true;
    button.disabled = true;
    const caption = button.firstChild;
    const initial = caption.nodeValue;
    const language = document.querySelector('.language');
    if (language) language.disabled = true;
    caption.nodeValue = 'Checking…';
    try {
      const selected = file?.files[0];
      if (selected && (!/\.pdf$/i.test(selected.name) || selected.size > 5*1024*1024 ||
          await selected.slice(0,5).text() !== '%PDF-')) {
        file.setCustomValidity('Choose a PDF up to 5 MB or remove the attachment.');
        file.reportValidity();
        return;
      }
      if (!await verifyJob() || !form.reportValidity()) return;
      if (selected !== file?.files[0]) return report('The attachment changed. Review it and try again.',true);
      caption.nodeValue = 'Sending…';
      const response=await fetch(form.action,{method:'POST',body:new FormData(form),credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(45000)});
      if(!response.ok)throw Error();
      const {id,key}=await response.json();
      if(!id||!key)throw Error();
      form.hidden=true;
      report(({hi:'अनुरोध मिला। अपनी निजी कुंजी अभी सुरक्षित रखें। इसे साझा न करें।',ar:'تم استلام الطلب. احتفظ بالمفتاح الخاص الآن ولا تشاركه.'})[form.lang]||'Received. Save your private key now. Do not share it.');
      const receipt=document.createElement('p');
      receipt.dir='ltr';receipt.style.overflowWrap='anywhere';
      receipt.textContent=id+' · '+key;
      const save=document.createElement('a'),track=document.createElement('a');
      save.href=URL.createObjectURL(new Blob([receipt.textContent+'\n'+new URL('/track',form.action)],{type:'text/plain'}));
      save.download=id+'.txt';save.textContent='Save key ↓';
      track.href=new URL('/track',form.action);track.textContent='Track status ↗';track.rel='noreferrer';
      feedback.append(receipt,save,' · ',track);
      form.reset();
    } catch {
      report('Delivery could not be confirmed. Your entries are still here. Check with AVC before resending or email info@assignmentvenuecentre.me.',true);
    } finally {
      sending = false;
      button.disabled = false;
      caption.nodeValue = initial;
      if (language) language.disabled = false;
    }
  });
})();

// Localise form instructions without changing submitted field names or values.
(() => {
  const form = document.querySelector('[data-intake]');
  if (!form) return;
  const labels = {
    full_name:['नाम','الاسم الكامل'], phone:['देश के कोड के साथ फ़ोन','الهاتف مع رمز الدولة'],
    email:['ईमेल','البريد الإلكتروني'], location:['शहर या जिला','المدينة أو المنطقة'],
    trade:['पेशा या पद','المهنة أو المسمى الوظيفي'], destination:['पसंदीदा देश','الدولة المفضلة'],
    years:['कुल अनुभव (वर्ष)','إجمالي سنوات الخبرة'], gulf:['खाड़ी देशों का अनुभव (वर्ष)','سنوات الخبرة في الخليج'],
    notes:['हुनर और योग्यता','المهارات والمؤهلات'], attachment:['सीवी · PDF, अधिकतम 5 MB','السيرة الذاتية · PDF حتى 5 ميغابايت'],
    reference:['आवेदन का कोड','رقم الطلب'],role:['पेशा या पद','المهنة أو المسمى الوظيفي'],
    applied:['आवेदन की तारीख','تاريخ التقديم'], company:['कंपनी का नाम','اسم الشركة'],
    workplace:['शहर और देश','المدينة والدولة'], headcount:['कर्मचारियों की संख्या','عدد العمال المطلوب'],
    start:['काम शुरू करने की तारीख','تاريخ البدء المفضل'],terms:['वेतन, मुद्रा, काम के घंटे और सुविधाएँ','الراتب والعملة وساعات العمل والمزايا'],
    interview:['अनुभव, ट्रेड टेस्ट और इंटरव्यू की योजना','الخبرة واختبار المهارات وخطة المقابلات'],
    organisation:['संस्था का नाम','اسم المؤسسة'], details:['पेशे, तारीखें और ज़रूरी सहायता','المهن والمواعيد والدعم المطلوب']
  };
  const languages = document.createElement('select');
  languages.setAttribute('aria-label','Form language');
  for (const [value,text] of [['en','Form · English'],['hi','फ़ॉर्म · हिन्दी'],['ar','النموذج · العربية']]) languages.add(new Option(text,value));
  languages.className = 'language';
  form.before(languages);
  const entries = [];
  function save(node,pair) { entries.push([node,node.nodeValue,...pair]); }
  for (const input of form.querySelectorAll('label [name]')) {
    if (!labels[input.name]) continue;
    const suffix = input.required ? ['',''] : [' (वैकल्पिक)',' (اختياري)'];
    save(input.parentElement.firstChild,labels[input.name].map((v,i) => v+suffix[i]));
    if (['tel','email','number'].includes(input.type)) input.dir = 'ltr';
  }
  const groups = {
    '1. Your details':['1. आपकी जानकारी','١. بياناتك'],
    '2. Work experience':['2. काम का अनुभव','٢. الخبرة العملية'],
    'Your application':['आपका आवेदन','طلبك'],
    'Business contact':['संपर्क विवरण','بيانات التواصل'],
    '1. Company contact':['1. कंपनी का संपर्क','١. بيانات الشركة'],
    '2. Hiring requirements':['2. भर्ती की ज़रूरत','٢. متطلبات التوظيف']
  };
  for (const legend of form.querySelectorAll('legend')) save(legend.firstChild,groups[legend.textContent]);
  const consent = form.querySelector('.consent span');
  save(consent.firstChild,['मैं सहमत हूँ कि AVC RecruitOS के ज़रिए मेरी जानकारी इस अनुरोध और आगे के संपर्क के लिए AVC को भेजी जाए। मैंने यह पढ़ा है — ','أوافق على إرسال بياناتي عبر AVC RecruitOS إلى AVC لمعالجة طلبي والمتابعة. قرأت ']);
  save(consent.querySelector('a').firstChild,['गोपनीयता नीति','سياسة الخصوصية']);
  const note = form.querySelector('small');
  if (note) save(note.firstChild,['पासपोर्ट नंबर, बैंक की जानकारी या पहचान पत्र न भेजें। सीवी के सुझाव आपके डिवाइस पर पढ़े जाते हैं।','لا ترسل رقم الجواز أو بيانات البنك أو وثائق الهوية. تتم قراءة اقتراحات السيرة الذاتية على جهازك.']);
  save(form.querySelector('button[type=submit]').firstChild,['भेजें →','إرسال ←']);
  languages.onchange = () => {
    form.lang = languages.value;
    form.dir = form.lang === 'ar' ? 'rtl' : 'ltr';
    for (const entry of entries) entry[0].nodeValue = entry[languages.selectedIndex+1];
  };
  if (new URLSearchParams(location.search).get('lang') === 'hi') {
    languages.value = 'hi';
    languages.onchange();
  }
})();

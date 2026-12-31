(()=>{
const labels={"Free resume builder": ["मुफ़्त सीवी बनाएँ", "أنشئ سيرتك مجاناً"], "Visa & eMigrate checks": ["वीज़ा और eMigrate जाँचें", "التحقق من التأشيرات و eMigrate"], "Check a recruiting agent against the official register. Match the agency name and registration number.": ["एजेंसी का नाम और पंजीकरण नंबर सरकारी सूची से मिलाएँ।", "طابق اسم الوكالة ورقم تسجيلها مع السجل الرسمي."], "Use Track Application Status for a passport request.": ["पासपोर्ट आवेदन के लिए Track Application Status चुनें।", "اختر تتبع الطلب لمراجعة طلب جواز السفر."], "Register or follow up on a consular grievance abroad.": ["विदेश में कांसुलर शिकायत दर्ज करें या उसकी स्थिति देखें।", "سجل شكوى قنصلية في الخارج أو تابعها."], "Choose the enquiry type that matches your visa or application reference.": ["वीज़ा या आवेदन नंबर के अनुसार पूछताछ का विकल्प चुनें।", "اختر نوع الاستعلام المناسب لرقم التأشيرة أو الطلب."], "Use this for an issued visa. For a pending request use the enquiry portal.": ["जारी वीज़ा प्रिंट करें। लंबित आवेदन के लिए पूछताछ पोर्टल खोलें।", "لطباعة تأشيرة صادرة. للطلبات المعلقة استخدم الاستعلام."], "For Dubai choose GDRFA. For the other six emirates follow ICP. Choose application status or visa validity.": ["दुबई के लिए GDRFA और बाकी छह अमीरात के लिए ICP चुनें। आवेदन की स्थिति या वीज़ा की वैधता देखें।", "لدبي اختر الإدارة العامة للإقامة وشؤون الأجانب وللإمارات الأخرى اختر ICP. تحقق من حالة الطلب أو صلاحية التأشيرة."], "Choose Visa Inquiry and Printing for a visa record.": ["वीज़ा रिकॉर्ड के लिए Visa Inquiry and Printing चुनें।", "اختر الاستعلام عن التأشيرات وطباعتها."], "Track an eVisa application with the reference on your receipt.": ["रसीद पर दिए आवेदन नंबर से ई-वीज़ा जाँचें।", "تابع التأشيرة الإلكترونية برقم الطلب الموجود في الإيصال."], "Open the eVisa service to check an existing application.": ["पहले दिए आवेदन के लिए ई-वीज़ा सेवा खोलें।", "افتح خدمة التأشيرات الإلكترونية لمراجعة طلب سابق."], "Start at the Ministry of Interior portal and select the service for your visa type.": ["गृह मंत्रालय के पोर्टल पर अपने वीज़ा की सेवा चुनें।", "اختر الخدمة المناسبة لنوع التأشيرة في بوابة وزارة الداخلية."], "Check a Wafid medical report separately from visa approval.": ["मेडिकल रिपोर्ट और वीज़ा की मंज़ूरी अलग-अलग जाँचें।", "تحقق من التقرير الطبي بشكل منفصل عن موافقة التأشيرة."], "India": ["भारत", "الهند"], "Saudi Arabia": ["सऊदी अरब", "السعودية"], "UAE": ["यूएई", "الإمارات"], "Qatar": ["क़तर", "قطر"], "Oman": ["ओमान", "عُمان"], "Bahrain": ["बहरीन", "البحرين"], "Kuwait": ["कुवैत", "الكويت"], "Gulf medical": ["खाड़ी मेडिकल", "الفحص الطبي"], "Select a destination. Enter passport or application details only on the official site that opens. AVC does not issue visas.": ["देश चुनें। पासपोर्ट या आवेदन की जानकारी केवल खुलने वाली आधिकारिक वेबसाइट पर भरें। AVC वीज़ा जारी नहीं करता।", "اختر الوجهة. أدخل بيانات الجواز أو الطلب فقط على الموقع الرسمي الذي يفتح. لا يصدر AVC تأشيرات."], "Resume template": ["सीवी टेम्पलेट", "قالب السيرة"], "Read an existing PDF": ["पुरानी PDF से जानकारी लें", "قراءة ملف PDF"], "Text PDF up to 5 MB": ["टेक्स्ट PDF अधिकतम 5 MB", "ملف PDF نصي حتى 5 ميغابايت"], "Full name": ["पूरा नाम", "الاسم الكامل"], "Job title": ["पद", "المسمى الوظيفي"], "Phone": ["फ़ोन", "الهاتف"], "Email": ["ईमेल", "البريد الإلكتروني"], "City and country": ["शहर और देश", "المدينة والدولة"], "Profile": ["परिचय", "الملف المهني"], "Work experience": ["काम का अनुभव", "الخبرة العملية"], "Skills": ["कौशल", "المهارات"], "Education": ["शिक्षा", "التعليم"], "Training and certificates": ["प्रशिक्षण और प्रमाणपत्र", "التدريب والشهادات"], "Languages": ["भाषाएँ", "اللغات"], "Print / Save PDF": ["प्रिंट / PDF सेव करें", "طباعة / حفظ PDF"], "Clear": ["साफ़ करें", "مسح"], "Live preview · Empty fields stay off the PDF. Choose Save as PDF in the print dialog.": ["प्रीव्यू · खाली फ़ील्ड PDF में नहीं दिखेंगे। प्रिंट में Save as PDF चुनें।", "معاينة · لن تظهر الحقول الفارغة. اختر حفظ بصيغة PDF عند الطباعة."], "Choose a template and enter your name and job title. Your details stay on this device and disappear when you reload. Leave out passport and bank numbers.": ["टेम्पलेट चुनकर नाम और पद लिखें। जानकारी डिवाइस पर रहती है और रीलोड पर मिट जाती है। पासपोर्ट और बैंक नंबर न लिखें।", "اختر قالباً وأدخل اسمك ومهنتك. تبقى بياناتك على الجهاز وتُمسح عند إعادة التحميل. لا تكتب أرقام الجواز أو البنك."],
 "Skip to content": [
  "मुख्य सामग्री",
  "المحتوى الرئيسي"
 ],
 "Darbhanga, Bihar": [
  "दरभंगा, बिहार",
  "داربهانغا، بيهار"
 ],
 "Check an offer before you pay ↗": [
  "भुगतान से पहले ऑफ़र जाँचें ↗",
  "تحقق قبل الدفع ↗"
 ],
 "Verify AVC": [
  "AVC की जाँच",
  "تحقق من AVC"
 ],
 "Find jobs": [
  "नौकरी खोजें",
  "الوظائف"
 ],
 "Employers": [
  "नियोक्ता",
  "أصحاب العمل"
 ],
 "About AVC": [
  "हमारे बारे में",
  "عن AVC"
 ],
 "Contact": [
  "संपर्क",
  "اتصل بنا"
 ],
 "Track application ↗": [
  "आवेदन की स्थिति ↗",
  "تتبّع الطلب ↗"
 ],
 "Based in Darbhanga, Bihar, we help candidates prepare for work and employers organise interviews for roles in India and the Gulf.": [
  "दरभंगा, बिहार से हम भारत और खाड़ी देशों की नौकरियों के लिए उम्मीदवारों की तैयारी और नियोक्ताओं के इंटरव्यू आयोजन में मदद करते हैं।",
  "من داربهانغا في بيهار نساعد المتقدمين على الاستعداد للعمل وأصحاب العمل على تنظيم المقابلات لوظائف في الهند والخليج."
 ],
 "Our role": [
  "हमारी भूमिका",
  "دورنا"
 ],
 "We collect job requirements, help candidates explain their experience and coordinate interview dates. Hiring decisions rest with the employer. For overseas recruitment, check the responsible licensed recruiting agency before proceeding.": [
  "हम पदों की ज़रूरतें जुटाते हैं, अनुभव बताने में मदद करते हैं और इंटरव्यू की तारीख तय कराते हैं। चयन नियोक्ता करता है। विदेश जाने से पहले ज़िम्मेदार लाइसेंसधारी एजेंसी की जाँच करें।",
  "نجمع متطلبات الوظائف ونساعد المتقدمين على عرض خبراتهم وننسق المقابلات. يقرر صاحب العمل التوظيف. للعمل بالخارج تحقق أولاً من وكالة التوظيف المرخصة المسؤولة."
 ],
 "Meet the team": [
  "हमारी टीम",
  "فريقنا"
 ],
 "Mehdi Hasan, Founder": [
  "मेहदी हसन, संस्थापक",
  "مهدي حسن، المؤسس"
 ],
 "Contact the Darbhanga office before visiting to confirm your appointment and which documents to bring.": [
  "आने से पहले दरभंगा कार्यालय से समय और ज़रूरी कागज़ात की पुष्टि करें।",
  "قبل الزيارة تواصل مع مكتب داربهانغا لتأكيد الموعد والوثائق المطلوبة."
 ],
 "Office and directions": [
  "कार्यालय और रास्ता",
  "المكتب والاتجاهات"
 ],
 "Our services": [
  "हमारी सेवाएँ",
  "خدماتنا"
 ],
 "Check our details": [
  "हमारा विवरण जाँचें",
  "تحقق من بياناتنا"
 ],
 "Trust centre": [
  "भरोसा और सुरक्षा",
  "الثقة والسلامة"
 ],
 "Contact AVC": [
  "AVC से संपर्क",
  "تواصل مع AVC"
 ],
 "Darbhanga, Bihar, India": [
  "दरभंगा, बिहार, भारत",
  "داربهانغا، بيهار، الهند"
 ],
 "WhatsApp ↗": [
  "वॉट्सऐप ↗",
  "واتساب ↗"
 ],
 "Privacy": [
  "गोपनीयता",
  "الخصوصية"
 ],
 "Terms": [
  "शर्तें",
  "الشروط"
 ],
 "Services": [
  "सेवाएँ",
  "الخدمات"
 ],
 "Partners": [
  "साझेदार",
  "الشركاء"
 ],
 "Guides": [
  "मार्गदर्शिका",
  "الأدلة"
 ],
 "Candidates": [
  "उम्मीदवार",
  "المتقدمون"
 ],
 "Send your profile": [
  "प्रोफ़ाइल भेजें",
  "أرسل ملفك"
 ],
 "Tell us about your trade and the work you want. You can submit a profile even when there are no open jobs.": [
  "अपना पेशा और पसंद का काम बताएं। अभी कोई भर्ती खुली न हो तब भी प्रोफ़ाइल भेज सकते हैं।",
  "أخبرنا بمهنتك والعمل الذي تريده. يمكنك إرسال ملفك حتى عند عدم وجود شواغر."
 ],
 "Before you apply": [
  "आवेदन से पहले",
  "قبل التقديم"
 ],
 "AVC coordinates applications and interviews. For overseas roles, verify the licensed recruiting agency before proceeding. Sending a profile does not guarantee a job or visa.": [
  "AVC आवेदन और इंटरव्यू में मदद करता है। विदेश के लिए पहले लाइसेंसधारी भर्ती एजेंसी जाँचें। प्रोफ़ाइल भेजने से नौकरी या वीज़ा की गारंटी नहीं मिलती।",
  "ينسق AVC الطلبات والمقابلات. للوظائف الخارجية تحقق من وكالة التوظيف المرخصة. إرسال ملفك لا يضمن وظيفة أو تأشيرة."
 ],
 "Request an update": [
  "स्थिति पूछें",
  "اطلب تحديثاً"
 ],
 "Interview preparation": [
  "इंटरव्यू की तैयारी",
  "الاستعداد للمقابلة"
 ],
 "Check a recruiter": [
  "भर्ती एजेंसी जाँचें",
  "تحقق من جهة التوظيف"
 ],
 "Contact our published number independently to confirm a caller or offer before sharing documents.": [
  "कागज़ात भेजने से पहले हमारे प्रकाशित नंबर पर खुद कॉल करके ऑफ़र या कॉल करने वाले की पुष्टि करें।",
  "اتصل برقمنا المنشور بنفسك للتحقق من المتصل أو العرض قبل مشاركة المستندات."
 ],
 "Call +91 9162530999": [
  "कॉल करें ‎+91 9162530999",
  "اتصل على ‎+91 9162530999"
 ],
 "Report a concern": [
  "शिकायत दर्ज करें",
  "أبلغ عن مشكلة"
 ],
 "Interview venue": [
  "इंटरव्यू का स्थान",
  "مكان المقابلة"
 ],
 "Confirm the address, date and required tools with AVC before travelling.": [
  "निकलने से पहले AVC से पता, तारीख और ज़रूरी औज़ारों की जानकारी लें।",
  "أكد العنوان والتاريخ والأدوات المطلوبة مع AVC قبل السفر."
 ],
 "Office details": [
  "कार्यालय की जानकारी",
  "بيانات المكتب"
 ],
 "Email the team": [
  "ईमेल करें",
  "راسل الفريق"
 ],
 "Candidate support": [
  "उम्मीदवार सहायता",
  "دعم المتقدمين"
 ],
 "Prepare for your next job": [
  "अगली नौकरी की तैयारी करें",
  "استعد لوظيفتك القادمة"
 ],
 "Look for a role, send your experience and prepare for the interview. Keep a copy of the job reference for follow-up.": [
  "पद खोजें, अनुभव भेजें और इंटरव्यू की तैयारी करें। आगे की बातचीत के लिए नौकरी का कोड सँभालें।",
  "ابحث عن وظيفة وأرسل خبرتك واستعد للمقابلة. احتفظ برقم الوظيفة للمتابعة."
 ],
 "Find jobs →": [
  "नौकरी खोजें →",
  "ابحث عن وظيفة ←"
 ],
 "Before you travel": [
  "यात्रा से पहले",
  "قبل السفر"
 ],
 "Check an overseas job offer": [
  "विदेशी नौकरी का ऑफ़र जाँचें",
  "تحقق من عرض العمل بالخارج"
 ],
 "Prepare your CV": [
  "सीवी तैयार करें",
  "جهز سيرتك الذاتية"
 ],
 "Check your documents": [
  "कागज़ात जाँचें",
  "راجع مستنداتك"
 ],
 "Trade guides": [
  "पेशेवार जानकारी",
  "أدلة المهن"
 ],
 "Pipe fitting": [
  "पाइप फिटिंग",
  "تركيب الأنابيب"
 ],
 "Scaffolding": [
  "स्कैफ़ोल्डिंग",
  "السقالات"
 ],
 "Candidate stories": [
  "उम्मीदवारों के अनुभव",
  "تجارب المتقدمين"
 ],
 "Support in Bihar": [
  "बिहार में सहायता",
  "الدعم في بيهار"
 ],
 "Darbhanga": [
  "दरभंगा",
  "داربهانغا"
 ],
 "Madhubani": [
  "मधुबनी",
  "مادهوباني"
 ],
 "Muzaffarpur": [
  "मुज़फ़्फ़रपुर",
  "مظفربور"
 ],
 "Patna": [
  "पटना",
  "باتنا"
 ],
 "Samastipur": [
  "समस्तीपुर",
  "ساماستيبور"
 ],
 "Your application": [
  "आपका आवेदन",
  "طلبك"
 ],
 "For an application update, have your job title and reference ready. For a hiring enquiry, include the roles and headcount.": [
  "स्थिति पूछने के लिए पद और रेफ़रेंस तैयार रखें। भर्ती के लिए पद और कर्मचारियों की संख्या बताएं।",
  "للمتابعة جهّز المسمى الوظيفي والرقم المرجعي. للتوظيف اذكر الوظائف والأعداد المطلوبة."
 ],
 "Speak to the team": [
  "टीम से बात करें",
  "تحدث مع الفريق"
 ],
 "WhatsApp AVC": [
  "AVC को वॉट्सऐप करें",
  "راسل AVC على واتساب"
 ],
 "Visit by appointment": [
  "समय लेकर आएँ",
  "الزيارة بموعد"
 ],
 "Kamtaul Road, Madhupur, Darbhanga, Bihar 847306, India": [
  "कमतौल रोड, मधुपुर, दरभंगा, बिहार 847306, भारत",
  "طريق كامتول، مادهوبور، داربهانغا، بيهار 847306، الهند"
 ],
 "Confirm your interview venue and time before travelling.": [
  "यात्रा से पहले इंटरव्यू का स्थान और समय पक्का करें।",
  "أكد مكان المقابلة ووقتها قبل السفر."
 ],
 "Open Google Maps": [
  "गूगल मैप खोलें",
  "افتح خرائط جوجل"
 ],
 "Enquiries": [
  "पूछताछ",
  "الاستفسارات"
 ],
 "Send hiring requirements": [
  "भर्ती की ज़रूरत भेजें",
  "أرسل متطلبات التوظيف"
 ],
 "Partner enquiries": [
  "साझेदारी की पूछताछ",
  "استفسارات الشراكة"
 ],
 "Tell us who you need": [
  "किस पद के लिए भर्ती करनी है?",
  "من تحتاج إلى توظيفه؟"
 ],
 "Share a role, location and headcount. Our team will use these details to discuss candidate sourcing and interviews.": [
  "पद, जगह और संख्या बताएं। टीम उम्मीदवार तलाशने और इंटरव्यू की व्यवस्था पर बात करेगी।",
  "حدد الوظيفة والموقع والعدد لنناقش البحث عن مرشحين وتنظيم المقابلات."
 ],
 "Hiring for several roles?": [
  "कई पदों पर भर्ती?",
  "توظيف لعدة مهن؟"
 ],
 "Send a role-by-role breakdown to our team. Include salary currency, shift hours, accommodation and the expected start date.": [
  "हर पद के लिए वेतन की मुद्रा, शिफ्ट के घंटे, आवास और काम शुरू होने की संभावित तारीख भेजें।",
  "أرسل تفاصيل كل وظيفة مع عملة الراتب وساعات الوردية والسكن وتاريخ البدء المتوقع."
 ],
 "Interview planning": [
  "इंटरव्यू की योजना",
  "تخطيط المقابلة"
 ],
 "Interview coordination": [
  "इंटरव्यू का समन्वय",
  "تنسيق المقابلات"
 ],
 "Plan your next hiring drive": [
  "अगली भर्ती की योजना बनाएँ",
  "خطط لحملة التوظيف المقبلة"
 ],
 "Tell us which trades you need, where the work is based and how many people you want to interview.": [
  "ज़रूरी पेशे, काम की जगह और इंटरव्यू के लिए उम्मीदवारों की संख्या बताएं।",
  "حدد المهن المطلوبة وموقع العمل وعدد من تريد مقابلتهم."
 ],
 "Send hiring requirements →": [
  "भर्ती की ज़रूरत भेजें →",
  "أرسل متطلبات التوظيف ←"
 ],
 "From job brief to interview": [
  "पद के विवरण से इंटरव्यू तक",
  "من وصف الوظيفة إلى المقابلة"
 ],
 "Share the pay, working hours and benefits for each role. We can then discuss how to find suitable candidates, what experience to check and where to host interviews.": [
  "हर पद का वेतन, घंटे और सुविधाएँ बताएं। फिर उम्मीदवारों की तलाश, अनुभव की जाँच और इंटरव्यू की जगह तय करेंगे।",
  "شارك الراتب والساعات والمزايا لكل وظيفة لنناقش إيجاد المرشحين والخبرة المطلوبة ومكان المقابلة."
 ],
 "Candidate sourcing": [
  "उम्मीदवारों की तलाश",
  "البحث عن مرشحين"
 ],
 "Employer support": [
  "नियोक्ता सहायता",
  "دعم أصحاب العمل"
 ],
 "Hiring by trade": [
  "पेशे के अनुसार भर्ती",
  "التوظيف حسب المهنة"
 ],
 "Electricians": [
  "इलेक्ट्रीशियन",
  "كهربائيون"
 ],
 "Welders": [
  "वेल्डर",
  "لحامون"
 ],
 "HVAC technicians": [
  "एसी तकनीशियन",
  "فنيو التكييف والتبريد"
 ],
 "Plumbers": [
  "प्लंबर",
  "سباكون"
 ],
 "Talk to our team": [
  "टीम से बात करें",
  "تحدث مع فريقنا"
 ],
 "Employer checklist": [
  "नियोक्ता की चेकलिस्ट",
  "قائمة صاحب العمل"
 ],
 "India & the Gulf": [
  "भारत और खाड़ी देश",
  "الهند والخليج"
 ],
 "Find work in": [
  "अपने हुनर का",
  "ابحث عن عمل"
 ],
 "your trade": [
  "काम खोजें",
  "في مهنتك"
 ],
 "Check openings, prepare for interviews and follow your application with help from our team in Darbhanga.": [
  "दरभंगा की हमारी टीम की मदद से नौकरियाँ देखें, इंटरव्यू की तैयारी करें और आवेदन की स्थिति जानें।",
  "اطّلع على الشواغر واستعد للمقابلات وتابع طلبك بمساعدة فريقنا في داربهانغا."
 ],
 "Hire workers": [
  "कर्मचारी खोजें",
  "وظّف عمالاً"
 ],
 "Welding & electrical trades": [
  "वेल्डिंग और बिजली का काम",
  "اللحام والكهرباء"
 ],
 "Job board": [
  "नौकरी बोर्ड",
  "لوحة الوظائف"
 ],
 "Current openings": [
  "अभी खुली नौकरियाँ",
  "الشواغر الحالية"
 ],
 "Visit the job board →": [
  "सभी नौकरियाँ देखें →",
  "عرض الوظائف ←"
 ],
 "Submit your profile →": [
  "प्रोफ़ाइल भेजें →",
  "أرسل ملفك ←"
 ],
 "Job updates on WhatsApp ↗": [
  "वॉट्सऐप पर नौकरी की खबरें ↗",
  "تحديثات الوظائف على واتساب ↗"
 ],
 "For candidates": [
  "उम्मीदवारों के लिए",
  "للمتقدمين"
 ],
 "Before your interview": [
  "इंटरव्यू से पहले",
  "قبل المقابلة"
 ],
 "Check the job terms and recruiting agency. For overseas roles, confirm who will handle your recruitment before sharing documents.": [
  "नौकरी की शर्तें और एजेंसी जाँचें। विदेश के लिए कागज़ात देने से पहले भर्ती की ज़िम्मेदार एजेंसी पक्की करें।",
  "راجع شروط العمل والوكالة. للعمل بالخارج تأكد ممن سيتولى التوظيف قبل مشاركة مستنداتك."
 ],
 "Estimate your salary": [
  "वेतन का अनुमान",
  "تقدير الراتب"
 ],
 "Track your application": [
  "आवेदन की स्थिति देखें",
  "تتبّع طلبك"
 ],
 "For employers": [
  "नियोक्ताओं के लिए",
  "لأصحاب العمل"
 ],
 "Plan a hiring drive": [
  "भर्ती की योजना बनाएँ",
  "خطط لحملة توظيف"
 ],
 "Share the trades, number of workers, work location and interview dates. Our team can help source candidates and coordinate your interview venue.": [
  "पेशे, संख्या, जगह और तारीखें भेजें। हमारी टीम उम्मीदवार तलाशने और इंटरव्यू की जगह तय करने में मदद करेगी।",
  "شارك المهن وعدد العمال والموقع وتواريخ المقابلات لنساعدك في إيجاد مرشحين وتنسيق مكان المقابلة."
 ],
 "Find a job": [
  "नौकरी खोजें",
  "ابحث عن وظيفة"
 ],
 "Check the pay, requirements and closing date before you apply.": [
  "आवेदन से पहले वेतन, योग्यता और अंतिम तारीख जाँचें।",
  "راجع الراتب والمتطلبات والموعد النهائي قبل التقديم."
 ],
 "Checking openings…": [
  "नौकरियाँ देख रहे हैं…",
  "جارٍ التحقق…"
 ],
 "Closing soonest": [
  "अंतिम तारीख पहले",
  "الأقرب للإغلاق"
 ],
 "Newest first": [
  "नई नौकरियाँ पहले",
  "الأحدث أولاً"
 ],
 "Try again": [
  "फिर कोशिश करें",
  "حاول مجدداً"
 ],
 "Enable JavaScript to see current openings or contact AVC.": [
  "नौकरी देखने के लिए जावास्क्रिप्ट चालू करें या AVC से बात करें।",
  "فعّل جافاسكربت أو اتصل بنا."
 ],
 "WhatsApp job updates ↗": [
  "वॉट्सऐप पर नौकरी की खबरें ↗",
  "تحديثات الوظائف عبر واتساب ↗"
 ],
 "Verify a recruiter": [
  "भर्ती एजेंसी जाँचें",
  "تحقق من جهة التوظيف"
 ],
 "Interview checklists": [
  "इंटरव्यू सूची",
  "قوائم المقابلات"
 ],
 "Salary calculator": [
  "वेतन कैलकुलेटर",
  "حاسبة الراتب"
 ],
 "Send a partner enquiry": [
  "साझेदारी की पूछताछ भेजें",
  "أرسل استفسار شراكة"
 ],
 "Tell us about your organisation and the type of support you need.": [
  "संस्था और ज़रूरी मदद के बारे में बताएं।",
  "أخبرنا عن مؤسستك والدعم المطلوب."
 ],
 "Protect candidate details": [
  "उम्मीदवारों की जानकारी सुरक्षित रखें",
  "احمِ بيانات المرشحين"
 ],
 "Do not include passport numbers, CVs or candidate phone numbers in this enquiry.": [
  "इसमें पासपोर्ट नंबर, सीवी या उम्मीदवार के फ़ोन नंबर न दें।",
  "لا تدرج أرقام الجوازات أو السير الذاتية أو هواتف المرشحين في الاستفسار."
 ],
 "Recruitment partners": [
  "भर्ती साझेदार",
  "شركاء التوظيف"
 ],
 "Coordinate an interview drive": [
  "इंटरव्यू अभियान का समन्वय",
  "نسق حملة مقابلات"
 ],
 "We work with recruitment teams on sourcing, scheduling and venue arrangements in Darbhanga.": [
  "हम दरभंगा में भर्ती टीमों के साथ उम्मीदवार तलाशने, समय और जगह तय करने में मदद करते हैं।",
  "نتعاون مع فرق التوظيف لتوفير المرشحين وتنظيم المواعيد والمواقع في داربهانغا."
 ],
 "What to include": [
  "क्या भेजें",
  "ما المطلوب؟"
 ],
 "Send your agency name, business contact, relevant licence details, trades, number of candidates and preferred interview dates. Please leave candidate records out of the first message.": [
  "एजेंसी का नाम, संपर्क, लाइसेंस की जानकारी, पेशे, संख्या और तारीखें भेजें। पहले संदेश में उम्मीदवारों के रिकॉर्ड न दें।",
  "أرسل اسم الوكالة وبيانات الاتصال والترخيص والمهن والأعداد والتواريخ المفضلة. لا ترسل سجلات المرشحين في أول رسالة."
 ],
 "Contact the partnership team →": [
  "साझेदारी टीम से संपर्क →",
  "تواصل مع فريق الشراكة ←"
 ],
 "Plan the interview": [
  "इंटरव्यू की योजना बनाएँ",
  "خطط للمقابلة"
 ],
 "Partner resources": [
  "साझेदार संसाधन",
  "موارد الشركاء"
 ],
 "Employer services": [
  "नियोक्ता सेवाएँ",
  "خدمات أصحاب العمل"
 ],
 "Recruitment support": [
  "भर्ती सहायता",
  "دعم التوظيف"
 ],
 "Choose the help you need, from preparing a CV to coordinating a trade interview.": [
  "सीवी तैयार करने से ट्रेड इंटरव्यू तक अपनी ज़रूरत चुनें।",
  "اختر ما تحتاج إليه من إعداد السيرة إلى تنسيق المقابلة المهنية."
 ],
 "CV and profile support": [
  "सीवी और प्रोफ़ाइल सहायता",
  "دعم السيرة والملف المهني"
 ],
 "Document guidance": [
  "कागज़ात की जानकारी",
  "إرشادات المستندات"
 ],
 "Application coordination": [
  "आवेदन का समन्वय",
  "تنسيق الطلبات"
 ],
 "Workforce requirements": [
  "कर्मचारियों की ज़रूरत",
  "احتياجات العمالة"
 ],
 "Get started": [
  "शुरुआत करें",
  "ابدأ"
 ],
 "Application support": [
  "आवेदन सहायता",
  "دعم الطلبات"
 ],
 "Check with private key →": [
  "निजी कुंजी से जाँचें →",
  "تحقق بالمفتاح الخاص ←"
 ],
 "Lost your key or applied earlier? AVC checks requests manually. Use the phone number from your application so the team can match your enquiry.": [
  "कुंजी खो गई या पहले आवेदन किया था? AVC की टीम अनुरोध जाँचती है। आवेदन वाला फ़ोन नंबर इस्तेमाल करें।",
  "فقدت المفتاح أو قدمت سابقاً؟ يراجع الفريق الطلبات يدوياً. استخدم رقم هاتف الطلب الأصلي."
 ],
 "No reference code?": [
  "रेफ़रेंस कोड नहीं है?",
  "ليس لديك رقم مرجعي؟"
 ],
 "Leave that field blank. If you used the old registration page, the team may need to confirm your details. Do not send your passport or bank information.": [
  "इसे खाली छोड़ें। पुराने पंजीकरण के लिए टीम जानकारी की पुष्टि कर सकती है। पासपोर्ट या बैंक की जानकारी न भेजें।",
  "اتركه فارغاً. قد يحتاج الفريق لتأكيد بيانات التسجيل القديم. لا ترسل جوازك أو معلوماتك المصرفية."
 ],
 "No current openings listed. You can still submit your profile for future roles.": [
  "अभी भर्ती नहीं है। आगे के लिए अपनी प्रोफ़ाइल भेज सकते हैं।",
  "لا توجد شواغر حالياً. يمكنك إرسال ملفك للفرص المقبلة."
 ],
 "We couldn’t load openings here.": [
  "नौकरियाँ नहीं खुल सकीं।",
  "تعذر عرض الشواغر."
 ],
 "No current openings": [
  "अभी कोई भर्ती नहीं है",
  "لا توجد شواغر حالياً"
 ],
 "We list jobs here while applications are open.": [
  "यहाँ आवेदन के लिए खुली नौकरियाँ दिखती हैं।",
  "نعرض الوظائف أثناء فترة التقديم."
 ],
 "Submit your profile for future roles or follow our WhatsApp channel for new listings.": [
  "आगे के लिए प्रोफ़ाइल भेजें या वॉट्सऐप चैनल से जुड़ें।",
  "أرسل ملفك لفرص مقبلة أو تابع قناتنا على واتساب."
 ],
 "Unable to load jobs": [
  "नौकरियाँ नहीं खुलीं",
  "تعذر عرض الوظائف"
 ],
 "Check your connection and try again.": [
  "इंटरनेट जाँचकर फिर कोशिश करें।",
  "تحقق من الاتصال وحاول مجدداً."
 ],
 "Job title or reference": [
  "पद या रेफ़रेंस",
  "المسمى أو المرجع"
 ],
 "Country": [
  "देश",
  "الدولة"
 ],
 "All countries": [
  "सभी देश",
  "كل الدول"
 ],
 "Trade": [
  "पेशा",
  "المهنة"
 ],
 "All trades": [
  "सभी पेशे",
  "كل المهن"
 ],
 "Clear filters": [
  "फ़िल्टर हटाएँ",
  "مسح الفلاتر"
 ],
 "No matching jobs": [
  "ऐसी नौकरी नहीं मिली",
  "لم نجد وظائف مطابقة"
 ],
 "Try a different spelling or clear the filters.": [
  "दूसरे शब्द या बिना फ़िल्टर खोजें।",
  "جرب تهجئة أخرى أو امسح الفلاتر."
 ],
 "Save key ↓": [
  "कुंजी सेव करें ↓",
  "احفظ المفتاح ↓"
 ],
 "Track status ↗": [
  "स्थिति देखें ↗",
  "تتبع الطلب ↗"
 ],
 "Delivery could not be confirmed. Your entries are still here. Check with AVC before resending or email info@assignmentvenuecentre.me.": [
  "पुष्टि नहीं हुई। दोबारा भेजने से पहले AVC से संपर्क करें।",
  "تعذر التأكيد. تواصل مع AVC قبل إعادة الإرسال."
 ]
};
const picker=document.querySelector('.language')||document.createElement('select')
if(!picker.options.length)for(const lang of ['en','hi','ar'])picker.add(new Option(lang,lang))
;['English','हिन्दी','العربية'].forEach((v,i)=>picker.options[i].textContent=v)
picker.setAttribute('aria-label','Language / भाषा / اللغة')
picker.style.cssText='background:white;color:#102c46;width:auto;min-height:32px;max-width:100%;padding:4px 6px;margin:0;font:600 14px system-ui;border-radius:6px'
const bar=document.querySelector('.notice .wrap')
bar.style.flexWrap='wrap'
bar.append(picker)
const style=document.createElement('style')
style.textContent='html:not(:lang(en)) :is(h1,h2,.tag,legend){letter-spacing:normal;line-height:1.27}html:not(:lang(en)) header,html:not(:lang(en)) nav{flex-wrap:wrap}html[dir=rtl] .skip:not(:focus){left:auto;right:-200vw}html[dir=rtl] a[href^="tel:"]{direction:ltr;unicode-bidi:isolate}html:not(:lang(en)) :is(.track,.btn,.actions a){white-space:normal}html:not(:lang(en)) :is(h1,h2,a,p){overflow-wrap:anywhere}html[dir=rtl] .notice span{margin-right:0;margin-left:auto}'
document.head.append(style)
let preferred
try{preferred=localStorage.getItem('avc-lang')}catch{}
const language=new URLSearchParams(location.search).get('lang')||preferred
picker.value=['ar','hi'].includes(language)?language:'en'
const original=new WeakMap()
const watcher=new MutationObserver(records=>{
 for(const record of records)for(const node of record.addedNodes)translate(node)
})
function translate(root){
 const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
 function apply(n){
  if(!n.parentElement||n.parentElement.closest('script,style,textarea,[data-intake],.language'))return
  const raw=original.get(n)||n.nodeValue
  const v=labels[raw.trim().replace(/\s+/g,' ')]
  if(!Array.isArray(v))return
  original.set(n,raw)
  n.nodeValue=picker.selectedIndex?raw.replace(raw.trim(),v[picker.selectedIndex-1]):raw
 }
 if(root.nodeType===3)apply(root)
 else while(walk.nextNode())apply(walk.currentNode)
}
function change(){
 document.documentElement.lang=picker.value
 document.documentElement.dir=picker.value==='ar'?'rtl':'ltr'
 translate(document.body)
 try{localStorage.setItem('avc-lang',picker.value)}catch{}
}
picker.addEventListener('change',change)
picker.dispatchEvent(new Event('change'))
watcher.observe(document.body,{childList:true,subtree:true})
})()

// Portfolio feature flags (set showProjectImages: true when project photos are ready)
window.PORTFOLIO_CONFIG = {
  showProjectImages: false
};

// Auto-synced from data/projects.json for offline/file:// fallback
window.PORTFOLIO_PROJECTS = [
  {
    "id": "sa-01",
    "name": {
      "ar": "صيانة ونظافة وتشغيل المواقع الأمنية للأمن العام بمنطقة تبوك",
      "en": "Public Security Facilities O&M — Tabuk Region"
    },
    "client": {
      "ar": "الأمن العام (الإدارة العامة للمشاريع والصيانة)",
      "en": "Public Security (General Directorate of Projects & Maintenance)"
    },
    "type": {
      "ar": "صيانة ونظافة",
      "en": "Maintenance & Cleaning"
    },
    "role": {
      "ar": "مهندس عطاءات وحساب تكاليف",
      "en": "Bidding & Cost Estimation Engineer"
    },
    "impact": {
      "ar": "التأهيل مطابق — بانتظار الترسية النهائية (2026) | قيمة العرض: 24.94 مليون ريال. دراسة وتسعير عقود التشغيل والصيانة والنظافة الشاملة للمواقع الأمنية بمنطقة تبوك.",
      "en": "Prequalification Passed — Awaiting Final Award (2026) | Offer: SAR 24.94M. Comprehensive O&M cost modeling, manpower scheduling, and technical-commercial bidding for Tabuk security facilities."
    },
    "status": "awarded",
    "featured": true,
    "thumb": "assets/images/red_crescent.jpg",
    "country": "ksa",
    "sector": "maintenance"
  },
  {
    "id": "sa-02",
    "name": {
      "ar": "مشروع النموذجية ريزدنس - فلل بلوك رقم (3)",
      "en": "Al-Namouthajiyah Residence - Block 3 Villas"
    },
    "client": {
      "ar": "شركة روف للتطوير والإستثمار العقاري",
      "en": "Rove Real Estate Development"
    },
    "type": {
      "ar": "ترميم وإنشاءات",
      "en": "Construction & Rehabilitation"
    },
    "role": {
      "ar": "مهندس عطاءات وحساب تكاليف",
      "en": "Bidding & Cost Estimation Engineer"
    },
    "impact": {
      "ar": "عقد مترسي (2026) | القيمة: 17.32 مليون ريال. إعداد التحليل السعري الشامل، وحساب التكاليف المباشرة وغير المباشرة، وهيكلة العرض المالي الفائز.",
      "en": "Awarded Contract (2026) | Value: SAR 17.32M. Conducted comprehensive rate analysis, direct/indirect cost breakdown, and commercial bid optimization."
    },
    "status": "awarded",
    "featured": true,
    "thumb": "assets/images/new_giza.jpg",
    "country": "ksa",
    "sector": "construction"
  },
  {
    "id": "sa-03",
    "name": {
      "ar": "ترميم وتأهيل مباني الركاب للجمارك والجوازات بمنفذ الرقعي",
      "en": "Al-Raqai Border Port Customs & Passports Buildings Rehabilitation"
    },
    "client": {
      "ar": "هيئة الزكاة والضريبة والجمارك (ZATCA)",
      "en": "Zakat, Tax and Customs Authority (ZATCA)"
    },
    "type": {
      "ar": "ترميم وإنشاءات",
      "en": "Construction & Rehabilitation"
    },
    "role": {
      "ar": "مهندس مكتب فني",
      "en": "Technical Office Engineer"
    },
    "impact": {
      "ar": "عقد مترسي (2024) | القيمة: 7.60 مليون ريال. إدارة أعمال المكتب الفني والسيطرة على التكاليف، مما ساهم في تحويل المشروع إلى مشروع رابح.",
      "en": "Awarded Contract (2024) | Value: SAR 7.60M. Led technical office operations and strict cost control, contributing to turning the project into a profitable contract."
    },
    "status": "awarded",
    "featured": true,
    "thumb": "assets/images/ain_sokhna_port.jpg",
    "country": "ksa",
    "sector": "construction"
  },
  {
    "id": "p-04",
    "name": {
      "ar": "عمارات ميدتاون سكاي السكنية",
      "en": "Midtown Sky Residential Buildings"
    },
    "client": {
      "ar": "شركة بتر هوم للاستثمار العقاري",
      "en": "Better Home Real Estate"
    },
    "type": {
      "ar": "ترميم وإنشاءات",
      "en": "Construction & Rehabilitation"
    },
    "role": {
      "ar": "مهندس تسعير",
      "en": "Cost Estimation Engineer"
    },
    "impact": {
      "ar": "الميزانية: 600 مليون جنيه | 10 عمارات سكنية بأسقف لاحقة الإجهاد (Post-Tension). إعداد حصر الكميات وتحليل التكاليف المباشرة وغير المباشرة والتسعير التنافسي.",
      "en": "Budget: EGP 600M | 10 residential buildings with Post-Tension slabs. Performed QTO, direct/indirect cost analysis, and competitive tender pricing."
    },
    "status": "completed",
    "featured": true,
    "thumb": "assets/images/midtown_sky.jpg",
    "country": "egypt",
    "sector": "construction"
  },
  {
    "id": "p-05",
    "name": {
      "ar": "مشروع توسعة مستشفى كليوباترا التخصصي",
      "en": "Cleopatra Hospital Expansion"
    },
    "client": {
      "ar": "مجموعة مستشفيات كليوباترا",
      "en": "Cleopatra Hospitals Group"
    },
    "type": {
      "ar": "ترميم وإنشاءات",
      "en": "Construction & Rehabilitation"
    },
    "role": {
      "ar": "مهندس تسعير",
      "en": "Cost Estimation Engineer"
    },
    "impact": {
      "ar": "الميزانية: 113 مليون جنيه | تطوير المرحلة الثانية (الدور الرابع: غرف المرضى والخامس: خدمات الرعاية) على 4 مراحل تشغيلية دون توقف المستشفى. إعداد حصر الكميات وتدقيق جداول الكميات (BOQ) وتحليل أسعار البنود وإعداد العرض المالي.",
      "en": "Budget: EGP 113M | Phase 2 Revamping (4th floor patient rooms & 5th floor care services) across 4 operational stages without hospital downtime. Performed QTO, BOQ audit, unit rate breakdown, and tender pricing."
    },
    "status": "completed",
    "featured": true,
    "thumb": "assets/images/cleopatra_hospital.jpg",
    "country": "egypt",
    "sector": "construction"
  },
  {
    "id": "p-06",
    "name": {
      "ar": "مجمع مخازن شركة مصر للتأمين اللوجستي",
      "en": "Misr Insurance Storage Facility"
    },
    "client": {
      "ar": "شركة مصر للتأمين",
      "en": "Misr Insurance Holding Company"
    },
    "type": {
      "ar": "ترميم وإنشاءات",
      "en": "Construction & Rehabilitation"
    },
    "role": {
      "ar": "مهندس تسعير",
      "en": "Cost Estimation Engineer"
    },
    "impact": {
      "ar": "الميزانية: 472 مليون جنيه | دراسة المقايسة التفصيلية وتحليل التكاليف المباشرة وغير المباشرة وإعداد التسعير التنافسي للمجمع اللوجستي.",
      "en": "Budget: EGP 472M | Executed detailed BOQ review, direct/indirect cost analysis, and competitive commercial pricing for the logistics storage complex."
    },
    "status": "completed",
    "featured": false,
    "thumb": "assets/images/misr_insurance.jpg",
    "country": "egypt",
    "sector": "construction"
  },
  {
    "id": "p-07",
    "name": {
      "ar": "مشروع فيلات نيو جيزة الفاخرة",
      "en": "New Giza Luxury Villas"
    },
    "client": {
      "ar": "شركة نيو جيزة للتنمية",
      "en": "New Giza Developments"
    },
    "type": {
      "ar": "ترميم وإنشاءات",
      "en": "Construction & Rehabilitation"
    },
    "role": {
      "ar": "مهندس تسعير ثم قائد فريق المكتب الفني",
      "en": "Cost Estimation Engineer → Technical Office Team Leader"
    },
    "impact": {
      "ar": "الميزانية: 148 مليون جنيه | البدء كمهندس تسعير ثم التدرج لقيادة فريق المكتب الفني والـ BIM المكوّن من 8 مهندسين لـ 11 فيلا بتصميم خاص + 37 تاون هاوس بمنطقة NH08 (استشاري ECG / NGDS)، وتحقيق وفر 10% عبر الهندسة القيمية.",
      "en": "Budget: EGP 148M | Started as Cost Estimation Engineer then promoted to lead an 8-engineer Technical Office & BIM team for 11 special-design villas + 37 townhouses on NH08 (ECG / NGDS), achieving 10% optimization via value engineering."
    },
    "status": "completed",
    "featured": false,
    "thumb": "assets/images/new_giza.jpg",
    "country": "egypt",
    "sector": "construction"
  },
  {
    "id": "p-08",
    "name": {
      "ar": "كمبوند الفردوس السكني",
      "en": "El-Fardous Residential Compound"
    },
    "client": {
      "ar": "هيئة المجتمعات العمرانية",
      "en": "New Urban Communities Authority"
    },
    "type": {
      "ar": "ترميم وإنشاءات",
      "en": "Construction & Rehabilitation"
    },
    "role": {
      "ar": "مهندس مكتب فني ونمذجة إنشائية",
      "en": "BIM Technical Office Engineer"
    },
    "impact": {
      "ar": "6 مبانٍ سكنية (6 طوابق، مسطح ~710 م² للدور). تدقيق ومراجعة تسليح العناصر الخرسانية وضبط الهدر الإنشائي.",
      "en": "6 residential buildings (6 floors each, ~710 m²/floor). Rebar optimization, concrete monitoring, and zero concrete execution waste."
    },
    "status": "completed",
    "featured": false,
    "thumb": "assets/images/el_fardous.jpg",
    "country": "egypt",
    "sector": "construction"
  },
  {
    "id": "p-09",
    "name": {
      "ar": "مشروع جاردينيا السكني المتكامل",
      "en": "Gardenia Residential Development"
    },
    "client": {
      "ar": "صندوق الإسكان الاجتماعي",
      "en": "Social Housing & Mortgage Finance Fund"
    },
    "type": {
      "ar": "ترميم وإنشاءات",
      "en": "Construction & Rehabilitation"
    },
    "role": {
      "ar": "مهندس مكتب فني وهندسة قيمية",
      "en": "BIM & Value Engineering"
    },
    "impact": {
      "ar": "22 عمارة سكنية (~750 م²/دور). مراجعة وتدقيق جداول تفريد حديد التسليح لـ 20 فيلا لضبط الكميات وتقليل الهدر الإنشائي.",
      "en": "22 residential buildings (~750 m²/floor). Audited and optimized rebar bar-bending schedules across 20 villas to control quantities and minimize structural waste."
    },
    "status": "completed",
    "featured": false,
    "thumb": "assets/images/gardenia.jpg",
    "country": "egypt",
    "sector": "construction"
  },
  {
    "id": "p-10",
    "name": {
      "ar": "توسعة جامعة مصر للعلوم والتكنولوجيا (MUST) — المرحلة الثانية",
      "en": "Misr University for Science & Technology (MUST) Extension — Phase 2"
    },
    "client": {
      "ar": "جامعة مصر للعلوم والتكنولوجيا (MUST)",
      "en": "Misr University for Science & Technology (MUST)"
    },
    "type": {
      "ar": "ترميم وإنشاءات",
      "en": "Construction & Rehabilitation"
    },
    "role": {
      "ar": "مهندس تسعير",
      "en": "Cost Estimation Engineer"
    },
    "impact": {
      "ar": "الميزانية: 1.72 مليار جنيه | مشروع توسعة الجامعة بمدينة 6 أكتوبر (Science Park وCells A, B, C, D) شاملاً الأعمال المعمارية واللاندسكيب والكهروميكانيكية. إعداد حصر الكميات وتحليل الأسعار وتكاليف التنفيذ.",
      "en": "Budget: EGP 1.72B | 6th of October campus expansion (Science Park & Cells A, B, C, D) covering architecture, landscape, and electromechanical scopes. Comprehensive QTO, rate analysis, and commercial cost estimation."
    },
    "status": "completed",
    "featured": false,
    "thumb": "assets/images/midtown_sky.jpg",
    "country": "egypt",
    "sector": "construction"
  },
  {
    "id": "p-11",
    "name": {
      "ar": "مشروع تطوير ميناء العين السخنة (الخزانات والمباني)",
      "en": "Ain Sokhna Port Development (Tanks & Buildings)"
    },
    "client": {
      "ar": "الهيئة العامة للمنطقة الاقتصادية لقناة السويس / وزارة النقل",
      "en": "Ministry of Transport / SCZONE (Dar Al-Handasah)"
    },
    "type": {
      "ar": "بنية تحتية",
      "en": "Infrastructure"
    },
    "role": {
      "ar": "مهندس تسعير",
      "en": "Cost Estimation Engineer"
    },
    "impact": {
      "ar": "الميزانية: 459 مليون جنيه | تسعير حزمتين: خزانات السخنة (169 مليون جنيه — 7 خزانات أرضية ومحطة طلمبات و4 محطات صرف) ومباني السخنة (290 مليون جنيه — 12 مبنى للمولدات وموزع الجهد المتوسط والتحكم الرئيسي).",
      "en": "Budget: EGP 459M | Priced two packages: Sokhna Tanks (EGP 169M — 7 underground tanks, pump room & 4 sewage stations) and Sokhna Buildings (EGP 290M — 12 generator, MV distributor, main control & light-current buildings)."
    },
    "status": "completed",
    "featured": false,
    "thumb": "assets/images/ain_sokhna_port.jpg",
    "country": "egypt",
    "sector": "infrastructure"
  },
  {
    "id": "p-12",
    "name": {
      "ar": "مشروع أوك بارك السكني والإداري (Oak Park)",
      "en": "Oak Park Commercial & Residential Compound"
    },
    "client": {
      "ar": "شركة IGI العقارية (Pinnacle Design)",
      "en": "IGI Real Estate (Pinnacle Design)"
    },
    "type": {
      "ar": "ترميم وإنشاءات",
      "en": "Construction & Rehabilitation"
    },
    "role": {
      "ar": "مهندس تسعير",
      "en": "Cost Estimation Engineer"
    },
    "impact": {
      "ar": "الميزانية: 205 مليون جنيه | تسعير مبنى إداري وتجاري بتشطيب كامل (بدروم وأرضي و3 أدوار وغرف سطح) + 15 فيلا نصف تشطيب + 7 عمارات سكنية مع أعمال الموقع العام واللاندسكيب والبنية التحتية.",
      "en": "Budget: EGP 205M | Priced full-finished commercial/admin HQ (basement, ground, 3 floors & roof) + 15 semi-finished villas + 7 residential buildings (Forms C, D, H), site works, landscaping & infrastructure."
    },
    "status": "completed",
    "featured": false,
    "thumb": "assets/images/el_fardous.jpg",
    "country": "egypt",
    "sector": "construction"
  },
  {
    "id": "p-13",
    "name": {
      "ar": "مشروع تراس السكني — مدينة نصر",
      "en": "Terrace Residence — Nasr City"
    },
    "client": {
      "ar": "شركة أمون",
      "en": "Amon Company"
    },
    "type": {
      "ar": "ترميم وإنشاءات",
      "en": "Construction & Rehabilitation"
    },
    "role": {
      "ar": "مهندس تنسيق ومكتب فني ومراقبة تكاليف",
      "en": "Project Coordinator, Technical Office & Cost Control Engineer"
    },
    "impact": {
      "ar": "عمارتان سكنيتان بارتفاع 12 طابقاً (~80 شقة، >10,000 م²). استلام تنسيق المشروع بعد توقفه؛ التفاوض لتوريد خامات السباكة بخصم وصل إلى 80% وتحويل البنود المتوقفة إلى رابحة؛ كشف خسارة بند الكهرباء بمقارنة التكلفة الفعلية بالمستخلصات؛ هندسة قيمية خفضت الخرسانة والمحارة 10%؛ ومراجعة الحصر وإعداد مستخلص بقيمة 4 ملايين جنيه للشركة.",
      "en": "Two 12-story residential towers (~80 apartments, >10,000 m²). Stepped in to rescue the stalled project; negotiated owner-supplied plumbing materials at up to 80% discount turning blocked packages profitable; audited electrical actual cost vs. invoice value; drove 10% value engineering on concrete & plaster; and recovered an EGP 4M progress invoice by uncovering a technical office measurement error."
    },
    "status": "completed",
    "featured": false,
    "thumb": "assets/images/midtown_sky.jpg",
    "country": "egypt",
    "sector": "construction"
  },
  {
    "id": "sa-05",
    "name": {
      "ar": "نظافة مباني الدفاع المدني بمنطقة الرياض",
      "en": "Civil Defense Buildings Cleaning — Riyadh Region"
    },
    "client": {
      "ar": "الدفاع المدني",
      "en": "General Directorate of Civil Defense"
    },
    "type": {
      "ar": "صيانة ونظافة",
      "en": "Maintenance & Cleaning"
    },
    "role": {
      "ar": "مهندس عطاءات وحساب تكاليف",
      "en": "Bidding & Cost Estimation Engineer"
    },
    "impact": {
      "ar": "عقد مترسي (2026) | القيمة: 10.99 مليون ريال. تسعير خدمات النظافة والتشغيل الميداني لمباني ومراكز الدفاع المدني بمنطقة الرياض.",
      "en": "Awarded Contract (2026) | Value: SAR 10.99M. Multi-site facility cleaning, manpower allocation, and operational pricing for Riyadh Civil Defense buildings."
    },
    "status": "awarded",
    "featured": false,
    "thumb": "assets/images/red_crescent.jpg",
    "country": "ksa",
    "sector": "maintenance"
  },
  {
    "id": "sa-11",
    "name": {
      "ar": "تقديم خدمات النظافة والصيانة لمباني الهيئة العامة للنقل",
      "en": "Transport General Authority Buildings O&M"
    },
    "client": {
      "ar": "الهيئة العامة للنقل",
      "en": "Transport General Authority (TGA)"
    },
    "type": {
      "ar": "صيانة ونظافة",
      "en": "Maintenance & Cleaning"
    },
    "role": {
      "ar": "مهندس عطاءات وحساب تكاليف",
      "en": "Bidding & Cost Estimation Engineer"
    },
    "impact": {
      "ar": "عقد مترسي (2026) | القيمة: 8.53 مليون ريال. إعداد العرض الفني والمالي المتكامل لأعمال الصيانة والنظافة بمقار الهيئة العامة للنقل.",
      "en": "Awarded Contract (2026) | Value: SAR 8.53M. Technical and commercial tender preparation for facility maintenance and cleaning across TGA buildings."
    },
    "status": "awarded",
    "featured": false,
    "thumb": "assets/images/red_crescent.jpg",
    "country": "ksa",
    "sector": "maintenance"
  },
  {
    "id": "sa-14",
    "name": {
      "ar": "تأهيل الصالة الرياضية بقيادة القوات الجوية",
      "en": "Air Force Command Sports Hall Rehabilitation"
    },
    "client": {
      "ar": "القوات الجوية الملكية السعودية",
      "en": "Royal Saudi Air Force"
    },
    "type": {
      "ar": "ترميم وإنشاءات",
      "en": "Construction & Rehabilitation"
    },
    "role": {
      "ar": "مهندس عطاءات وحساب تكاليف",
      "en": "Bidding & Cost Estimation Engineer"
    },
    "impact": {
      "ar": "عقد مترسي (2025) | القيمة: 4.56 مليون ريال. تسعير وتأهيل الأعمال المدنية والمعمارية والكهروميكانيكية للصالة الرياضية بقيادة القوات الجوية.",
      "en": "Awarded Contract (2025) | Value: SAR 4.56M. Civil, architectural, and MEP rehabilitation pricing and tender delivery for the Air Force Command sports hall."
    },
    "status": "awarded",
    "featured": false,
    "thumb": "assets/images/midtown_sky.jpg",
    "country": "ksa",
    "sector": "construction"
  },
  {
    "id": "sa-15",
    "name": {
      "ar": "تطوير الدور الأول وإنشاء وحدة الاتصال الافتراضي بعيادات أم الحمام",
      "en": "Umm Al-Hamam Clinics First Floor & Virtual Unit"
    },
    "client": {
      "ar": "الشؤون الصحية بوزارة الحرس الوطني",
      "en": "Ministry of National Guard Health Affairs"
    },
    "type": {
      "ar": "ترميم وإنشاءات",
      "en": "Construction & Rehabilitation"
    },
    "role": {
      "ar": "مهندس عطاءات وحساب تكاليف",
      "en": "Bidding & Cost Estimation Engineer"
    },
    "impact": {
      "ar": "عقد مترسي (2026) | القيمة: 1.90 مليون ريال. أعمال التطوير المعماري والأنظمة التخصصية لإنشاء وحدة الاتصال الافتراضي بعيادات أم الحمام بالرياض.",
      "en": "Awarded Contract (2026) | Value: SAR 1.90M. Architectural fit-out and specialized healthcare MEP pricing for the virtual care unit at Umm Al-Hamam clinics."
    },
    "status": "awarded",
    "featured": false,
    "thumb": "assets/images/cleopatra_hospital.jpg",
    "country": "ksa",
    "sector": "construction"
  },
  {
    "id": "sa-16",
    "name": {
      "ar": "تهيئة مبنى عيادات تابع لرئاسة أمن الدولة بالرياض",
      "en": "Presidency Clinics Building Fit-Out — Riyadh"
    },
    "client": {
      "ar": "الديوان العام لرئاسة أمن الدولة",
      "en": "Presidency of State Security"
    },
    "type": {
      "ar": "ترميم وإنشاءات",
      "en": "Construction & Rehabilitation"
    },
    "role": {
      "ar": "مهندس عطاءات وحساب تكاليف",
      "en": "Bidding & Cost Estimation Engineer"
    },
    "impact": {
      "ar": "عقد مترسي (2026) | القيمة: 1.85 مليون ريال. دراسة وتسعير بنود التهيئة المعمارية والإنشائية والكهروميكانيكية لمبنى العيادات بالرياض.",
      "en": "Awarded Contract (2026) | Value: SAR 1.85M. Comprehensive BOQ verification and cost estimation for clinic building fit-out in Riyadh."
    },
    "status": "awarded",
    "featured": false,
    "thumb": "assets/images/cleopatra_hospital.jpg",
    "country": "ksa",
    "sector": "construction"
  },
  {
    "id": "sa-18",
    "name": {
      "ar": "استبدال البنية التحتية لشبكة المياه الرئيسية بمدينة الأمير نايف الأمنية",
      "en": "Special Security Forces Water Network Infrastructure"
    },
    "client": {
      "ar": "قوات الأمن الخاصة",
      "en": "Special Security Forces"
    },
    "type": {
      "ar": "بنية تحتية",
      "en": "Infrastructure"
    },
    "role": {
      "ar": "مهندس عطاءات وحساب تكاليف",
      "en": "Bidding & Cost Estimation Engineer"
    },
    "impact": {
      "ar": "عقد مترسي (2025) | القيمة: 1.25 مليون ريال. استبدال شبكة التغذية الرئيسية للمياه بإسكان مدينة الأمير نايف الأمنية (المرحلة الثالثة).",
      "en": "Awarded Contract (2025) | Value: SAR 1.25M. Prince Naif Security City Phase 3 main water supply network replacement and pipeline trenching QTO."
    },
    "status": "awarded",
    "featured": false,
    "thumb": "assets/images/ain_sokhna_port.jpg",
    "country": "ksa",
    "sector": "infrastructure"
  },
  {
    "id": "sa-20",
    "name": {
      "ar": "تأهيل وحدة القيادة والتحكم بالمركز الرئيسي لهيئة الهلال الأحمر",
      "en": "Saudi Red Crescent Command & Control Unit"
    },
    "client": {
      "ar": "هيئة الهلال الأحمر السعودي",
      "en": "Saudi Red Crescent Authority"
    },
    "type": {
      "ar": "ترميم وإنشاءات",
      "en": "Construction & Rehabilitation"
    },
    "role": {
      "ar": "مهندس عطاءات وحساب تكاليف",
      "en": "Bidding & Cost Estimation Engineer"
    },
    "impact": {
      "ar": "عقد مترسي (2025) | القيمة: 991 ألف ريال. التأهيل المعماري والمدني وتطوير البنية التقنية لغرفة العمليات المركزية للهيئة.",
      "en": "Awarded Contract (2025) | Value: SAR 991K. Technical rehabilitation, architectural finishes, and control room MEP systems upgrade."
    },
    "status": "awarded",
    "featured": false,
    "thumb": "assets/images/red_crescent.jpg",
    "country": "ksa",
    "sector": "construction"
  },
  {
    "id": "sa-21",
    "name": {
      "ar": "صيانة أعمدة الإنارة والدهانات الأرضية ببلدية مدركة 2026م",
      "en": "Street Lighting & Road Markings Maintenance — Madrakah"
    },
    "client": {
      "ar": "بلدية مدركة",
      "en": "Madrakah Municipality"
    },
    "type": {
      "ar": "بنية تحتية",
      "en": "Infrastructure"
    },
    "role": {
      "ar": "مهندس عطاءات وحساب تكاليف",
      "en": "Bidding & Cost Estimation Engineer"
    },
    "impact": {
      "ar": "التأهيل مطابق — بانتظار الترسية النهائية (2026) | قيمة العرض: 792 ألف ريال. تسعير صيانة أعمدة الإنارة وأعمال الدهانات الأرضية للطرق.",
      "en": "Prequalification Passed — Awaiting Final Award (2026) | Offer: SAR 792K. Municipal street lighting maintenance and thermoplastic road markings pricing."
    },
    "status": "awarded",
    "featured": false,
    "thumb": "assets/images/ain_sokhna_port.jpg",
    "country": "ksa",
    "sector": "infrastructure"
  },
  {
    "id": "sa-23",
    "name": {
      "ar": "تطوير وأنسنة الأرصفة والتقاطعات بشارع الملك خالد بمحافظة الحرجة",
      "en": "King Khalid St. Sidewalks & Urban Humanization — Al-Harjah"
    },
    "client": {
      "ar": "بلدية محافظة الحرجة",
      "en": "Al-Harjah Municipality"
    },
    "type": {
      "ar": "بنية تحتية",
      "en": "Infrastructure"
    },
    "role": {
      "ar": "مهندس عطاءات وحساب تكاليف",
      "en": "Bidding & Cost Estimation Engineer"
    },
    "impact": {
      "ar": "عقد مترسي (2026) | القيمة: 742 ألف ريال. حصر وتسعير أعمال صيانة وتطوير وأنسنة الأرصفة والجزر الوسطية والتقاطعات بشارع الملك خالد.",
      "en": "Awarded Contract (2026) | Value: SAR 742K. Quantity audit and rate pricing for sidewalk paving, median islands, and intersection upgrades."
    },
    "status": "awarded",
    "featured": false,
    "thumb": "assets/images/ain_sokhna_port.jpg",
    "country": "ksa",
    "sector": "infrastructure"
  },
  {
    "id": "sa-24",
    "name": {
      "ar": "ترميم وتأهيل مدخل مبنى هيئة الاتصالات",
      "en": "Armed Forces Communications Building Rehabilitation"
    },
    "client": {
      "ar": "رئاسة هيئة الأركان العامة",
      "en": "General Staff Presidency"
    },
    "type": {
      "ar": "ترميم وإنشاءات",
      "en": "Construction & Rehabilitation"
    },
    "role": {
      "ar": "مهندس عطاءات وحساب تكاليف",
      "en": "Bidding & Cost Estimation Engineer"
    },
    "impact": {
      "ar": "عقد مترسي (2026) | القيمة: 437 ألف ريال. أعمال التجديد المعماري ومداخل الأمان وواجهات المبنى والتجهيزات المدنية.",
      "en": "Awarded Contract (2026) | Value: SAR 437K. Building entrance refurbishment, security gates architectural finishes, and site logistics."
    },
    "status": "awarded",
    "featured": false,
    "thumb": "assets/images/red_crescent.jpg",
    "country": "ksa",
    "sector": "construction"
  },
  {
    "id": "sa-25",
    "name": {
      "ar": "تهيئة جناح مركز الأعمال بمستشفى صحة المرأة بالرياض",
      "en": "Women's Health Hospital Business Center Fit-Out"
    },
    "client": {
      "ar": "الشؤون الصحية بوزارة الحرس الوطني",
      "en": "Ministry of National Guard Health Affairs"
    },
    "type": {
      "ar": "ترميم وإنشاءات",
      "en": "Construction & Rehabilitation"
    },
    "role": {
      "ar": "مهندس عطاءات وحساب تكاليف",
      "en": "Bidding & Cost Estimation Engineer"
    },
    "impact": {
      "ar": "عقد مترسي (2026) | القيمة: 342 ألف ريال. تسعير وتدقيق بنود التشطيبات الداخلية والأعمال الكهروميكانيكية لجناح مركز الأعمال.",
      "en": "Awarded Contract (2026) | Value: SAR 342K. Interior architectural finishes and MEP fit-out pricing for the Women's Health Hospital wing."
    },
    "status": "awarded",
    "featured": false,
    "thumb": "assets/images/cleopatra_hospital.jpg",
    "country": "ksa",
    "sector": "construction"
  },
  {
    "id": "sa-27",
    "name": {
      "ar": "استحداث مسار تغذية مبنى (418) بالمياه المبردة — مدينة الطالبات",
      "en": "Chilled Water Pipeline Extension — Imam University"
    },
    "client": {
      "ar": "جامعة الإمام محمد بن سعود الإسلامية",
      "en": "Imam Mohammad Ibn Saud Islamic University"
    },
    "type": {
      "ar": "بنية تحتية",
      "en": "Infrastructure"
    },
    "role": {
      "ar": "مهندس عطاءات وحساب تكاليف",
      "en": "Bidding & Cost Estimation Engineer"
    },
    "impact": {
      "ar": "عقد مترسي (2026) | القيمة: 266 ألف ريال. تسعير مسار التغذية الجديد بالمياه المبردة من محطة التبريد رقم (2) إلى مبنى رقم (418).",
      "en": "Awarded Contract (2026) | Value: SAR 266K. Chilled water piping network extension from Cooling Plant 2 to Building 418."
    },
    "status": "awarded",
    "featured": false,
    "thumb": "assets/images/ain_sokhna_port.jpg",
    "country": "ksa",
    "sector": "infrastructure"
  },
  {
    "id": "sa-28",
    "name": {
      "ar": "إحلال شبكة توزيع الكهرباء لمبنى الأمن العسكري بالمنطقة الغربية",
      "en": "Power Distribution Network Replacement — Western Command"
    },
    "client": {
      "ar": "القوات البرية الملكية السعودية",
      "en": "Royal Saudi Land Forces"
    },
    "type": {
      "ar": "بنية تحتية",
      "en": "Infrastructure"
    },
    "role": {
      "ar": "مهندس عطاءات وحساب تكاليف",
      "en": "Bidding & Cost Estimation Engineer"
    },
    "impact": {
      "ar": "عقد مترسي (2026) | القيمة: 255 ألف ريال. تسعير أعمال إحلال شبكة توزيع الكهرباء الرئيسية لمبنى الأمن العسكري بمعسكر القيادة.",
      "en": "Awarded Contract (2026) | Value: SAR 255K. Main electrical power distribution replacement and civil trenching pricing at Western Command camp."
    },
    "status": "awarded",
    "featured": false,
    "thumb": "assets/images/ain_sokhna_port.jpg",
    "country": "ksa",
    "sector": "infrastructure"
  },
  {
    "id": "sa-29",
    "name": {
      "ar": "ترميم وإعادة تأهيل وصيانة مبنى محافظة المجمعة",
      "en": "Al-Majmaah Governorate HQ Facility Rehabilitation"
    },
    "client": {
      "ar": "إمارة منطقة الرياض",
      "en": "Riyadh Region Governorate"
    },
    "type": {
      "ar": "ترميم وإنشاءات",
      "en": "Construction & Rehabilitation"
    },
    "role": {
      "ar": "مهندس عطاءات وحساب تكاليف",
      "en": "Bidding & Cost Estimation Engineer"
    },
    "impact": {
      "ar": "عقد مترسي (2026) | القيمة: 229 ألف ريال. أعمال الصيانة والمعالجة الإنشائية والتشطيبات المعمارية لمقر المحافظة.",
      "en": "Awarded Contract (2026) | Value: SAR 229K. Comprehensive maintenance, concrete treatment, surface restoration, and administrative building retrofit."
    },
    "status": "awarded",
    "featured": false,
    "thumb": "assets/images/red_crescent.jpg",
    "country": "ksa",
    "sector": "construction"
  },
  {
    "id": "sa-30",
    "name": {
      "ar": "تنفيذ أعمال إنشائية لخطوط مياه مستشفى الأمير محمد بن عبدالعزيز",
      "en": "Water Pipelines Civil Works — Madinah Hospital"
    },
    "client": {
      "ar": "الشؤون الصحية بوزارة الحرس الوطني",
      "en": "Ministry of National Guard Health Affairs"
    },
    "type": {
      "ar": "بنية تحتية",
      "en": "Infrastructure"
    },
    "role": {
      "ar": "مهندس عطاءات وحساب تكاليف",
      "en": "Bidding & Cost Estimation Engineer"
    },
    "impact": {
      "ar": "عقد مترسي (2026) | القيمة: 220 ألف ريال. تنفيذ أعمال إنشائية لخطوط مياه تغذية خزان البلدية وخزان الري بمستشفى المدينة المنورة.",
      "en": "Awarded Contract (2026) | Value: SAR 220K. Civil works and pipeline installation for municipal and irrigation tanks at Prince Mohammed Hospital."
    },
    "status": "awarded",
    "featured": false,
    "thumb": "assets/images/cleopatra_hospital.jpg",
    "country": "ksa",
    "sector": "infrastructure"
  }
];

// Auto-synced from data/bim.json for offline/file:// fallback
window.PORTFOLIO_BIM = [
  {
    "title": {
      "ar": "نمذجة وتنسيق الهيكل الإنشائي 3D وتفاصيل التسليح — نيو جيزة",
      "en": "New Giza 3D Structural BIM Model & Rebar Detailing"
    },
    "description": {
      "ar": "نموذج Revit إنشائي متكامل مع لوحات الورشة التنفيذية وتفريد حديد التسليح (Shop Drawings) لـ 37 تاون هاوس و11 فيلا.",
      "en": "Revit structural 3D model and reinforcement shop drawings for 37 townhouses and 11 special-design villas (ECG / GEC)."
    },
    "thumb": "assets/images/bim_ng_struct_3d.jpg"
  },
  {
    "title": {
      "ar": "لوحات تسليح البلاطات والكمرات التنفيذية — نيو جيزة",
      "en": "Reinforced Concrete Slab Shop Drawing — New Giza"
    },
    "description": {
      "ar": "لوحة ورشة تنفيذية لتسليح البلاطات (TV-07-O) مستخرجة مباشرة من نموذج الـ BIM مع جداول التفريد والأطوال.",
      "en": "Structural reinforcement shop drawing (TV-07-O) extracted directly from the Revit BIM model with full bar-bending schedules."
    },
    "thumb": "assets/images/bim_ng_rebar_sheet.jpg"
  },
  {
    "title": {
      "ar": "النمذجة المعمارية ثلاثية الأبعاد والواجهات — نيو جيزة",
      "en": "New Giza 3D Architectural BIM & Facade Modeling"
    },
    "description": {
      "ar": "نموذج معماري دقيق LOD 350 للواجهات الأمامية والخلفية والتفاصيل المعمارية والحجرية لفلل نيو جيزة.",
      "en": "High-precision LOD 350 architectural Revit model with 3D front, rear, and side facade elevation views."
    },
    "thumb": "assets/images/bim_ng_arch_3d.jpg"
  },
  {
    "title": {
      "ar": "التفاصيل التنفيذية للواجهات والـ Louvers المعمارية — نيو جيزة",
      "en": "Architectural Wall-Mounted Louvers Shop Drawing"
    },
    "description": {
      "ar": "لوحة تفاصيل تنفيذية للـ Aluminum Louvers والكسوات المعمارية بمقاطع 3D ومناسيب التثبيت (RW-10).",
      "en": "Detailed architectural shop drawing for wall-mounted aluminum louvers with 3D isometric sections and fixing elevations (RW-10)."
    },
    "thumb": "assets/images/bim_ng_louvers_sheet.jpg"
  },
  {
    "title": {
      "ar": "نمذجة وتنسيق شبكات التغذية والميكانيكا (MEP) — نيو جيزة",
      "en": "New Giza 3D MEP Water Supply Coordination"
    },
    "description": {
      "ar": "نموذج 3D متكامل لشبكات التغذية بالمياه ولوحات التنفيذ والتنسيق الكهروميكانيكي خالٍ من التعارضات.",
      "en": "3D MEP water supply piping model and clash-free ground floor shop drawing coordination (RW-10)."
    },
    "thumb": "assets/images/bim_ng_mep_3d.jpg"
  },
  {
    "title": {
      "ar": "لوحة شبكات الصرف الصحي والـ MEP التنفيذية — نيو جيزة",
      "en": "MEP Drainage System Shop Drawing — New Giza"
    },
    "description": {
      "ar": "لوحة ورشة تنفيذية لشبكات الصرف الصحي الأرضية (RW-10) بالمناسيب والميول وجداول الرموز المعتمدة.",
      "en": "Ground floor MEP drainage shop drawing (RW-10) extracted from the BIM model with full invert levels and legend schedules."
    },
    "thumb": "assets/images/bim_ng_mep_drainage.jpg"
  }
];

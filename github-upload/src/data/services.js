export const SERVICE_CATEGORIES = [
  {
    id: 'scrap-buying',
    apiValue: 'Scrap Buying',
    title: {
      en: 'Scrap Buying',
      ur: 'اسکریپ کی خریداری',
      ar: 'شراء الخردة والسكراب',
    },
    subtitle: {
      en: 'Industrial, commercial, and residential scrap metals, cables, batteries, and machinery.',
      ur: 'صنعتی، تجارتی اور گھریلو دھاتی اسکریپ، تاریں، بیٹریاں اور مشینری۔',
      ar: 'الخردة المعدنية الصناعية والتجارية والسكنية والكابلات والبطاريات والآلات.',
    },
  },
  {
    id: 'used-items-buying',
    apiValue: 'Used Items Buying',
    title: {
      en: 'Used Items Buying',
      ur: 'استعمال شدہ اشیاء کی خریداری',
      ar: 'شراء الأثاث والأجهزة المستعملة',
    },
    subtitle: {
      en: 'Pre-owned home and office furniture, air conditioners, refrigerators, and appliances.',
      ur: 'گھریلو اور دفتری فرنیچر، پرانے اے سی، فریج، الیکٹرانکس اور گھریلو آلات۔',
      ar: 'الأثاث المنزلي والمكتبي المستعمل والمكيفات والثلاجات والأجهزة الكهربائية.',
    },
  },
];

export const SERVICES = [
  {
    id: 'metal-scrap',
    category: 'Scrap Buying',
    image: '/images/services/metal-scrap.jpg',
    name: { en: 'Metal Scrap', ur: 'میٹل اسکریپ (لوہا و دھات)', ar: 'خردة المعادن والحديد' },
    description: {
      en: 'We buy ferrous and non-ferrous metal scrap from workshops, yards, vehicles, and commercial sites across Dammam.',
      ur: 'ہم دمام بھر میں ورکشاپس، یارڈز، گاڑیوں اور تجارتی مقامات سے فیرس اور نان فیرس میٹل اسکریپ خریدتے ہیں۔',
      ar: 'نشتري خردة المعادن الحديدية وغير الحديدية من الورش والساحات والمركبات والمواقع التجارية في الدمام.',
    },
    examples: {
      en: ['Iron & steel sheets', 'Vehicle body frames', 'Workshop offcuts', 'Mixed scrap iron'],
      ur: ['لوہے اور اسٹیل کی چادریں', 'گاڑیوں کے ڈھانچے', 'ورکشاپ کی کترن', 'مکس لوہا اسکریپ'],
      ar: ['ألواح الحديد والصلب', 'هياكل المركبات', 'مخلفات الورش', 'حديد خردة مختلط'],
    },
    inquiryNote: {
      en: 'Share approximate weight or photos for a pickup and quotation assessment.',
      ur: 'پک اپ اور قیمت کے اندازے کے لیے وزن یا تصاویر شیئر کریں۔',
      ar: 'شاركنا الوزن التقريبي أو الصور لتقييم الاستلام وتقديم السعر.',
    },
  },
  {
    id: 'copper-scrap',
    category: 'Scrap Buying',
    image: '/images/services/copper-scrap.jpg',
    name: { en: 'Copper Scrap', ur: 'تانبے کا اسکریپ (کاپر)', ar: 'خردة النحاس' },
    description: {
      en: 'Direct buying for clean bare bright copper, copper tubing, coils, and industrial copper remnants in Dammam.',
      ur: 'دمام میں صاف تانبے، کاپر پائپنگ، کوائلز اور صنعتی تانبے کے اسکریپ کی براہِ راست خریداری۔',
      ar: 'شراء مباشر للنحاس الصافي وأنابيب النحاس والملفات وبقايا النحاس الصناعية في الدمام.',
    },
    examples: {
      en: ['Bare bright copper wire', 'Copper pipes & tubing', 'Transformer coils', 'Brass & copper fittings'],
      ur: ['صاف تانبے کی تار', 'کاپر پائپ اور ٹیوب', 'ٹرانسفارمر کوائلز', 'پیتل اور تانبے کی فٹنگز'],
      ar: ['أسلاك النحاس الصافي', 'أنابيب ومواسير النحاس', 'ملفات المحولات', 'توصيلات النحاس والبرونز'],
    },
    inquiryNote: {
      en: 'Specify whether the copper is stripped, insulated, or mixed with brass.',
      ur: 'بتائیں کہ تانبا چھیلا ہوا ہے، انسولیٹڈ ہے یا مکس ہے۔',
      ar: 'حدد ما إذا كان النحاس مقشوراً أو معزولاً أو مختلطاً.',
    },
  },
  {
    id: 'aluminium-scrap',
    category: 'Scrap Buying',
    image: '/images/services/aluminium-scrap.jpg',
    name: { en: 'Aluminium Scrap', ur: 'ایلومینیم اسکریپ', ar: 'خردة الألمنيوم' },
    description: {
      en: 'We purchase aluminium profiles, window frames, extruded pipes, sheets, and industrial aluminium scrap.',
      ur: 'ہم ایلومینیم پروفائلز، کھڑکیوں کے فریم، پائپ، شیٹس اور صنعتی ایلومینیم اسکریپ خریدتے ہیں۔',
      ar: 'نشتري مقاطع الألمنيوم وإطارات النوافذ والأنابيب والألواح وخردة الألمنيوم الصناعية.',
    },
    examples: {
      en: ['Extruded aluminium pipes', 'Window & door frames', 'Aluminium sheets', 'Cast aluminium parts'],
      ur: ['ایلومینیم پائپ اور راڈ', 'کھڑکیوں اور دروازوں کے فریم', 'ایلومینیم شیٹس', 'کاسٹ ایلومینیم پرزے'],
      ar: ['أنابيب ومقاطع الألمنيوم', 'إطارات النوافذ والأبواب', 'ألواح الألمنيوم', 'قطع الألمنيوم المصبوب'],
    },
    inquiryNote: {
      en: 'Let us know the approximate bundle count or weight and pickup area in Dammam.',
      ur: 'دمام میں اپنے علاقے اور اندازاً مقدار یا وزن کی تفصیل بتائیں۔',
      ar: 'أخبرنا بالكمية أو الوزن التقريبي وموقع الاستلام في الدمام.',
    },
  },
  {
    id: 'battery-scrap',
    category: 'Scrap Buying',
    image: '/images/services/battery-scrap.jpg',
    name: { en: 'Battery Scrap', ur: 'بیٹری اسکریپ', ar: 'خردة البطاريات' },
    description: {
      en: 'Safe collection and purchasing of used automotive, UPS, backup power, and heavy-duty industrial batteries.',
      ur: 'گاڑیوں، یو پی ایس، بیک اپ پاور اور صنعتی بیٹریوں کی محفوظ خریداری اور پک اپ۔',
      ar: 'جمع وشراء بطاريات السيارات وأنظمة الطاقة الاحتياطية والبطاريات الصناعية المستعملة.',
    },
    examples: {
      en: ['Car & truck batteries', 'UPS & inverter batteries', 'Forklift batteries', 'Lead-acid battery lots'],
      ur: ['کار اور ٹرک کی بیٹریاں', 'یو پی ایس اور انورٹر بیٹریاں', 'فورک لفٹ بیٹریاں', 'لیڈ ایسڈ بیٹری لاٹس'],
      ar: ['بطاريات السيارات والشاحنات', 'بطاريات أنظمة UPS', 'بطاريات الرافعات الشوكية', 'بطاريات الرصاص الحمضية'],
    },
    inquiryNote: {
      en: 'Mention the number of batteries and whether they are automotive or industrial.',
      ur: 'بیٹریوں کی تعداد اور قسم (گاڑی یا صنعتی) بتائیں۔',
      ar: 'اذكر عدد البطاريات ونوعها (سيارات أو صناعية).',
    },
  },
  {
    id: 'construction-scrap',
    category: 'Scrap Buying',
    image: '/images/services/construction-scrap.jpg',
    name: { en: 'Construction Scrap', ur: 'تعمیراتی اسکریپ (کنسٹرکشن)', ar: 'خردة البناء والإنشاءات' },
    description: {
      en: 'Site clearance buying for rebar, steel beams, scaffolding pipes, metal formwork, and demolition scrap.',
      ur: 'تعمیراتی مقامات سے سریا، اسٹیل بیم، سکیفولڈنگ پائپ اور انہدامی دھاتی اسکریپ کی خریداری۔',
      ar: 'شراء مخلفات مواقع البناء من حديد التسليح والكمرات وأنابيب السقالات والهياكل المعدنية.',
    },
    examples: {
      en: ['Rebar & steel rods', 'I-beams & angle iron', 'Scaffolding pipes', 'Site demolition metal'],
      ur: ['سریا اور لوہے کی سلاخیں', 'آئی بیم اور اینگل آئرن', 'سکیفولڈنگ پائپ', 'عمارتوں کے انہدام کا لوہا'],
      ar: ['حديد التسليح والقضبان', 'الكمرات والزوايا الحديدية', 'مواسير السقالات', 'خردة الهدم المعدنية'],
    },
    inquiryNote: {
      en: 'Ideal for contractors and building renovations across Dammam.',
      ur: 'دمام میں ٹھیکیداروں اور عمارتوں کی مرمت کے منصوبوں کے لیے موزوں۔',
      ar: 'مثالي للمقاولين ومشاريع الترميم والهدم في الدمام.',
    },
  },
  {
    id: 'office-scrap',
    category: 'Scrap Buying',
    image: '/images/services/office-scrap.jpg',
    name: { en: 'Office Scrap', ur: 'دفتری اسکریپ', ar: 'خردة المكاتب والشركات' },
    description: {
      en: 'Complete clearance buying of damaged office fixtures, metal filing cabinets, broken chairs, and IT hardware scrap.',
      ur: 'خراب دفتری الماریوں، ٹوٹی کرسیوں، دھاتی ریکس اور پرانے آئی ٹی اسکریپ کی مکمل خریداری۔',
      ar: 'شراء وتصفية مخلفات المكاتب من الخزائن المعدنية والكراسي التالفة والأجهزة المكتبية.',
    },
    examples: {
      en: ['Broken office chairs', 'Metal filing cabinets', 'Partition frames', 'Old server racks & IT scrap'],
      ur: ['ٹوٹی دفتری کرسیاں', 'دھاتی فائلنگ الماریاں', 'پارٹیشن فریم', 'پرانے سرور ریکس اور آئی ٹی اسکریپ'],
      ar: ['كراسي المكاتب التالفة', 'خزائن الملفات المعدنية', 'إطارات القواطع', 'رفوف الخوادم ومخلفات التقنية'],
    },
    inquiryNote: {
      en: 'Suitable for office relocations, closures, and corporate cleanouts.',
      ur: 'دفتر کی منتقلی، بندش یا صفائی کے لیے بہترین سروس۔',
      ar: 'مناسب لنقل المكاتب أو إغلاقها أو تصفية المستودعات الإدارية.',
    },
  },
  {
    id: 'machinery-scrap',
    category: 'Scrap Buying',
    image: '/images/services/machinery-scrap.jpg',
    name: { en: 'Machinery Scrap', ur: 'مشینری اسکریپ', ar: 'خردة الآلات والمعدات' },
    description: {
      en: 'We buy heavy industrial machinery, generators, motors, gearboxes, pumps, and non-working workshop equipment.',
      ur: 'ہم بھاری صنعتی مشینری، جنریٹرز، موٹریں، گیئر باکس، پمپس اور ناکارہ ورکشاپ آلات خریدتے ہیں۔',
      ar: 'نشتري الآلات الصناعية الثقيلة والمولدات والمحركات والتروس والمضخات والمعدات التالفة.',
    },
    examples: {
      en: ['Industrial motors & gears', 'Old diesel generators', 'Workshop lathes & presses', 'Heavy equipment parts'],
      ur: ['صنعتی موٹریں اور گیئرز', 'پرانے ڈیزل جنریٹرز', 'ورکشاپ مشینیں', 'بھاری آلات کے پرزے'],
      ar: ['المحركات والتروس الصناعية', 'المولدات القديمة', 'معدات الورش والمكابس', 'قطع المعدات الثقيلة'],
    },
    inquiryNote: {
      en: 'Include machine type, approximate weight, and site access details.',
      ur: 'مشین کی قسم، اندازاً وزن اور لوکیشن تک رسائی کی معلومات فراہم کریں۔',
      ar: 'يرجى ذكر نوع الآلة والوزن التقريبي وتفاصيل الوصول للموقع.',
    },
  },
  {
    id: 'old-wires-cables',
    category: 'Scrap Buying',
    image: '/images/services/old-wires-cables.jpg',
    name: { en: 'Old Wires & Cables', ur: 'پرانی تاریں اور کیبلز', ar: 'الأسلاك والكابلات القديمة' },
    description: {
      en: 'We purchase insulated and stripped electrical cables, armoured underground cables, and communication wires.',
      ur: 'ہم انسولیٹڈ اور چھیلی ہوئی بجلی کی تاریں، آرمورڈ کیبلز اور کمیونیکیشن وائرز خریدتے ہیں۔',
      ar: 'نشتري الكابلات الكهربائية المعزولة والمقشورة والكابلات المسلحة وأسلاك الاتصالات.',
    },
    examples: {
      en: ['Armoured power cables', 'Building electrical wiring', 'Copper & aluminium cables', 'Industrial harnesses'],
      ur: ['آرمورڈ پاور کیبلز', 'عمارتوں کی بجلی کی تاریں', 'کاپر اور ایلومینیم کیبلز', 'صنعتی وائرنگ'],
      ar: ['كابلات الطاقة المسلحة', 'أسلاك الكهرباء للمباني', 'كابلات النحاس والألمنيوم', 'ضفائر الأسلاك الصناعية'],
    },
    inquiryNote: {
      en: 'Photos of cable thickness and core material help us provide a faster quote.',
      ur: 'کیبل کی موٹائی اور اندرونی دھات کی تصاویر سے جلد قیمت بتانے میں مدد ملتی ہے۔',
      ar: 'صور سماكة الكابل ونوع المعدن الداخلي تساعد في تسريع التسعير.',
    },
  },
  {
    id: 'home-furniture',
    category: 'Used Items Buying',
    image: '/images/services/home-furniture.jpg',
    name: { en: 'Home Furniture', ur: 'گھریلو فرنیچر (ہوم فرنیچر)', ar: 'الأثاث المنزلي المستعمل' },
    description: {
      en: 'We buy clean and usable bedroom sets, dining tables, wardrobes, wooden cabinets, and household furniture in Dammam.',
      ur: 'ہم دمام میں بیڈروم سیٹس، ڈائننگ ٹیبلز، الماریاں، لکڑی کے کیبنٹس اور گھریلو فرنیچر خریدتے ہیں۔',
      ar: 'نشتري غرف النوم وطاولات الطعام والخزائن والأثاث المنزلي المستعمل بحالة جيدة في الدمام.',
    },
    examples: {
      en: ['Bedroom sets & beds', 'Wardrobes & dressers', 'Dining tables & chairs', 'Wooden cabinets & shelves'],
      ur: ['بیڈروم سیٹ اور بیڈز', 'الماریاں اور ڈریسنگ ٹیبل', 'ڈائننگ ٹیبل اور کرسیاں', 'لکڑی کے کیبنٹ اور شیلف'],
      ar: ['غرف النوم والأسرة', 'الدواليب والتسريحات', 'طاولات الطعام والكراسي', 'الخزائن والرفوف الخشبية'],
    },
    inquiryNote: {
      en: 'Share item photos and condition when inquiring for home furniture pickup.',
      ur: 'گھریلو فرنیچر کی فروخت کے لیے تصاویر اور حالت کی تفصیل بھیجیں۔',
      ar: 'أرسل صوراً للأثاث وحالته عند طلب التسعير والاستلام.',
    },
  },
  {
    id: 'office-furniture',
    category: 'Used Items Buying',
    image: '/images/services/office-furniture.jpg',
    name: { en: 'Office Furniture', ur: 'دفتری فرنیچر (آفس فرنیچر)', ar: 'الأثاث المكتبي المستعمل' },
    description: {
      en: 'Buying used executive desks, workstations, conference tables, swivel chairs, and reception furniture.',
      ur: 'استعمال شدہ ایگزیکٹو ڈیسک، ورک اسٹیشنز، کانفرنس ٹیبلز، دفتری کرسیاں اور ریسپشن فرنیچر کی خریداری۔',
      ar: 'شراء المكاتب الإدارية ومحطات العمل وطاولات الاجتماعات والكراسي الدوارة وأثاث الاستقبال.',
    },
    examples: {
      en: ['Office desks & workstations', 'Swivel & visitor chairs', 'Conference tables', 'Storage cabinets'],
      ur: ['آفس ڈیسک اور ورک اسٹیشن', 'گھومنے والی اور مہمان کرسیاں', 'کانفرنس ٹیبلز', 'اسٹوریج کیبنٹس'],
      ar: ['مكاتب ومحطات عمل', 'كراسي دوارة وكراسي زوار', 'طاولات اجتماعات', 'خزائن حفظ الملفات'],
    },
    inquiryNote: {
      en: 'Bulk quantities from company offices and commercial buildings welcome.',
      ur: 'کمپنیوں اور کمرشل دفاتر سے بڑی مقدار میں فرنیچر خریدنے کے لیے دستیاب۔',
      ar: 'نستقبل الكميات الكبيرة من الشركات والمباني التجارية.',
    },
  },
  {
    id: 'old-ac',
    category: 'Used Items Buying',
    image: '/images/services/old-ac.jpg',
    name: { en: 'Old AC', ur: 'پرانے اے سی (ایئر کنڈیشنر)', ar: 'المكيفات القديمة والمستعملة' },
    description: {
      en: 'We buy working, non-working, and scrap window ACs, split units, central AC compressors, and chillers.',
      ur: 'ہم چلتے ہوئے یا خراب ونڈو اے سی، اسپلٹ یونٹس، سینٹرل اے سی کمپریسر اور چلرز خریدتے ہیں۔',
      ar: 'نشتري مكيفات الشباك والسبليت والمكيفات المركزية والكمبريسرات سواء كانت تعمل أو تالفة.',
    },
    examples: {
      en: ['Split AC units', 'Window AC units', 'Standing & cassette ACs', 'AC compressors & condensers'],
      ur: ['اسپلٹ اے سی یونٹس', 'ونڈو اے سی', 'اسٹینڈنگ اور کیسٹ اے سی', 'اے سی کمپریسر اور کنڈینسر'],
      ar: ['مكيفات السبليت', 'مكيفات الشباك', 'المكيفات الدولابية والكاسيت', 'كمبريسرات ووحدات التبريد'],
    },
    inquiryNote: {
      en: 'Mention tonnage, number of units, and whether they are working or scrap.',
      ur: 'اے سی کی تعداد، ٹن اور حالت (چلتی یا خراب) بتائیں۔',
      ar: 'اذكر عدد الوحدات والسعة بالطن وحالتها (تعمل أو سكراب).',
    },
  },
  {
    id: 'used-fridges',
    category: 'Used Items Buying',
    image: '/images/services/used-fridges.jpg',
    name: { en: 'Used Fridges', ur: 'استعمال شدہ فریج اور فریزر', ar: 'الثلاجات والفريزرات المستعملة' },
    description: {
      en: 'We purchase household refrigerators, deep freezers, commercial display chillers, and cold storage units.',
      ur: 'ہم گھریلو ریفریجریٹرز، ڈیپ فریزرز، کمرشل ڈسپلے چلرز اور کولڈ اسٹوریج یونٹس خریدتے ہیں۔',
      ar: 'نشتري الثلاجات المنزلية والفريزرات وثلاجات العرض التجارية ووحدات التبريد المستعملة.',
    },
    examples: {
      en: ['Double-door refrigerators', 'Chest & upright freezers', 'Commercial display fridges', 'Water coolers'],
      ur: ['ڈبل ڈور فریج', 'چیسٹ اور سیدھے فریزر', 'کمرشل ڈسپلے فریج', 'واٹر کولرز'],
      ar: ['ثلاجات بابين', 'فريزرات أفقية ورأسية', 'ثلاجات العرض التجارية', 'برادات المياه'],
    },
    inquiryNote: {
      en: 'Both working and faulty refrigerators are accepted for evaluation.',
      ur: 'چلتے ہوئے اور خراب دونوں قسم کے فریج خریداری کے لیے قبول کیے جاتے ہیں۔',
      ar: 'نستقبل الثلاجات الصالحة للعمل والتالفة للتقييم.',
    },
  },
  {
    id: 'used-electronics',
    category: 'Used Items Buying',
    image: '/images/services/used-electronics.jpg',
    name: { en: 'Used Electronics', ur: 'استعمال شدہ الیکٹرانکس', ar: 'الإلكترونيات والأجهزة المستعملة' },
    description: {
      en: 'Buying used televisions, monitors, desktop computers, printers, audio gear, and electronic equipment.',
      ur: 'استعمال شدہ ٹی وی، مانیٹرز، کمپیوٹرز، پرنٹرز، آڈیو سسٹم اور الیکٹرانک آلات کی خریداری۔',
      ar: 'شراء أجهزة التلفاز والشاشات وأجهزة الكمبيوتر والطابعات والمعدات الإلكترونية المستعملة.',
    },
    examples: {
      en: ['LED & CRT televisions', 'Desktop PCs & monitors', 'Printers & copiers', 'Audio & UPS units'],
      ur: ['ایل ای ڈی اور پرانے ٹی وی', 'کمپیوٹر اور مانیٹرز', 'پرنٹرز اور کاپیئرز', 'آڈیو اور یو پی ایس'],
      ar: ['أجهزة التلفاز والشاشات', 'أجهزة الكمبيوتر المكتبية', 'الطابعات وآلات التصوير', 'أنظمة الصوت والـ UPS'],
    },
    inquiryNote: {
      en: 'Let us know the item model/type and whether it powers on.',
      ur: 'آلات کی قسم/ماڈل اور حالت کے بارے میں آگاہ کریں۔',
      ar: 'أخبرنا بنوع الجهاز وموديله وما إذا كان يعمل.',
    },
  },
  {
    id: 'kitchen-appliances',
    category: 'Used Items Buying',
    image: '/images/services/kitchen-appliances.jpg',
    name: { en: 'Kitchen Appliances', ur: 'کچن اپلائنسز (باورچی خانے کے آلات)', ar: 'أجهزة المطبخ المستعملة' },
    description: {
      en: 'We buy household and restaurant kitchen appliances including ovens, cooking ranges, dishwashers, and microwaves.',
      ur: 'ہم گھریلو اور ریسٹورنٹ کے کچن آلات بشمول اوون، چولہے، ڈش واشر اور مائیکروویو خریدتے ہیں۔',
      ar: 'نشتري أجهزة المطابخ المنزلية والتجارية مثل الأفران والمواقد وغسالات الصحون والميكروويف.',
    },
    examples: {
      en: ['Gas & electric ovens', 'Dishwashers', 'Microwaves & ranges', 'Commercial kitchen equipment'],
      ur: ['گیس اور الیکٹرک اوون', 'ڈش واشر', 'مائیکروویو اور چولہے', 'کمرشل کچن کا سامان'],
      ar: ['الأفران الغازية والكهربائية', 'غسالات الصحون', 'الميكروويف والمواقد', 'معدات المطابخ التجارية'],
    },
    inquiryNote: {
      en: 'We handle both single home appliances and bulk restaurant kitchen clearances.',
      ur: 'ہم سنگل گھریلو آلات اور ریسٹورنٹ کچن کا مکمل سامان دونوں خریدتے ہیں۔',
      ar: 'نشتري الأجهزة المنزلية الفردية ومعدات المطاعم الكاملة.',
    },
  },
  {
    id: 'used-washing-machines',
    category: 'Used Items Buying',
    image: '/images/services/used-washing-machines.jpg',
    name: { en: 'Used Washing Machines', ur: 'استعمال شدہ واشنگ مشینیں', ar: 'الغسالات المستعملة' },
    description: {
      en: 'Buying front-load, top-load, semi-automatic washing machines, and clothes dryers in working or scrap condition.',
      ur: 'فرنٹ لوڈ، ٹاپ لوڈ، سیمی آٹومیٹک واشنگ مشینیں اور ڈرائرز (چلتی یا خراب حالت میں) کی خریداری۔',
      ar: 'شراء الغسالات الأوتوماتيكية والعادية ومجففات الملابس سواء كانت صالحة أو خردة.',
    },
    examples: {
      en: ['Front-load washers', 'Top-load automatic washers', 'Twin-tub machines', 'Clothes dryers'],
      ur: ['فرنٹ لوڈ واشنگ مشین', 'ٹاپ لوڈ آٹومیٹک مشین', 'ٹون ٹب مشین', 'کپڑے سکھانے والے ڈرائر'],
      ar: ['غسالات التحميل الأمامي', 'غسالات التحميل العلوي', 'غسالات الحوضين', 'نشافات الملابس'],
    },
    inquiryNote: {
      en: 'Share brand, capacity if known, and current working status.',
      ur: 'برانڈ، گنجائش اور موجودہ حالت کی تفصیل شیئر کریں۔',
      ar: 'شاركنا الماركة والسعة التقريبية وحالة التشغيل.',
    },
  },
  {
    id: 'old-sofas',
    category: 'Used Items Buying',
    image: '/images/services/old-sofas.jpg',
    name: { en: 'Old Sofas', ur: 'پرانے صوفے اور بیٹھک', ar: 'الكنب والمجالس المستعملة' },
    description: {
      en: 'We buy used living room sofa sets, L-shaped sectionals, Arabic majlis seating, and lounge chairs in Dammam.',
      ur: 'ہم دمام میں استعمال شدہ صوفہ سیٹس، ایل شیپ صوفے، عربی مجلس اور لاؤنج کرسیاں خریدتے ہیں۔',
      ar: 'نشتري أطقم الكنب المستعملة والكنب الزاوية والمجالس العربية وكراسي الجلوس في الدمام.',
    },
    examples: {
      en: ['3+2+1 sofa sets', 'L-shaped sectionals', 'Arabic majlis sets', 'Recliners & lounge chairs'],
      ur: ['صوفہ سیٹس', 'ایل شیپ صوفے', 'عربی مجلس سیٹ', 'ریکلینر اور آرام دہ کرسیاں'],
      ar: ['أطقم الكنب الكاملة', 'الكنب الزاوية', 'المجالس العربية', 'كراسي الاسترخاء'],
    },
    inquiryNote: {
      en: 'Please send clear photos showing fabric/frame condition and number of pieces.',
      ur: 'کپڑے اور فریم کی حالت دکھانے والی واضح تصاویر اور تعداد بھیجیں۔',
      ar: 'يرجى إرسال صور واضحة توضح حالة القماش والهيكل وعدد القطع.',
    },
  },
];

export function getServicesByCategory(category) {
  return SERVICES.filter((service) => service.category === category);
}

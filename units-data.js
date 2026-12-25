/* توب ديزاين — مكتبة وحدات المصمم (ملف بيانات واحد)
   كل وحدة: id, name, cat, w (العرض الافتراضي سم), minW, maxW, h, d, type, doors, drawers, shelves, styles
   أي وحدة جديدة تتضاف هنا بس، والمصمم بيقرأ منها. مفيش أسعار هنا خالص — الأسعار مرحلة تانية بعد اعتماد سعر المتر. */
window.TD_UNITS = {
  version: 1,
  grid: 5,
  wallHeight: 300,
  materials: [
    { id: 'melamine', name: 'ميلامين MDF', colors: [
      { id: 'walnut', name: 'جوزي', hex: '#6b4a2f' }, { id: 'oak', name: 'بلوط فاتح', hex: '#c9a978' },
      { id: 'white', name: 'أبيض', hex: '#f2efe9' }, { id: 'grey', name: 'رمادي مطفي', hex: '#8b8a86' },
      { id: 'black', name: 'أسود', hex: '#2b2825' } ] },
    { id: 'hpl', name: 'HPL', colors: [
      { id: 'concrete', name: 'خرساني', hex: '#9d9a94' }, { id: 'wood', name: 'خشب طبيعي', hex: '#b08050' },
      { id: 'green', name: 'أخضر زيتي', hex: '#5d6b52' } ] },
    { id: 'acrylic', name: 'أكليريك', colors: [
      { id: 'pearl', name: 'لؤلؤي', hex: '#efe6d8' }, { id: 'champagne', name: 'شامبانيا', hex: '#d8c39a' },
      { id: 'navy', name: 'كحلي', hex: '#2f3d57' } ] },
    { id: 'dokko', name: 'دوكو', colors: [
      { id: 'beige', name: 'بيج', hex: '#ddd0b8' }, { id: 'taupe', name: 'توب', hex: '#9c8b78' },
      { id: 'mint', name: 'منت', hex: '#cfe0d4' } ] },
    { id: 'pvc', name: 'PVC', colors: [
      { id: 'pvcw', name: 'أبيض لامع', hex: '#f7f5f0' }, { id: 'pvcs', name: 'فضي', hex: '#b9bcc0' } ] },
    { id: 'beach', name: 'خشب زان', colors: [
      { id: 'beech', name: 'زان طبيعي', hex: '#c49a6c' }, { id: 'beechd', name: 'زان داكن', hex: '#8a5f38' } ] }
  ],
  categories: [
    { id: 'kbase', name: 'وحدات سفلية', kind: 'kitchen', h: 90, d: 60, items: [
      { id: 'kb-door1', name: 'وحدة ضلفة', w: 40, minW: 30, maxW: 60, type: 'door', doors: 1, styles: ['plain', 'glass'] },
      { id: 'kb-door2', name: 'وحدة ضلفتين', w: 80, minW: 50, maxW: 120, type: 'door', doors: 2, styles: ['plain', 'glass'] },
      { id: 'kb-dr3', name: 'وحدة ٣ أدراج', w: 60, minW: 40, maxW: 90, type: 'drawers', drawers: 3 },
      { id: 'kb-dr4', name: 'وحدة ٤ أدراج', w: 60, minW: 40, maxW: 90, type: 'drawers', drawers: 4 },
      { id: 'kb-dr2', name: 'وحدة درجين', w: 50, minW: 40, maxW: 80, type: 'drawers', drawers: 2 },
      { id: 'kb-sink', name: 'وحدة حوض', w: 80, minW: 60, maxW: 120, type: 'sink', doors: 2 },
      { id: 'kb-hob', name: 'وحدة بوتاجاز', w: 60, minW: 50, maxW: 90, type: 'hob', doors: 2 },
      { id: 'kb-dw', name: 'غسالة أطباق', w: 60, minW: 45, maxW: 60, type: 'dishwasher' },
      { id: 'kb-basket', name: 'وحدة سلة', w: 40, minW: 30, maxW: 45, type: 'basket', doors: 1 },
      { id: 'kb-corner', name: 'ركنة سفلية', w: 90, minW: 80, maxW: 100, type: 'corner', doors: 1 },
      { id: 'kb-oven', name: 'وحدة فرن بلت إن', w: 60, minW: 60, maxW: 60, type: 'oven' },
      { id: 'kb-micro', name: 'وحدة ميكروويف', w: 60, minW: 50, maxW: 70, type: 'oven', drawers: 1 },
      { id: 'kb-mixer', name: 'وحدة خلاط ومخرج كهربا', w: 45, minW: 35, maxW: 60, type: 'door', doors: 1 },
      { id: 'kb-washer', name: 'وحدة غسالة', w: 60, minW: 60, maxW: 70, type: 'dishwasher' },
      { id: 'kb-open', name: 'وحدة سفلية مفتوحة', w: 45, minW: 30, maxW: 60, type: 'open', shelves: 2 },
      { id: 'kb-fridge-low', name: 'وحدة تلاجة سفلية', w: 60, minW: 60, maxW: 70, type: 'fridge' }
    ] },
    { id: 'kwall', name: 'وحدات علوية', kind: 'kitchen', h: 70, d: 35, items: [
      { id: 'kw-door1', name: 'علوية ضلفة', w: 40, minW: 30, maxW: 60, type: 'door', doors: 1, styles: ['plain', 'glass'] },
      { id: 'kw-door2', name: 'علوية ضلفتين', w: 80, minW: 50, maxW: 120, type: 'door', doors: 2, styles: ['plain', 'glass'] },
      { id: 'kw-glass', name: 'علوية زجاج', w: 60, minW: 40, maxW: 90, type: 'door', doors: 2, styles: ['glass'], glass: true },
      { id: 'kw-lift', name: 'علوية رفع', w: 80, minW: 60, maxW: 100, type: 'door', doors: 1, styles: ['plain'], lift: true },
      { id: 'kw-open', name: 'أرفف مفتوحة', w: 60, minW: 40, maxW: 90, type: 'open', shelves: 2 },
      { id: 'kw-hood', name: 'شفاط', w: 60, minW: 60, maxW: 90, type: 'hood' },
      { id: 'kw-glassshelf', name: 'علوية زجاج وأرفف', w: 50, minW: 40, maxW: 80, type: 'door', doors: 1, styles: ['glass'], glass: true },
      { id: 'kw-corner', name: 'علوية ركنة', w: 60, minW: 50, maxW: 90, type: 'corner', doors: 1 }
    ] },
    { id: 'ktall', name: 'وحدات طويلة وأجهزة', kind: 'kitchen', h: 210, d: 60, items: [
      { id: 'kt-pantry', name: 'مخزن طويل', w: 60, minW: 40, maxW: 90, type: 'tall', doors: 1 },
      { id: 'kt-oven', name: 'وحدة فرن ودرج', w: 60, minW: 60, maxW: 60, type: 'tall', doors: 1, oven: true },
      { id: 'kt-fridge', name: 'تلاجة', w: 70, minW: 60, maxW: 90, type: 'fridge' },
      { id: 'kt-freezer', name: 'فريزر', w: 60, minW: 60, maxW: 90, type: 'fridge', freezer: true },
      { id: 'kt-microwave', name: 'مخزن بميكروويف', w: 60, minW: 60, maxW: 90, type: 'tall', doors: 1, oven: true }
    ] },
    { id: 'kapp', name: 'عناصر وجزيرة', kind: 'kitchen', h: 90, d: 60, items: [
      { id: 'ka-island', name: 'جزيرة', w: 180, minW: 120, maxW: 300, type: 'island', doors: 4 },
      { id: 'ka-pen', name: 'جزيرة ببار', w: 200, minW: 160, maxW: 300, type: 'island', doors: 4, bar: true },
      { id: 'ka-hood', name: 'شفاط جزيرة', w: 90, minW: 60, maxW: 120, type: 'hood', island: true },
      { id: 'ka-filler', name: 'فيلر', w: 5, minW: 2, maxW: 20, type: 'filler' }
    ] },
    { id: 'drail', name: 'أعمدة وشماعات', kind: 'dressing', h: 240, d: 60, items: [
      { id: 'dr-long', name: 'عمود شماعة طويل', w: 90, minW: 60, maxW: 120, type: 'rail', rails: 1 },
      { id: 'dr-double', name: 'شماعة دورين', w: 90, minW: 80, maxW: 120, type: 'rail', rails: 2 },
      { id: 'dr-short', name: 'عمود قصير + رف', w: 60, minW: 45, maxW: 90, type: 'rail', rails: 1, shelf: true },
      { id: 'dr-pants', name: 'شماعة بنطلونات', w: 60, minW: 45, maxW: 90, type: 'rail-pants' }
    ] },
    { id: 'dshelf', name: 'أرفف وأدراج', kind: 'dressing', h: 240, d: 60, items: [
      { id: 'ds-shelf', name: 'وحدة أرفف', w: 60, minW: 40, maxW: 120, type: 'open', shelves: 5 },
      { id: 'ds-dr3', name: 'وحدة ٣ أدراج', w: 60, minW: 45, maxW: 90, type: 'drawers', drawers: 3 },
      { id: 'ds-dr5', name: 'وحدة ٥ أدراج', w: 60, minW: 45, maxW: 90, type: 'drawers', drawers: 5 },
      { id: 'ds-shoe', name: 'أرفف أحذية', w: 60, minW: 45, maxW: 90, type: 'shoe', shelves: 4 },
      { id: 'ds-organ', name: 'منظمات داخلية', w: 40, minW: 30, maxW: 60, type: 'organizer' },
      { id: 'ds-jewel', name: 'درج إكسسوارات', w: 30, minW: 25, maxW: 45, type: 'drawers', drawers: 2 },
      { id: 'ds-tie', name: 'رف كرافتات وأحزمة', w: 30, minW: 25, maxW: 45, type: 'open', shelves: 3 }
    ] },
    { id: 'dvan', name: 'تسريحة وإكسسوار', kind: 'dressing', h: 240, d: 60, items: [
      { id: 'dv-vanity', name: 'تسريحة ومراية', w: 90, minW: 70, maxW: 140, type: 'vanity', drawers: 2 },
      { id: 'dv-mirror', name: 'مراية داخلية', w: 40, minW: 30, maxW: 60, type: 'mirror' },
      { id: 'dv-led', name: 'إضاءة LED', w: 40, minW: 20, maxW: 120, type: 'led' },
      { id: 'dv-glass', name: 'باب زجاج', w: 60, minW: 40, maxW: 90, type: 'door', doors: 1, styles: ['glass'], glass: true },
      { id: 'dv-island', name: 'جزيرة دريسنج', w: 120, minW: 90, maxW: 180, type: 'island', drawers: 4 },
      { id: 'dv-iron', name: 'وحدة كوي', w: 60, minW: 45, maxW: 90, type: 'organizer', iron: true },
      { id: 'dv-stool', name: 'كرسي داخل الوحدة', w: 45, minW: 40, maxW: 60, type: 'organizer' }
    ] }
  ]
};

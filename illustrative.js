(function(){
var CATS=[["kitchen", "مطابخ"], ["dressing", "دريسنج روم"], ["wardrobe", "دواليب"], ["bedroom", "غرف نوم"], ["reception", "ريسبشن وليفنج"], ["corner", "ركن وكنب"], ["tv", "وحدات تلفزيون"], ["dining", "سفرة"], ["desk", "مكاتب"], ["tables", "ترابيزات"], ["kids", "غرف أطفال"], ["library", "مكتبات ورفوف"], ["entry", "مداخل وأحذية"], ["bath", "وحدات حمام"]];
var CHUNKS={"kitchen": ["illus-kitchen-1.js", "illus-kitchen-2.js", "illus100-kitchen-1.js", "illus100-kitchen-2.js", "illus100-kitchen-3.js", "illus100-kitchen-4.js", "illus100-kitchen-5.js"], "dressing": ["illus-dressing-1.js", "illus-dressing-2.js", "illus100-dressing-1.js", "illus100-dressing-2.js", "illus100-dressing-3.js", "illus100-dressing-4.js", "illus100-dressing-5.js", "illus100-dressing-6.js"], "wardrobe": ["illus-wardrobe-1.js"], "bedroom": ["illus-bedroom-1.js", "illus-bedroom-2.js", "illus-bedroom-3.js", "illus100-bedroom-1.js", "illus100-bedroom-2.js", "illus100-bedroom-3.js", "illus100-bedroom-4.js"], "living": ["illus-living-1.js", "illus-living-2.js", "illus-living-3.js", "illus100-living-1.js", "illus100-living-2.js"], "corner": ["illus-corner-1.js", "illus-corner-2.js"], "tv": ["illus-tv-1.js", "illus100-tv-1.js", "illus100-tv-2.js", "illus100-tv-3.js", "illus100-tv-4.js", "illus100-tv-5.js", "illus100-tv-6.js", "illus100-tv-7.js", "illus100-tv-8.js"], "dining": ["illus-dining-1.js", "illus-dining-2.js", "illus100-dining-1.js", "illus100-dining-2.js"], "desk": ["illus-desk-1.js"], "tables": ["illus-tables-1.js", "illus-tables-2.js"], "kids": ["illus-kids-1.js", "illus-kids-2.js"], "library": ["illus-library-1.js"], "entry": ["illus-entry-1.js"], "bath": ["illus-bath-1.js", "illus100-bath-1.js", "illus100-bath-2.js", "illus100-bath-3.js", "illus100-bath-4.js", "illus100-bath-5.js", "illus100-bath-6.js", "illus100-bath-7.js"], "reception": ["illus100-reception-1.js", "illus100-reception-2.js", "illus100-reception-3.js"]};
var ITEMS=[
{code:"IL-01",c:"living",t:"غرفة معيشة بكنب أحمر وكريمي",k:"il-01"},
{code:"IL-02",c:"living",t:"غرفة معيشة بكنبة منحنية كريمي",k:"il-02"},
{code:"IL-03",c:"living",t:"كنبة بوكليه منفردة",k:"il-03"},
{code:"IL-04",c:"bedroom",t:"غرفة نوم بدولاب بمرايا",k:"il-04"},
{code:"IL-05",c:"bedroom",t:"غرفة نوم بإضاءة دافئة",k:"il-05"},
{code:"IL-06",c:"bedroom",t:"غرفة نوم بإضاءة دافئة ٢",k:"il-06"},
{code:"IL-07",c:"kitchen",t:"مطبخ خشب جوز بجزيرة",k:"il-07"},
{code:"IL-08",c:"kitchen",t:"مطبخ أبيض صغير في شقة",k:"il-08"},
{code:"IL-09",c:"kitchen",t:"مطبخ رمادي مطفي على شكل U",k:"il-09"},
{code:"IL-10",c:"kitchen",t:"مطبخ أسود وأخشاب",k:"il-10"},
{code:"IL-11",c:"kitchen",t:"مطبخ زيتي بأرضية تيرازو",k:"il-11"},
{code:"IL-12",c:"kitchen",t:"مطبخ بجزيرة رخام وأرفف مفتوحة",k:"il-12"},
{code:"IL-13",c:"kitchen",t:"مطبخ مفتوح على الريسبشن",k:"il-13"},
{code:"IL-14",c:"kitchen",t:"مطبخ بعلوي زجاج وإضاءة داخلية",k:"il-14"},
{code:"IL-15",c:"kitchen",t:"مطبخ بعمود فرن وخزانة مخفية",k:"il-15"},
{code:"IL-16",c:"kitchen",t:"مطبخ خشب فاتح في فيلا",k:"il-16"},
{code:"IL-17",c:"dressing",t:"دريسنج روم أرفف وأدراج",k:"il-17"},
{code:"IL-18",c:"dressing",t:"دريسنج روم بمرايا وإضاءة",k:"il-18"},
{code:"IL-19",c:"dressing",t:"دولاب جرار كامل الحائط",k:"il-19"},
{code:"IL-20",c:"dressing",t:"دريسنج روم خشب جوز داكن",k:"il-20"},
{code:"IL-21",c:"dressing",t:"دريسنج روم صغير بزاوية",k:"il-21"},
{code:"IL-22",c:"dressing",t:"دريسنج روم بجزيرة أدراج",k:"il-22"},
{code:"IL-23",c:"dressing",t:"دولاب بضلف زجاج أسود بروفايل",k:"il-23"},
{code:"IL-24",c:"dressing",t:"دريسنج روم بمرآة كبيرة",k:"il-24"},
{code:"IL-25",c:"wardrobe",t:"دولاب غرفة نوم خشب فاتح",k:"il-25"},
{code:"IL-26",c:"wardrobe",t:"دولاب بضلف مرايا",k:"il-26"},
{code:"IL-27",c:"wardrobe",t:"دولاب بأدراج داخلية",k:"il-27"},
{code:"IL-28",c:"wardrobe",t:"دولاب مدخل صغير",k:"il-28"},
{code:"IL-29",c:"wardrobe",t:"دولاب بضلف خشب مطبوع",k:"il-29"},
{code:"IL-30",c:"bedroom",t:"غرفة نوم رئيسية بسرير منجد",k:"il-30"},
{code:"IL-31",c:"bedroom",t:"غرفة نوم صغيرة بسرير تخزين",k:"il-31"},
{code:"IL-32",c:"bedroom",t:"غرفة نوم بسرير خشب",k:"il-32"},
{code:"IL-33",c:"bedroom",t:"غرفة نوم بستائر كتان",k:"il-33"},
{code:"IL-34",c:"bedroom",t:"غرفة نوم بكومودينو ودولاب مدمج",k:"il-34"},
{code:"IL-35",c:"bedroom",t:"غرفة نوم بألوان ترابية",k:"il-35"},
{code:"IL-36",c:"bedroom",t:"غرفة نوم برأس سرير رمادي",k:"il-36"},
{code:"IL-37",c:"living",t:"ريسبشن بكنبة كحلي",k:"il-37"},
{code:"IL-38",c:"living",t:"ريسبشن صغير بشوفون ومرآة",k:"il-38"},
{code:"IL-39",c:"living",t:"ريسبشن بكنبة بيج ووحدة شاشة",k:"il-39"},
{code:"IL-40",c:"living",t:"ريسبشن مفتوح على السفرة",k:"il-40"},
{code:"IL-41",c:"living",t:"ركنة L رمادية",k:"il-41"},
{code:"IL-42",c:"living",t:"ريسبشن بكنبة جلد بني",k:"il-42"},
{code:"IL-43",c:"living",t:"ريسبشن بإضاءة دافئة",k:"il-43"},
{code:"IL-44",c:"corner",t:"ركنة كنب زاوية بيج",k:"il-44"},
{code:"IL-45",c:"corner",t:"ركنة خشبية بترابيزة",k:"il-45"},
{code:"IL-46",c:"corner",t:"ركنة رمادي بوسائد ملونة",k:"il-46"},
{code:"IL-47",c:"corner",t:"ركنة صغيرة لشقة",k:"il-47"},
{code:"IL-48",c:"corner",t:"ركنة بظهر خشب وتنجيد كتان",k:"il-48"},
{code:"IL-49",c:"tv",t:"وحدة شاشة خشب معلقة",k:"il-49"},
{code:"IL-50",c:"tv",t:"وحدة شاشة كاملة الحائط",k:"il-50"},
{code:"IL-51",c:"tv",t:"وحدة شاشة رمادية بفتحات",k:"il-51"},
{code:"IL-52",c:"tv",t:"وحدة شاشة بإضاءة خلفية",k:"il-52"},
{code:"IL-53",c:"tv",t:"وحدة شاشة خشب أسود ومرآة",k:"il-53"},
{code:"IL-54",c:"dining",t:"سفرة خشب ٦ كراسي",k:"il-54"},
{code:"IL-55",c:"dining",t:"سفرة بيضاء برخام",k:"il-55"},
{code:"IL-56",c:"dining",t:"سفرة صغيرة لشقة",k:"il-56"},
{code:"IL-57",c:"dining",t:"سفرة بكراسي منجدة",k:"il-57"},
{code:"IL-58",c:"dining",t:"سفرة ركنة على الحيطة",k:"il-58"},
{code:"IL-59",c:"dining",t:"سفرة خشب داكن بإضاءة تعليق",k:"il-59"},
{code:"IL-60",c:"desk",t:"مكتب خشب في غرفة نوم",k:"il-60"},
{code:"IL-61",c:"desk",t:"مكتب بأرفف فوقه",k:"il-61"},
{code:"IL-62",c:"desk",t:"مكتب عمل في زاوية الغرفة",k:"il-62"},
{code:"IL-63",c:"desk",t:"مكتب أطفال للدراسة",k:"il-63"},
{code:"IL-64",c:"tables",t:"ترابيزة قهوة خشب",k:"il-64"},
{code:"IL-65",c:"tables",t:"ترابيزة قابلة للفرد",k:"il-65"},
{code:"IL-66",c:"tables",t:"ترابيزة جانبية بدرج",k:"il-66"},
{code:"IL-67",c:"tables",t:"ترابيزة وسط خشب وحديد",k:"il-67"},
{code:"IL-68",c:"kids",t:"غرفة أطفال بنات بيج وروز",k:"il-68"},
{code:"IL-69",c:"kids",t:"غرفة أولاد سرير تخت",k:"il-69"},
{code:"IL-70",c:"kids",t:"غرفة أطفال مشتركة سريرين",k:"il-70"},
{code:"IL-71",c:"kids",t:"غرفة أطفال بمكتب وأرفف",k:"il-71"},
{code:"IL-72",c:"kids",t:"غرفة بيبي بسرير ودولاب",k:"il-72"},
{code:"IL-73",c:"library",t:"مكتبة أرفف كاملة الحائط",k:"il-73"},
{code:"IL-74",c:"library",t:"مكتبة في الريسبشن",k:"il-74"},
{code:"IL-75",c:"library",t:"مكتبة بدرج وأرفف مفتوحة",k:"il-75"},
{code:"IL-76",c:"entry",t:"مدخل شقة بجزامة ومرآة",k:"il-76"},
{code:"IL-77",c:"entry",t:"مدخل بوحدة تعليق",k:"il-77"},
{code:"IL-78",c:"entry",t:"مدخل خشب فاتح بأدراج",k:"il-78"},
{code:"IL-79",c:"bath",t:"وحدة حمام خشب مقاوم",k:"il-79"},
{code:"IL-80",c:"bath",t:"وحدة حمام أبيض بمرمر",k:"il-80"},
{code:"IL-81",c:"kitchen",t:"مطبخ L على القياس بأبيض مطفي وأوك فاتح",k:"il-81"},
{code:"IL-82",c:"kitchen",t:"مطبخ جوزي بهاندلز نحاسي وجزيرة بمصابيح معلقة",k:"il-82"},
{code:"IL-83",c:"kitchen",t:"مطبخ شيكر أخضر سيج بحوض ريفي وأرفف خشب",k:"il-83"},
{code:"IL-84",c:"kitchen",t:"مطبخ فحمي مطفي مع أرفف أوك وإضاءة مخفية",k:"il-84"},
{code:"IL-85",c:"kitchen",t:"مطبخ لونين أبيض ونيفي بهاندلز ذهبي",k:"il-85"},
{code:"IL-86",c:"kitchen",t:"مطبخ جالي ضيق لشقة صغيرة بأوك فاتح",k:"il-86"},
{code:"IL-87",c:"kitchen",t:"مطبخ U بيج لامع مع بار فطار",k:"il-87"},
{code:"IL-88",c:"kitchen",t:"مطبخ ريفي بخشب دافئ وطوب وإضاءة صفراء",k:"il-88"},
{code:"IL-89",c:"kitchen",t:"مطبخ مينيمال بجزيرة مضلعة وحجر تيرازو",k:"il-89"},
{code:"IL-90",c:"kitchen",t:"مطبخ بحائط بانتري وثلاجة مدمجة بلون كريمي",k:"il-90"},
{code:"IL-91",c:"kitchen",t:"مطبخ بخزائن زجاجية مضيئة وقشرة جوز",k:"il-91"},
{code:"IL-92",c:"kitchen",t:"مطبخ صغير رمادي فاتح بأرفف خشب مفتوحة",k:"il-92"},
{code:"IL-93",c:"kitchen",t:"مطبخ ببار خشبي وكوارتز وحنفية نحاس",k:"il-93"},
{code:"IL-94",c:"kitchen",t:"مطبخ صناعي بأسطح خرسانية وأرفف حديد أسود",k:"il-94"},
{code:"IL-95",c:"dressing",t:"دريسنج روم بحوائط جوز وإضاءة LED داخل الأرفف",k:"il-95"},
{code:"IL-96",c:"dressing",t:"دولاب حائط بأبواب مضلعة وهاندلز نحاسي طويل",k:"il-96"},
{code:"IL-97",c:"dressing",t:"دريسنج بأبواب زجاج معتم وإضاءة داخلية",k:"il-97"},
{code:"IL-98",c:"dressing",t:"دريسنج بجزيرة أدراج ورخام ونحاس",k:"il-98"},
{code:"IL-99",c:"dressing",t:"دولاب أبواب سحب بمرايا معتمة وإطار أوك",k:"il-99"},
{code:"IL-100",c:"dressing",t:"دريسنج على شكل U بأرفف أحذية زجاجية",k:"il-100"},
{code:"IL-101",c:"dressing",t:"دولاب مفتوح بإطار أوك وعلاقات حديد أسود",k:"il-101"},
{code:"IL-102",c:"dressing",t:"دريسنج مع تسريحة مكياج ومرآة بإضاءة دائرية",k:"il-102"},
{code:"IL-103",c:"dressing",t:"دولاب لاكيه أزرق غامق بهاندلز نحاسي",k:"il-103"},
{code:"IL-104",c:"dressing",t:"دولاب بأبواب خيزران وإطار أوك",k:"il-104"},
{code:"IL-105",c:"dressing",t:"دريسنج ضيق بأرضية للسقف مع سلم خشب",k:"il-105"},
{code:"IL-106",c:"dressing",t:"دولاب أبواب زجاج أسود بدون هاندلز",k:"il-106"},
{code:"IL-107",c:"dressing",t:"دريسنج كريمي وذهبي مع كرسي مخمل وثريا",k:"il-107"},
{code:"IL-108",c:"dressing",t:"دريسنج بأدراج مفتوحة وملابس مرتبة",k:"il-108"},
{code:"IL-109",c:"bedroom",t:"غرفة نوم بحائط شرائح خشب وإضاءة مخفية",k:"il-109"},
{code:"IL-110",c:"bedroom",t:"سرير خشب مدمج مع خزائن جانبية وعلوية",k:"il-110"},
{code:"IL-111",c:"bedroom",t:"غرفة نوم سرير منجد وحائط خشب وإضاءة معلقة",k:"il-111"},
{code:"IL-112",c:"bedroom",t:"غرفة نوم صغيرة بسرير أدراج ودولاب مدمج",k:"il-112"},
{code:"IL-113",c:"bedroom",t:"غرفة نوم بتسريحة خشب ومرآة دائرية",k:"il-113"},
{code:"IL-114",c:"bedroom",t:"غرفة نوم مينيمال بأوك جوزي وألوان هادية",k:"il-114"},
{code:"IL-115",c:"bedroom",t:"غرفة نوم بحنية مقوسة وإضاءة دافئة",k:"il-115"},
{code:"IL-116",c:"bedroom",t:"غرفة نوم شباب بمكتب ورفوف خشب",k:"il-116"},
{code:"IL-117",c:"bedroom",t:"ماستر بدريسنج روم مفتوح ولوحة كريمي وأوك",k:"il-117"},
{code:"IL-118",c:"reception",t:"ريسيبشن بوحدة تلفزيون شرائح خشب وإضاءة LED",k:"il-118"},
{code:"IL-119",c:"reception",t:"ريسيبشن بكنب بيج وطاولة خشب وتكسية حائط",k:"il-119"},
{code:"IL-120",c:"reception",t:"ريسيبشن بفاصل خشب هندسي وأرضية رخام",k:"il-120"},
{code:"IL-121",c:"reception",t:"ريسيبشن برفوف خشب غامق وتلفزيون وكراسي خضراء",k:"il-121"},
{code:"IL-122",c:"reception",t:"مجلس عربي بجلسات أرضية وخشب وفوانيس",k:"il-122"},
{code:"IL-123",c:"reception",t:"ريسيبشن بأسقف جبس وإضاءة مخفية وسايدبورد",k:"il-123"},
{code:"IL-124",c:"living",t:"لفنج بوحدة تلفزيون خشب وكنبة بيج ونباتات",k:"il-124"},
{code:"IL-125",c:"living",t:"لفنج دافئ بوحدة تلفزيون أوك وسجادة وكرسي بوكليه",k:"il-125"},
{code:"IL-126",c:"living",t:"لفنج بحائط مكتبة خشب وسلّم متحرك",k:"il-126"},
{code:"IL-127",c:"living",t:"لفنج بحنية تلفزيون وتخزين مخفي خشب غامق",k:"il-127"},
{code:"IL-128",c:"dining",t:"سفرنج بطاولة خشب ومقعد وإضاءة معلقة",k:"il-128"},
{code:"IL-129",c:"dining",t:"سفرنج دائري مفتوح على المطبخ بإضاءة نحاس",k:"il-129"},
{code:"IL-130",c:"dining",t:"سفرة كلاسيك حديث بسايدبورد ومرآة وثريا",k:"il-130"},
{code:"IL-131",c:"bath",t:"وحدة حوض جوز مشقّق بسطح تيرازو ومرآة مقوّسة مضيئة",k:"il-131"},
{code:"IL-132",c:"bath",t:"وحدة حوض بلوط أبيض بحوض حجري وخزانة زجاج مضلع",k:"il-132"},
{code:"IL-133",c:"bath",t:"وحدة حوض مزدوجة بلوط أسود مدخن ورخام رمادي",k:"il-133"},
{code:"IL-134",c:"bath",t:"وحدة حوض أخضر سيجم بمقابض نحاسية",k:"il-134"},
{code:"IL-135",c:"bath",t:"وحدة حوض منحنية بيج بحوض مدمج ومرآة دائرية مضيئة",k:"il-135"},
{code:"IL-136",c:"bath",t:"حمام صغير: وحدة حوض معلّقة ومرآة بإطار خشب",k:"il-136"},
{code:"IL-137",c:"bath",t:"حمام جاباندي بوحدة رماد فاتح وفانوس ورقي",k:"il-137"},
{code:"IL-138",c:"bath",t:"وحدة حوض بإطار أسود وخشب مدخن وكوارتز أبيض",k:"il-138"},
{code:"IL-139",c:"bath",t:"وحدة حوض بحوض منحوت من قطعة حجر واحدة",k:"il-139"},
{code:"IL-140",c:"bath",t:"وحدة حوض كلاسيك بدهان جريج ورخام كرارا",k:"il-140"},
{code:"IL-141",c:"bath",t:"وحدة حوض بسطح تيرازو وقاعدة بلوط",k:"il-141"},
{code:"IL-142",c:"bath",t:"حمام مينيمال بوحدة خشب معلّقة وحوض حجري منحوت",k:"il-142"},
{code:"IL-143",c:"bath",t:"وحدة حوض مزدوجة بمرآتين مضيئتين وبرجي تخزين",k:"il-143"},
{code:"IL-144",c:"bath",t:"حمام شقة صغيرة بوحدة ركنية وحوض دائري",k:"il-144"},
{code:"IL-145",c:"bath",t:"حمام رخام فاخر بوحدة حوض معلّقة وتفاصيل نحاسية",k:"il-145"},
{code:"IL-146",c:"bath",t:"وحدة حوض عائلية بحوضين وأدراج عميقة",k:"il-146"},
{code:"IL-147",c:"bath",t:"وحدة حوض أخضر داكن بطراز كلاسيكي وأرضية سداسية",k:"il-147"},
{code:"IL-148",c:"bath",t:"وحدة حوض معلّقة بواجهات مشرّحة وكابينة زجاج مضلع",k:"il-148"},
{code:"IL-149",c:"bath",t:"وحدة حوض لاكيه أبيض بإطار بلوط وسلة غسيل مدمجة",k:"il-149"},
{code:"IL-150",c:"bath",t:"وحدة حوض خشب دافئ داخل تجويف مقوّس وقرميد تراكوتا",k:"il-150"},
{code:"IL-151",c:"bath",t:"وحدة حوض معلّقة بسطح حجري وخزانة مرآة مضيئة",k:"il-151"},
{code:"IL-152",c:"bath",t:"وحدة حوض تحت الشباك بضوء طبيعي وخشب فاتح",k:"il-152"},
{code:"IL-153",c:"bath",t:"حائط تخزين كامل بارتفاع الحمام بلوط وتجويف عرض",k:"il-153"},
{code:"IL-154",c:"bath",t:"حمام ضيوف بوحدة صغيرة بواجهة مشرّحة وبلاط أخضر",k:"il-154"},
{code:"IL-155",c:"bath",t:"وحدة حوض بسطح حجري متدلّي وأدراج خشب",k:"il-155"},
{code:"IL-156",c:"tv",t:"وحدة تلفزيون جوز معلّقة على حائط ألواح مشرّحة",k:"il-156"},
{code:"IL-157",c:"tv",t:"مكتبة حائط كاملة والتلفزيون مدمج فيها",k:"il-157"},
{code:"IL-158",c:"tv",t:"حائط تلفزيون بحجر طبيعي ووحدة منخفضة",k:"il-158"},
{code:"IL-159",c:"tv",t:"وحدة تلفزيون جاباندي بلوط فاتح ورفوف مفتوحة",k:"il-159"},
{code:"IL-160",c:"tv",t:"حائط تلفزيون بلوط أسود مدخن وتفاصيل نحاسية",k:"il-160"},
{code:"IL-161",c:"tv",t:"وحدة حائط بفتحات عرض وخزائن زجاجية",k:"il-161"},
{code:"IL-162",c:"tv",t:"وحدة تلفزيون منحنية بيج دافئ",k:"il-162"},
{code:"IL-163",c:"tv",t:"وحدة تلفزيون بلوط مع جلسة وأدراج تخزين",k:"il-163"},
{code:"IL-164",c:"tv",t:"حائط تلفزيون رخامي بتفاصيل نحاسية",k:"il-164"},
{code:"IL-165",c:"tv",t:"وحدة تلفزيون مدمجة لشقة صغيرة أبيض وبلوط",k:"il-165"},
{code:"IL-166",c:"tv",t:"حائط ميديا بمدفأة خطية وألواح خشب",k:"il-166"},
{code:"IL-167",c:"tv",t:"وحدة تلفزيون آرت ديكو بلوط ودهان أخضر داكن",k:"il-167"},
{code:"IL-168",c:"tv",t:"مكتبة حائط بالتلفزيون وركن مكتب",k:"il-168"},
{code:"IL-169",c:"tv",t:"وحدة تلفزيون بألواح أكوستيك وإطار حديد أسود",k:"il-169"},
{code:"IL-170",c:"tv",t:"وحدة تلفزيون بلوط فاتح بواجهات قش",k:"il-170"},
{code:"IL-171",c:"tv",t:"وحدة تلفزيون معلّقة في غرفة نوم",k:"il-171"},
{code:"IL-172",c:"tv",t:"وحدة تلفزيون لاكيه توب بيج بفتحات مضيئة",k:"il-172"},
{code:"IL-173",c:"tv",t:"وحدة تلفزيون بقاعدة ترافرتين ورفوف بلوط معلّقة",k:"il-173"},
{code:"IL-174",c:"tv",t:"حائط تلفزيون بخزائن كاملة على الجانبين",k:"il-174"},
{code:"IL-175",c:"tv",t:"وحدة تلفزيون بإطار حديد أسود ورفوف بلوط",k:"il-175"},
{code:"IL-176",c:"tv",t:"وحدة تلفزيون بسطح تيرازو وقاعدة مشرّحة",k:"il-176"},
{code:"IL-177",c:"tv",t:"حائط تلفزيون بألواح خشب سحّابة تخفي الشاشة",k:"il-177"},
{code:"IL-178",c:"tv",t:"مجلس مصري بجدار تلفزيون خشب دافئ وأقواس",k:"il-178"},
{code:"IL-179",c:"tv",t:"وحدة تلفزيون برفّ حجري سميك وخزائن خشب",k:"il-179"},
{code:"IL-180",c:"tv",t:"وحدة تلفزيون جوز مع رف ساوند بار وتخزين كابلات",k:"il-180"}
];
var PAGE=24,cur="all",shown=PAGE,loading={};
var SRCMAP=window.TD_SRC||{};
function srcOf(k){return SRCMAP[k]||(window.TD_IMG&&window.TD_IMG[k])||"";}
function $(id){return document.getElementById(id);}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function list(){return cur==="all"?ITEMS:ITEMS.filter(function(x){return x.c===cur||(cur==="reception"&&x.c==="living")});}
function ensure(c){
  if(loading[c]) return; loading[c]=1;
  (CHUNKS[c]||[]).forEach(function(f,i){
    var s=document.createElement("script"); s.src=f+"?v=2"; s.async=true;
    s.onload=fill;
    document.head.appendChild(s);
  });
}
function fill(){
  var imgs=document.querySelectorAll("#illusGrid img[data-k]");
  for(var i=0;i<imgs.length;i++){
    var k=imgs[i].getAttribute("data-k");
    var u=srcOf(k);
    if(!imgs[i].getAttribute("src") && u) imgs[i].src=u;
  }
}
function card(it){
  var href="https://wa.me/201017265996?text="+encodeURIComponent("عايز تصميم زي: "+it.t+" (كود "+it.code+")");
  var src=srcOf(it.k);
  return '<article class="card" data-k="'+it.k+'"><div class="ph"><span class="tag gold">تصميم توضيحي</span><img loading="lazy" decoding="async" alt="'+esc(it.t)+' — تصميم توضيحي من توب ديزاين" data-k="'+it.k+'"'+(src?' src="'+src+'"':'')+'></div><div class="t"><b>'+esc(it.t)+'</b><span class="c">تصميم توضيحي · كود '+it.code+'</span><a class="wbtn" target="_blank" rel="noopener" href="'+href+'">اطلب تفاصيل</a></div></article>';
}
function chips(){
  var c=$("ilchips"); if(!c) return;
  c.innerHTML='<button type="button" data-c="all"'+(cur==="all"?' class="on"':'')+'>كل الأقسام</button>'+CATS.map(function(k){return '<button type="button" data-c="'+k[0]+'"'+(k[0]===cur?' class="on"':'')+'>'+k[1]+'</button>'}).join("");
}
function render(){
  var g=$("illusGrid"); if(!g) return;
  var L=list(), part=L.slice(0,shown);
  g.innerHTML=part.map(card).join("");
  var m=$("ilmore"); if(m) m.hidden=L.length<=shown;
  chips(); fill();
  var need={}; part.forEach(function(it){ if(!srcOf(it.k)) need[it.c]=1; });
  Object.keys(need).forEach(ensure);
}
function pick(k){cur=k;shown=PAGE;render();}
function wire(){
  var c=$("ilchips");
  if(c) c.addEventListener("click",function(e){var b=e.target.closest("[data-c]");if(b)pick(b.dataset.c)});
  var m=$("ilmore");
  if(m) m.addEventListener("click",function(){shown+=PAGE;render()});
  var g=$("illusGrid");
  if(g) g.addEventListener("click",function(e){
    if(e.target.closest("a")) return;
    var card=e.target.closest(".card"); if(!card) return;
    var k=card.getAttribute("data-k"), src=srcOf(k);
    var iv=$("iv"), im=$("ivimg");
    if(iv&&im&&src){ im.src=src; im.alt=""; if(iv.showModal) iv.showModal(); else iv.setAttribute("open",""); }
  });
}
function boot(){
  var p=document.querySelector("#illustrative .sec-h p");
  if(p&&p.dataset.n!=="1"){p.textContent=p.textContent+" · "+ITEMS.length+" تصميم لكل الأقسام";p.dataset.n="1";}
  wire();
  var sec=$("illustrative");
  if(sec&&"IntersectionObserver" in window){
    var io=new IntersectionObserver(function(en){ if(en[0].isIntersecting){ render(); io.disconnect(); } },{rootMargin:"500px"});
    io.observe(sec);
  } else render();
}
if(document.readyState!=="loading") boot(); else document.addEventListener("DOMContentLoaded",boot);
})();

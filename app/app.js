const LEVEL_COLORS = {
  indigo:  { solid: "rgb(134, 140, 203)",  soft: "rgba(134, 140, 203, 0.18)", deep: "rgb(72, 63, 177)" },
  emerald:  { solid: "rgb(89, 181, 148)",  soft: "rgba(89, 181, 148, 0.18)", deep: "rgb(23, 113, 88)" },
  sky:  { solid: "rgb(91, 168, 203)",  soft: "rgba(91, 168, 203, 0.18)", deep: "rgb(22, 102, 145)" },
  violet:  { solid: "rgb(156, 139, 204)",  soft: "rgba(156, 139, 204, 0.18)", deep: "rgb(105, 51, 189)" },
  amber:  { solid: "rgb(204, 170, 80)",  soft: "rgba(204, 170, 80, 0.18)", deep: "rgb(160, 85, 27)" },
  rose:  { solid: "rgb(204, 124, 136)",  soft: "rgba(204, 124, 136, 0.18)", deep: "rgb(168, 34, 67)" },
  teal:  { solid: "rgb(85, 182, 170)",  soft: "rgba(85, 182, 170, 0.18)", deep: "rgb(32, 112, 106)" },
  orange:  { solid: "rgb(204, 143, 94)",  soft: "rgba(204, 143, 94, 0.18)", deep: "rgb(171, 70, 29)" },
  cyan:  { solid: "rgb(79, 181, 197)",  soft: "rgba(79, 181, 197, 0.18)", deep: "rgb(31, 110, 132)" },
  fuchsia:  { solid: "rgb(193, 129, 203)",  soft: "rgba(193, 129, 203, 0.18)", deep: "rgb(146, 42, 156)" },
  gray:  { solid: "rgb(145, 153, 166)",  soft: "rgba(145, 153, 166, 0.18)", deep: "rgb(75, 86, 102)" }
};

const CATEGORY_LABELS = {
  greeting: "سلام و احوال‌پرسی",
  personal: "اطلاعات شخصی",
  number: "اعداد",
  color: "رنگ‌ها",
  family: "خانواده و افراد",
  food: "غذا و نوشیدنی",
  home: "خانه و وسایل",
  clothing: "پوشاک",
  body: "بدن و سلامت",
  profession: "مشاغل",
  time: "زمان و تقویم",
  place: "مکان و جهت",
  transport: "حمل‌ونقل",
  shopping: "خرید و پول",
  hobby: "سرگرمی",
  nature: "آب‌وهوا و طبیعت",
  adjective: "صفات",
  verb: "افعال",
  preposition: "حروف اضافه و ربط",
  question: "کلمات پرسشی",
  school: "مدرسه و تحصیل",
  restaurant: "رستوران و کافه",
  technology: "فناوری",
  general: "عمومی",
  leisure: "اوقات فراغت",
  work: "کار",
  housing: "مسکن",
  travel: "سفر",
  media: "رسانه",
  environment: "محیط زیست",
  relationships: "روابط",
  society: "جامعه",
  education: "آموزش",
  health: "سلامتی"
};

const CATEGORY_EN = {
  "آب‌وهوا و بلایای طبیعی": "Weather & Natural Disasters",
  "آتش‌نشانی و امداد": "Firefighting & Rescue",
  "آداب و رسوم": "Customs & Traditions",
  "آرایشگاه و زیبایی": "Hair Salon & Beauty",
  "آشپزی و شیرینی‌پزی": "Cooking & Baking",
  "ابزار و مصالح ساختمانی": "Tools & Building Materials",
  "احساسات پیشرفته": "Advanced Emotions",
  "اخلاق و فلسفه اخلاق": "Ethics & Moral Philosophy",
  "ادبیات و شعر": "Literature & Poetry",
  "ارتش و درجات نظامی": "Army & Military Ranks",
  "اسطوره‌شناسی": "Mythology",
  "اصطلاحات روزمره": "Everyday Idioms",
  "اقتصاد دیجیتال و پلتفرم‌ها": "Digital Economy & Platforms",
  "الهیات و مطالعات دینی": "Theology & Religious Studies",
  "املاک و مستغلات": "Real Estate",
  "انرژی و معدن": "Energy & Mining",
  "انسان‌شناسی": "Anthropology",
  "اپرا و تئاتر موزیکال": "Opera & Musical Theatre",
  "اینترنت و شبکه‌های اجتماعی": "Internet & Social Media",
  "بازاریابی دیجیتال و برندینگ": "Digital Marketing & Branding",
  "بازیافت و مدیریت پسماند": "Recycling & Waste Management",
  "بازی‌ها و اسباب‌بازی": "Games & Toys",
  "باغ وحش و باغ گیاه‌شناسی": "Zoo & Botanical Garden",
  "باغبانی و گیاهان": "Gardening & Plants",
  "بیمه و بانکداری": "Insurance & Banking",
  "تاریخ و تمدن": "History & Civilization",
  "تجارت و بازرگانی": "Trade & Commerce",
  "تحصیلات عالی و دانشگاه": "Higher Education & University",
  "تغذیه و رژیم غذایی": "Nutrition & Diet",
  "جادو و شعبده‌بازی": "Magic & Conjuring",
  "جامعه‌شناسی": "Sociology",
  "جرم و مجازات": "Crime & Punishment",
  "جشنواره‌ها و کارناوال‌ها": "Festivals & Carnivals",
  "جغرافیا و ژئوپلیتیک": "Geography & Geopolitics",
  "جنگلداری و ماهیگیری": "Forestry & Fishing",
  "جواهرات و اکسسوری": "Jewelry & Accessories",
  "حراجی و عتیقه‌جات": "Auctions & Antiques",
  "حسابداری و گزارشگری مالی": "Accounting & Financial Reporting",
  "حقوق قرارداد و حمایت از مصرف‌کننده": "Contract Law & Consumer Protection",
  "حقوقی و قضایی": "Law & Justice",
  "حیوانات خانگی": "Pets",
  "حیوانات وحشی": "Wild Animals",
  "خانواده و خویشاوندی": "Family & Relatives",
  "خودرو و مکانیک": "Cars & Mechanics",
  "خیاطی و مد": "Tailoring & Fashion",
  "داروسازی و صنعت دارو": "Pharmacy & Pharma Industry",
  "دین و باورها": "Religion & Beliefs",
  "دیپلماسی و روابط بین‌الملل": "Diplomacy & International Relations",
  "رسانه‌های جمعی": "Mass Media",
  "رقص و باله": "Dance & Ballet",
  "رقص و هنرهای نمایشی": "Dance & Performing Arts",
  "روزنامه‌نگاری تخصصی": "Specialized Journalism",
  "ریاضیات": "Mathematics",
  "زبان‌شناسی و بلاغت": "Linguistics & Rhetoric",
  "زنبورداری و لبنیات": "Beekeeping & Dairy",
  "زیبایی‌شناسی و فلسفه هنر": "Aesthetics & Philosophy of Art",
  "زیست‌شناسی": "Biology",
  "ساختار زبان": "Language Structure",
  "سازمان‌های بین‌المللی": "International Organizations",
  "سرگرمی و فرهنگ": "Entertainment & Culture",
  "سلامت روان": "Mental Health",
  "سلامت عمومی و همه‌گیری": "Public Health & Epidemics",
  "سلامتی و طب مکمل": "Health & Complementary Medicine",
  "سنگ‌های قیمتی و جواهرات": "Gemstones & Jewelry",
  "سیاست و حکومت": "Politics & Government",
  "سینما و صنعت فیلم": "Cinema & Film Industry",
  "شخصیت": "Personality",
  "شعر و عروض": "Poetry & Prosody",
  "شیمی و فیزیک": "Chemistry & Physics",
  "صنایع دستی و کارهای دستی": "Handicrafts",
  "صنعت نساجی و مواد": "Textile Industry & Materials",
  "طبیعت پیشرفته": "Advanced Nature",
  "علوم اعصاب": "Neuroscience",
  "علوم اقلیمی و سیاست اقلیم": "Climate Science & Policy",
  "عکاسی و فیلم‌برداری": "Photography & Filmmaking",
  "فلسفه": "Philosophy",
  "فناوری و دیجیتال": "Technology & Digital",
  "فولکلور و سنت‌ها": "Folklore & Traditions",
  "قطار و حمل‌ونقل عمومی": "Trains & Public Transport",
  "قهوه، چای و تخمیر": "Coffee, Tea & Fermentation",
  "لجستیک و زنجیره تأمین": "Logistics & Supply Chain",
  "لوازم خانگی": "Household Appliances",
  "مبلمان و دکوراسیون": "Furniture & Decoration",
  "مد و زیبایی": "Fashion & Beauty",
  "مدیریت رویداد و عروسی": "Event & Wedding Management",
  "مدیریت منابع انسانی": "Human Resources Management",
  "مدیریت نوآوری و تحقیق و توسعه": "Innovation & R&D Management",
  "مدیریت و رهبری": "Management & Leadership",
  "مدیریت ورزش و رویدادهای ورزشی": "Sports & Event Management",
  "معماری و ساختمان‌سازی": "Architecture & Construction",
  "مهندسی عمران و زیرساخت": "Civil Engineering & Infrastructure",
  "موزه‌ها و گالری‌ها": "Museums & Galleries",
  "موسیقی و سازها": "Music & Instruments",
  "موسیقی کلاسیک": "Classical Music",
  "نانوایی و شیرینی‌پزی": "Bakery & Pastry",
  "نجوم": "Astronomy",
  "نظامی و دفاعی": "Military & Defense",
  "نقد ادبی و تئوری": "Literary Criticism & Theory",
  "نوشیدنی‌ها و شراب": "Drinks & Wine",
  "هتل و اقامتگاه": "Hotels & Accommodation",
  "هنر و خلاقیت": "Art & Creativity",
  "هنرهای تجسمی پیشرفته": "Advanced Visual Arts",
  "هنرهای نمایشی و سیرک": "Performing Arts & Circus",
  "هوانوردی و فرودگاه": "Aviation & Airports",
  "هوش مصنوعی و فناوری نوین": "AI & New Technology",
  "ورزش و تناسب اندام": "Sports & Fitness",
  "ورزش‌های انفرادی": "Individual Sports",
  "پزشکی تخصصی": "Specialized Medicine",
  "پلیس و امنیت": "Police & Security",
  "پول و امور مالی": "Money & Finance",
  "ژانرهای ادبی": "Literary Genres",
  "ژنتیک و بیوتکنولوژی": "Genetics & Biotechnology",
  "کارآفرینی و مالکیت فکری": "Entrepreneurship & Intellectual Property",
  "کامپیوتر و برنامه‌نویسی": "Computers & Programming",
  "کتاب و نشر": "Books & Publishing",
  "کشاورزی و دامداری": "Agriculture & Livestock",
  "کشاورزی و دامداری پیشرفته": "Advanced Agriculture & Livestock",
  "کشتیرانی و بندر": "Shipping & Ports",
  "کمدی و طنز": "Comedy & Satire",
  "گاسترونومی و مدیریت رستوران": "Gastronomy & Restaurant Management",
  "گردشگری و مهمان‌پذیری": "Tourism & Hospitality",
  "گیاهان و باغبانی پیشرفته": "Plants & Advanced Gardening"
};

const CATEGORY_KEY_EN = {
  "adjective": "Adjective",
  "body": "Body",
  "clothing": "Clothing",
  "color": "Colors",
  "education": "Education",
  "environment": "Environment",
  "family": "Family",
  "food": "Food & Drink",
  "general": "General",
  "greeting": "Greetings",
  "health": "Health",
  "hobby": "Hobbies",
  "home": "Home",
  "housing": "Housing",
  "leisure": "Leisure",
  "media": "Media",
  "nature": "Nature",
  "number": "Numbers",
  "personal": "Personal Info",
  "place": "Places",
  "preposition": "Prepositions",
  "profession": "Professions",
  "question": "Question Words",
  "relationships": "Relationships",
  "restaurant": "Restaurant",
  "school": "School",
  "shopping": "Shopping",
  "society": "Society",
  "technology": "Technology",
  "time": "Time",
  "transport": "Transport",
  "travel": "Travel",
  "verb": "Verbs",
  "work": "Work"
};

const ICONS = {
  book: "<path d=\"M4 19.5A2.5 2.5 0 0 1 6.5 17H20\"/><path d=\"M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z\"/>",
  layers: "<polygon points=\"12 2 2 7 12 12 22 7 12 2\"/><polyline points=\"2 17 12 22 22 17\"/><polyline points=\"2 12 12 17 22 12\"/>",
  quiz: "<rect x=\"8\" y=\"2\" width=\"8\" height=\"4\" rx=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"m9 14 2 2 4-4\"/>",
  review: "<polyline points=\"23 4 23 10 17 10\"/><path d=\"M20.49 15a9 9 0 1 1-2.12-9.36L23 10\"/>",
  grid: "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/>",
  target: "<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"6\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/>",
  chat: "<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/>",
  settings: "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z\"/>",
  user: "<path d=\"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/>",
  home: "<path d=\"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/><polyline points=\"9 22 9 12 15 12 15 22\"/>",
  stats: "<line x1=\"12\" y1=\"20\" x2=\"12\" y2=\"10\"/><line x1=\"18\" y1=\"20\" x2=\"18\" y2=\"4\"/><line x1=\"6\" y1=\"20\" x2=\"6\" y2=\"16\"/>",
  share: "<circle cx=\"18\" cy=\"5\" r=\"3\"/><circle cx=\"6\" cy=\"12\" r=\"3\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><line x1=\"8.59\" y1=\"13.51\" x2=\"15.42\" y2=\"17.49\"/><line x1=\"15.41\" y1=\"6.51\" x2=\"8.59\" y2=\"10.49\"/>",
  help: "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"/><line x1=\"12\" y1=\"17\" x2=\"12.01\" y2=\"17\"/>",
  info: "<circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"12\" y1=\"16\" x2=\"12\" y2=\"12\"/><line x1=\"12\" y1=\"8\" x2=\"12.01\" y2=\"8\"/>",
  utensils: "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\"/><path d=\"M7 2v20\"/><path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7\"/>",
  plane: "<path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z\"/>",
  briefcase: "<rect x=\"2\" y=\"7\" width=\"20\" height=\"14\" rx=\"2\"/><path d=\"M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\"/>",
  heart: "<path d=\"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z\"/>",
  leaf: "<path d=\"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z\"/><path d=\"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12\"/>",
  cpu: "<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"/><rect x=\"9\" y=\"9\" width=\"6\" height=\"6\"/><line x1=\"9\" y1=\"1\" x2=\"9\" y2=\"4\"/><line x1=\"15\" y1=\"1\" x2=\"15\" y2=\"4\"/><line x1=\"9\" y1=\"20\" x2=\"9\" y2=\"23\"/><line x1=\"15\" y1=\"20\" x2=\"15\" y2=\"23\"/><line x1=\"20\" y1=\"9\" x2=\"23\" y2=\"9\"/><line x1=\"20\" y1=\"14\" x2=\"23\" y2=\"14\"/><line x1=\"1\" y1=\"9\" x2=\"4\" y2=\"9\"/><line x1=\"1\" y1=\"14\" x2=\"4\" y2=\"14\"/>",
  cart: "<circle cx=\"9\" cy=\"21\" r=\"1\"/><circle cx=\"20\" cy=\"21\" r=\"1\"/><path d=\"M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6\"/>",
  car: "<path d=\"M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11\"/><path d=\"M3 17v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4\"/><circle cx=\"7.5\" cy=\"17.5\" r=\"1.5\"/><circle cx=\"16.5\" cy=\"17.5\" r=\"1.5\"/><path d=\"M9 17.5h6\"/>",
  clock: "<circle cx=\"12\" cy=\"12\" r=\"10\"/><polyline points=\"12 6 12 12 16 14\"/>",
  cap: "<path d=\"M22 10 12 5 2 10l10 5 10-5z\"/><path d=\"M6 12v5c3 3 9 3 12 0v-5\"/>",
  tv: "<rect x=\"2\" y=\"7\" width=\"20\" height=\"15\" rx=\"2\"/><polyline points=\"17 2 12 7 7 2\"/>",
  users: "<path d=\"M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M23 21v-2a4 4 0 0 0-3-3.87\"/><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"/>",
  banknote: "<rect x=\"2\" y=\"6\" width=\"20\" height=\"12\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M6 12h.01M18 12h.01\"/>",
  trophy: "<path d=\"M6 9H4.5a2.5 2.5 0 0 1 0-5H6\"/><path d=\"M18 9h1.5a2.5 2.5 0 0 0 0-5H18\"/><path d=\"M4 22h16\"/><path d=\"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22\"/><path d=\"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22\"/><path d=\"M18 2H6v7a6 6 0 0 0 12 0V2Z\"/>",
  flask: "<path d=\"M10 2v6L4.5 18a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 8V2\"/><line x1=\"8.5\" y1=\"2\" x2=\"15.5\" y2=\"2\"/><line x1=\"7\" y1=\"16\" x2=\"17\" y2=\"16\"/>",
  globe: "<circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/>",
  music: "<path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/>",
  palette: "<path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z\"/><circle cx=\"13.5\" cy=\"6.5\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"17.5\" cy=\"10.5\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"8.5\" cy=\"7.5\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"6.5\" cy=\"12.5\" r=\"1\" fill=\"currentColor\" stroke=\"none\"/>",
  scale: "<path d=\"m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z\"/><path d=\"m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z\"/><path d=\"M7 21h10\"/><path d=\"M12 3v18\"/><path d=\"M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2\"/>",
  hash: "<line x1=\"4\" y1=\"9\" x2=\"20\" y2=\"9\"/><line x1=\"4\" y1=\"15\" x2=\"20\" y2=\"15\"/><line x1=\"10\" y1=\"3\" x2=\"8\" y2=\"21\"/><line x1=\"16\" y1=\"3\" x2=\"14\" y2=\"21\"/>",
  shirt: "<path d=\"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z\"/>",
  droplet: "<path d=\"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z\"/>",
  pin: "<path d=\"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>",
  coffee: "<path d=\"M18 8h1a4 4 0 0 1 0 8h-1\"/><path d=\"M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z\"/><line x1=\"6\" y1=\"1\" x2=\"6\" y2=\"4\"/><line x1=\"10\" y1=\"1\" x2=\"10\" y2=\"4\"/><line x1=\"14\" y1=\"1\" x2=\"14\" y2=\"4\"/>",
  message: "<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/>",
  type: "<polyline points=\"4 7 4 4 20 4 20 7\"/><line x1=\"9\" y1=\"20\" x2=\"15\" y2=\"20\"/><line x1=\"12\" y1=\"4\" x2=\"12\" y2=\"20\"/>",
  hand: "<path d=\"M18 11V6a2 2 0 0 0-4 0v5\"/><path d=\"M14 10V4a2 2 0 0 0-4 0v6\"/><path d=\"M10 10.5V6a2 2 0 0 0-4 0v8\"/><path d=\"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15\"/>",
  tag: "<path d=\"M20.59 13.41 11 3H4v7l9.59 9.59a2 2 0 0 0 2.82 0l4.18-4.18a2 2 0 0 0 0-2.82z\"/><line x1=\"7\" y1=\"7\" x2=\"7.01\" y2=\"7\"/>",
  zap: "<polygon points=\"13 2 3 14 12 14 11 22 21 10 12 10 13 2\"/>",
  award: "<circle cx=\"12\" cy=\"8\" r=\"7\"/><polyline points=\"8.21 13.89 7 23 12 20 17 23 15.79 13.88\"/>",
  calendar: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/><line x1=\"16\" y1=\"2\" x2=\"16\" y2=\"6\"/><line x1=\"8\" y1=\"2\" x2=\"8\" y2=\"6\"/><line x1=\"3\" y1=\"10\" x2=\"21\" y2=\"10\"/>",
  flame: "<path d=\"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z\"/>",
  download: "<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"7 10 12 15 17 10\"/><line x1=\"12\" y1=\"15\" x2=\"12\" y2=\"3\"/>",
  file: "<path d=\"M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z\"/><polyline points=\"13 2 13 9 20 9\"/>",
  check: "<polyline points=\"20 6 9 17 4 12\"/>"
,
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><line x1="8" y1="6" x2="8.01" y2="6"/><line x1="12" y1="6" x2="12.01" y2="6"/><line x1="16" y1="6" x2="16.01" y2="6"/><line x1="8" y1="10" x2="8.01" y2="10"/><line x1="12" y1="10" x2="12.01" y2="10"/><line x1="16" y1="10" x2="16.01" y2="10"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  paw: '<circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/>',
  wifi: '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/>',
  bed: '<path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/>',
  scissors: '<circle cx="6" cy="6" r="3"/><path d="M8.12 8.12 12 12"/><path d="M20 4 8.12 15.88"/><circle cx="6" cy="18" r="3"/><path d="M14.8 14.8 20 20"/>',
  anchor: '<circle cx="12" cy="5" r="3"/><line x1="12" y1="22" x2="12" y2="8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/>',
  truck: '<rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',
  sparkles: '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>',
  megaphone: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  newspaper: '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0V9"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/>',
  pill: '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/>',
  gamepad: '<line x1="6" y1="11" x2="10" y2="11"/><line x1="8" y1="9" x2="8" y2="13"/><line x1="15" y1="12" x2="15.01" y2="12"/><line x1="18" y1="10" x2="18.01" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
  moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
  sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  telegram: '<path fill="currentColor" stroke="none" d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  search: '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
  volume: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
  gauge: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
  mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/>',
  headphones: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
  pen: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>',
  notebook: '<path d="M2 6a2 2 0 0 1 2-2h16v16H4a2 2 0 0 1-2-2z"/><path d="M2 18a2 2 0 0 1 2-2h16"/><path d="M8 2v20"/>',
  cards: '<rect x="3" y="6" width="13" height="16" rx="2"/><path d="M16 6V5a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-1"/>',
  shuffle: '<path d="M2 18h4l10-12h4"/><path d="m18 4 2 2-2 2"/><path d="M2 6h4l2.5 3"/><path d="M13.5 15 16 18h4"/><path d="m18 16 2 2-2 2"/>',
  menu: '<line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>',
  chevronDown: '<polyline points="6 9 12 15 18 9"/>',
  chevronUp: '<polyline points="18 15 12 9 6 15"/>',
  chevronLeft: '<polyline points="15 18 9 12 15 6"/>',
  chevronRight: '<polyline points="9 18 15 12 9 6"/>',
  arrowLeft: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
  arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
  arrowUp: '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
  filter: '<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  glasses: '<circle cx="6" cy="15" r="4"/><circle cx="18" cy="15" r="4"/><path d="M10 15a2 2 0 0 1 4 0"/><path d="M2 15 4 7h2"/><path d="M22 15 20 7h-2"/>',
  bookOpen: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  puzzle: '<path d="M14 3v4a2 2 0 1 0 4 0h3v7h-4a2 2 0 1 0 0 4h4v3H14v-4a2 2 0 1 0-4 0v4H3v-7h4a2 2 0 1 0 0-4H3V3h7v4a2 2 0 1 0 4 0z"/>',
  list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
  checkCircle: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
  xCircle: '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',
  alert: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  refresh: '<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
  edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4Z"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
};
function svgIcon(name) {
  const dir = name.indexOf("arrow") === 0 || name.indexOf("chevron") === 0 || name === "undo" || name === "redo" || name === "corner-up-left" || name === "corner-up-right";
  const noflip = name === "volume" || name === "play" || name === "gauge" || name === "headphones" || name === "mic";
  return "<svg data-icon-name=\"" + name + "\" class=\"icon-anim" + (dir ? " icon-dir" : "") + (noflip ? " icon-noflip" : "") + "\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">" + (ICONS[name] || ICONS.tag) + "</svg>";
}
function setTopbarIcon() {}
function icon(name, cls) {
  return "<span class=\"icon " + (cls || "nav-icon") + "\">" + svgIcon(name) + "</span>";
}
const CAT_ICON_RULES = [
  [["رویداد", "عروسی"], "calendar"],
  [["منابع انسانی", "انسان‌شناسی"], "users"],
  [["نوآوری", "تحقیق"], "flask"],
  [["اقلیم"], "leaf"],
  [["اخلاق"], "scale"],
  [["افعال", "فعل"], "message"],
  [["غذا", "رستوران", "آشپزی", "food", "restaurant", "نانوایی", "شیرینی"], "utensils"],
  [["سفر", "travel", "گردش", "هواپیما", "هوانوردی", "فرودگاه"], "plane"],
  [["شغل", "مشاغل", "profession", "کار", "work", "تجارت", "بازرگانی"], "briefcase"],
  [["سلامت", "سلامتی", "health", "بدن", "body", "پزشکی"], "heart"],
  [["داروسازی", "دارو"], "pill"],
  [["طبیعت", "محیط", "nature", "environment", "آب‌وهوا", "گیاه", "کشاورزی", "دامداری", "جنگلداری", "ماهیگیری", "زنبورداری", "لبنیات", "بازیافت", "پسماند"], "leaf"],
  [["فناوری", "technology", "رایانه", "هوش", "کامپیوتر", "برنامه‌نویسی"], "cpu"],
  [["اینترنت", "شبکه"], "wifi"],
  [["خانه", "مسکن", "home", "housing", "لوازم خانگی", "مبلمان", "دکوراسیون"], "home"],
  [["خرید", "shopping", "پول"], "cart"],
  [["حمل", "transport", "خودرو", "ماشین", "لجستیک", "زنجیره"], "truck"],
  [["زمان", "time", "تقویم", "ساعت", "تاریخ", "تمدن"], "clock"],
  [["مدرسه", "school", "آموزش", "education", "تحصیل", "دانشگاه"], "cap"],
  [["رسانه", "media", "تلویزیون", "فیلم"], "tv"],
  [["روزنامه"], "newspaper"],
  [["خانواده", "family", "روابط", "relationships", "جامعه", "society", "افراد", "فولکلور", "سنت", "آداب"], "users"],
  [["بانک", "اقتصاد", "money", "مالی", "حسابداری"], "banknote"],
  [["ورزش", "sport"], "trophy"],
  [["بازی", "اسباب"], "gamepad"],
  [["علم", "science", "شیمی", "فیزیک", "زیست", "ژنتیک", "بیوتکنولوژی", "اعصاب"], "flask"],
  [["زبان", "language"], "globe"],
  [["موسیقی", "music", "اپرا", "تئاتر", "رقص", "باله"], "music"],
  [["هنر", "art", "موزه", "گالری"], "palette"],
  [["حقوق", "law", "قانون", "جرم", "مجازات"], "scale"],
  [["سیاست", "حکومت"], "flag"],
  [["عدد", "number", "اعداد", "ریاضیات"], "hash"],
  [["پرسش", "question"], "help"],
  [["لباس", "clothing", "پوشاک", "نساجی"], "shirt"],
  [["رنگ", "color"], "droplet"],
  [["مکان", "place", "جهت", "جغرافیا", "ژئوپلیتیک"], "pin"],
  [["سرگرمی", "hobby", "اوقات", "leisure", "کمدی", "طنز"], "smile"],
  [["صفت", "adjective"], "type"],
  [["سلام", "greeting"], "hand"],
  [["احساسات"], "heart"],
  [["شخصیت"], "users"],
  [["دین", "باور", "الهیات", "نجوم", "اسطوره"], "star"],
  [["فلسفه", "ادبیات", "شعر", "عروض", "نقد ادبی", "ژانر", "کتاب", "نشر"], "book"],
  [["اصطلاحات"], "message"],
  [["نوشیدنی", "شراب", "قهوه", "چای"], "coffee"],
  [["مد", "زیبایی", "جواهر", "آرایشگاه", "حراجی", "عتیقه", "جادو"], "sparkles"],
  [["ابزار", "مصالح"], "wrench"],
  [["حیوان"], "paw"],
  [["آتش‌نشانی", "امداد"], "flame"],
  [["هتل", "اقامتگاه"], "bed"],
  [["خیاطی"], "scissors"],
  [["کشتیرانی", "بندر"], "anchor"],
  [["انرژی", "معدن"], "zap"],
  [["مدیریت", "رهبری"], "briefcase"],
  [["معماری", "ساختمان", "املاک", "عمران", "زیرساخت"], "building"],
  [["بازاریابی", "برندینگ"], "megaphone"],
  [["personal"], "user"],
  [["preposition", "حرف اضافه"], "type"],
  [["عمومی", "general"], "tag"]
];
function categoryIcon(cat) {
  if (cat === "swear") return "zap";
  if (cat === "catchphrase") return "chat";
  const hay = (categoryLabel(cat) + " " + cat + " " + (CATEGORY_EN[cat] || "") + " " + (CATEGORY_KEY_EN[cat] || "")).toLowerCase();
  for (let i = 0; i < CAT_ICON_RULES.length; i++) {
    const words = CAT_ICON_RULES[i][0];
    for (let j = 0; j < words.length; j++) {
      if (hay.indexOf(words[j].toLowerCase()) !== -1) return CAT_ICON_RULES[i][1];
    }
  }
  return "tag";
}
const SENT_ICONS = {
  "سلام و احوال‌پرسی": "hand",
  "معرفی و آشنایی": "user",
  "خرید": "cart",
  "رستوران و کافه": "utensils",
  "مسیر و جهت": "pin",
  "مکالمه روزمره": "chat",
  "تلفن و پیام": "phone",
  "سلامتی": "heart",
  "سفر": "plane",
  "خداحافظی": "smile",
  "اداره و مدارک": "building",
  "دکتر و درمان": "pill",
  "کار و شغل": "briefcase",
  "حمل‌ونقل عمومی": "truck",
  "خانه و همسایه": "home",
  "بانک و پول": "cart"
};
function sentIcon(cat) { return SENT_ICONS[cat] || "chat"; }
function capFirst(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
function wordDisplay(w) { return (w && w.a ? capFirst(w.a) + " " : "") + (w ? w.d : ""); }
const LEVEL_ICONS = ["book", "message", "chat", "globe", "target", "zap", "award", "trophy", "flame", "star"];

const WORD_TYPE_ORDER = ["اسم", "فعل", "صفت", "قید", "ضمیر", "حرف اضافه", "حرف ربط", "عدد", "عبارت", "کلمه پرسشی", "حرف ندا"];

const QUIZ_KINDS = ["de2fa", "fa2de", "de2en", "listen", "type"];
const REVIEW_QUIZ_KINDS = ["de2fa", "fa2de", "de2en", "listen"];
const QUIZ_KINDS_EN = ["de2en", "en2de", "listen", "type"];
const REVIEW_QUIZ_KINDS_EN = ["de2en", "en2de", "listen"];
function quizKinds(review) {
  if (settings.lang === "en") return review ? REVIEW_QUIZ_KINDS_EN : QUIZ_KINDS_EN;
  return review ? REVIEW_QUIZ_KINDS : QUIZ_KINDS;
}
const TYPE_EN = { "اسم": "noun", "فعل": "verb", "صفت": "adjective", "قید": "adverb", "ضمیر": "pronoun", "حرف اضافه": "preposition", "حرف ربط": "conjunction", "عدد": "number", "عبارت": "phrase", "کلمه پرسشی": "question word", "حرف ندا": "interjection" };
function typeLabel(tp) {
  if (settings.lang === "en" && TYPE_EN[tp]) return TYPE_EN[tp];
  return tp;
}
function LOCALE() { return settings.lang === "en" ? "en-US" : "fa-IR"; }
function num(n) { return Number(n || 0).toLocaleString(LOCALE()); }
function isoLtr(s) { return "\u2066" + String(s == null ? "" : s) + "\u2069"; }
function isoRtl(s) { return "\u2067" + String(s == null ? "" : s) + "\u2069"; }
function pctText(p) { return isoLtr(num(p) + (settings.lang === "en" ? "%" : "٪")); }
function fracText(a, b) { return isoLtr(num(a) + "/" + num(b)); }
function plusText(n) { return isoLtr("+" + num(n)); }
function bdiLtr(s, cls) { return '<bdi dir="ltr" class="bidi-inline' + (cls ? " " + cls : "") + '">' + escapeHtml(s) + "</bdi>"; }
function dateText(s) { return isoLtr(s); }
function isoLatinRuns(str) {
  return String(str).split(/(\{[A-Za-z]+\})/g).map(part => /^\{[A-Za-z]+\}$/.test(part) ? part : part.replace(/[A-Za-z][A-Za-z0-9]*(?:[ .\-\/+][A-Za-z0-9]+)*/g, m => "\u2066" + m + "\u2069")).join("");
}
function t(k, vars) {
  let s = ((STR[settings.lang] || STR.fa)[k] || STR.fa[k] || k);
  if (settings.lang !== "en") s = isoLatinRuns(s);
  if (vars) Object.keys(vars).forEach(key => { s = s.split("{" + key + "}").join(vars[key]); });
  return s;
}
const STR = {
  fa: {
    appTitle: "DeVoc",
    appSub: "از مبتدی تا پیشرفته",
    levels: "سطوح",
    wordsSection: "لغات",
    quizzes: "آزمون",
    review: "مرور",
    categories: "دسته‌بندی‌ها",
    practice: "تمرین",
    prodPracticeTitle: "تمرین‌های تولیدی",
    sentences: "جملات محاوره‌ای",
    dailyLife: "روزمرگی در آلمان",
    settings: "تنظیمات",
    searchPh: "جستجو",
    totalWords: "واژه در مجموع",
    audioNote: "این برنامه به‌صورت رایگان برای کاربران ایرانی در سراسر جهان ساخته شده است!",
    reviewViewBtn: "مشاهده کلمات یاد گرفته‌شده",
    reviewQuizBtn: "آزمون مرور",
    dueBtn: "مرور سررسید امروز",
    goWords: "لغات",
    goFlash: "فلش‌کارت",
    goDict: "دیکته شنیداری",
    goStats: "آمار",
    goProfile: "پروفایل",
    goHelp: "راهنما",
    goAbout: "درباره ما",
    grammar: "گرامر",
    cases: "حالت‌ها",
    casesToggle: "حالت‌های اسم",
    casesHide: "بستن حالت‌ها",
    caseSingular: "مفرد",
    caseSingularM: "مفرد مذکر",
    caseSingularF: "مفرد مؤنث",
    casePlural: "جمع",
    caseNom: "فاعلی",
    caseAkk: "مفعول مستقیم",
    caseDat: "مفعول غیرمستقیم",
    caseGen: "ملکی",
    casesArticleTable: "جدول حرف‌های تعریف معین",
    casesGenderRules: "چرا der، die یا das؟ قاعده‌های جنسیت اسم",
    casesExamples: "مثال‌ها: چرا این حالت؟",
    casesBrowse: "همهٔ اسم‌ها بر اساس جنسیت و حالت",
    casesSearchPh: "جستجو",
    casesGenderFilter: "جنسیت",
    casesFocusFilter: "تمرکز روی حالت",
    casesCount: "{a} اسم از {b} اسم",
    casesPrev: "قبلی",
    casesNext: "بعدی",
    casesPage: "صفحهٔ {a} از {b}",
    casesNoData: "صرف این اسم هنوز آماده نشده است.",
    casesAudioPending: "صدای این عبارت هنوز آماده نشده است",
    casesGenderWhy: "چرا این جنسیت؟",
    casesDeclWhy: "چرا این صورت‌ها؟",
    casesPatternFilter: "نوع صرف (دسته‌بندی صرفی)",
    casesPatternHint: "اسم‌ها را بر اساس نوع صرفشان جدا کن: هر دسته قاعدهٔ خودش را دارد و تعداد اسم‌هایش کنارش نوشته شده است.",
    casesPatternExamples: "نمونه‌های این دسته با صدا",
    casesQuizTitle: "آزمون حالت‌ها",
    casesQuizIntro: "هر آزمون ۱۰ سؤال دارد: انتخاب صورت درست، جملهٔ جای‌خالی با حرف اضافه یا فعل حاکم، و تشخیص حالت. می‌توانی هر دستهٔ صرفی را جدا مرور کنی یا آزمون ترکیبی بدهی.",
    casesQuizMixed: "ترکیبی (همه)",
    casesQuizProgress: "بهترین نتیجه‌ها: {a} از {b} ({p})",
    casesQuizStart: "شروع آزمون ({n} سؤال)",
    casesQuizAgain: "آزمون دوباره",
    casesQuizResult: "نتیجه: {a} از {b} ({p})",
    casesQuizStep: "سؤال {a} از {b} — امتیاز {s}",
    casesQuizForm: "صورت {kase} از «{noun}» در {num} کدام است؟",
    casesQuizGapSub: "اسم: {noun} — {num}",
    casesQuizIdentify: "«{phrase}» کدام حالت از «{noun}» در {num} است؟",
    casesPartTeach: "آموزش کامل",
    casesPartTeachSub: "جدول حرف تعریف، چهار حالت، قاعده‌ها و مثال‌ها",
    casesPartWords: "اسم‌های دسته‌بندی‌شده",
    casesPartWordsSub: "{n} اسم در {g} دستهٔ صرفی",
    casesPartQuizSub: "بهترین نتیجه‌ها: {a} از {b}",
    casesAllNouns: "همهٔ اسم‌ها",
    casesPatternRules: "قاعده‌های نوع صرف (دسته‌بندی صرفی)",
    stories: "داستان‌ها",
    goContact: "تماس با ما",
    playAll: "پخش کل داستان",
    contactIntro: "برای پیشنهاد، گزارش مشکل یا همکاری با ما در ارتباط باشید:",
    contactEmail: "ایمیل",
    contactTelegram: "تلگرام",
    tourSkip: "رد کردن تور",
    tourNext: "بعدی",
    tourFinish: "شروع یادگیری",
    tourTitle: "تور راهنمای DeVoc",
    pickerDomain: "بخش آزمون",
    domVocab: "لغت",
    domGrammar: "گرامر",
    domDaily: "روزمرگی",
    domStory: "داستانی",
    pickerKindsLabel: "نوع سؤال را انتخاب کن (می‌توانی چند نوع را با هم انتخاب کنی):",
    pickerGrammarLevels: "سطح گرامر را انتخاب کن (می‌توانی چند سطح را با هم انتخاب کنی):",
    pickerDailySub: "کدام بخش روزمرگی؟",
    quizGrammar: "آزمون گرامر",
    quizDaily: "آزمون روزمرگی",
    quizStory: "آزمون داستانی",
    quizMixed: "آزمون ترکیبی",
    storyPickTitle: "انتخاب داستان",
    storyListenFirst: "اول داستان را با دقت گوش کن و بخوان، بعد «آماده‌ام» را بزن:",
    storyReady: "آماده‌ام، سؤال‌ها را نشان بده",
    storyReadyTitle: "برای سؤال‌ها آماده‌ای؟",
    storyColorsTitle: "راهنمای رنگ کلمات:",
    posNoun: "اسم",
    posVerb: "فعل",
    posAdj: "صفت",
    posAdv: "قید",
    posPrep: "حرف اضافه",
    posPron: "ضمیر",
    posArt: "حرف تعریف",
    grammarChapters: "فصل‌های این سطح",
    grammarQuizBtn: "آزمون این فصل",
    grammarReviewBtn: "مرور این سطح",
    grammarExamples: "مثال‌ها",
    swearSection: "فحش‌ها",
    catchSection: "تیکه‌کلام‌ها",
    colloquialSection: "جملات محاوره‌ای",
    casualSection: "جملات خودمونی",
    levelCatsTitle: "دسته‌های این سطح",
    levelCatsBtn: "دسته‌بندی‌های این سطح",
    levelCatsHint: "می‌توانی چند دسته را با هم انتخاب کنی؛ اگر هیچ دسته‌ای انتخاب نکنی، همه کلمات سطح نشان داده می‌شود.",
    levelCatsShow: "نمایش {n} کلمه",
    levelFlashBtn: "فلش‌کارت این سطح",
    flashCatsLabel: "دسته‌بندی‌ها",
    flashCatsHint: "یک یا چند دسته را انتخاب کن؛ فلش‌کارت فقط از کلمات همان دسته‌ها ساخته می‌شود.",
    flashCatSelectAll: "انتخاب همه",
    flashCatClear: "پاک کردن انتخاب",
    flashCatNone: "برای شروع، دست‌کم یک دسته را انتخاب کن.",
    flashCatSummary: "{a} از {b} دسته انتخاب شده — {w} کلمه",
    flashCatEmptyPool: "در این مجموعه کلمه‌ای نیست؛ سطح یا مجموعه دیگری را انتخاب کن.",
    flashCatOther: "سایر",
    flashCatStart: "شروع فلش‌کارت",
    filterAll: "همه کلمات سطح",
    filterUnlearned: "مرور نشده",
    filterLearned: "مرور شده",
    filterKnown: "بلدم",
    catAll: "همه",
    backupLightTitle: "پشتیبان سبک",
    backupLightDesc: "فقط نام، سطح، تعداد کلمات پاس‌شده هر سطح، مدال‌ها و تنظیمات ذخیره می‌شود.",
    backupQrTitle: "پشتیبان با QR",
    statGrammar: "آزمون‌های گرامر",
    statStories: "داستان‌های خوانده‌شده",
    grammarLevelLabel: "سطح گرامر",
    badgeGFirst: "اولین آزمون گرامر",
    badgeGFirstD: "اولین آزمون گرامر را تمام کن",
    badgeG5: "۵ آزمون گرامر",
    badgeG5D: "۵ آزمون گرامر را تمام کن",
    badgeGPerfect: "نمره کامل گرامر",
    badgeGPerfectD: "در یک آزمون گرامر نمره کامل بگیر",
    badgeSFirst: "اولین داستان",
    badgeSFirstD: "اولین داستان را بخوان و آزمونش را تمام کن",
    badgeS10: "۱۰ داستان",
    badgeS10D: "۱۰ داستان را بخوان و آزمونشان را تمام کن",
    badgeSPerfect: "نمره کامل داستان",
    badgeSPerfectD: "در یک آزمون داستانی نمره کامل بگیر",
    conv: "مکالمه‌ها",
    convTitle: "انتخاب مکالمه",
    lessonGroup: "درسنامه‌ها",
    lessonCurrentEntry: "درسنامه فعلی: {a}",
    lessonEntryHint: "با واژه‌ها و محتوای همین درسنامه",
    convLesson: "نکته",
    convChoose: "کدام پاسخ درست است؟",
    convCorrect: "درست!",
    convWrong: "غلط!",
    convCorrectIs: "پاسخ درست:",
    convDone: "تمام شد! {a} از {b} پاسخ درست بود.",
    convReplay: "تکرار مکالمه",
    convPlayAll: "پخش همه",
    convPlaying: "در حال پخش…",
    convPlayStop: "توقف پخش",
    convShadow: "تمرین سایه‌ای",
    convShadowGood: "خوب گفتم",
    convShadowHard: "سخت بود",
    convShadowListen: "گوش کن و تکرار کن",
    convWrite: "نوشتار",
    convWriteIntro: "۱۵ جمله از مکالمه‌ها، جملات روزمره، اصطلاحات و مثال‌ها؛ معنی فارسی و انگلیسی را ببین و جمله آلمانی را تایپ کن.",
    convWriteHint: "نمایش تلفظ فارسی",
    convWriteType: "جمله آلمانی را تایپ کن:",
    convWriteDone: "تمرین نوشتار تمام شد!",
    convWriteScore: "{a} از {b} جمله را درست نوشتی.",
    writeDiffLabel: "کلمه‌های اشتباه",
    convWriteAgain: "جمله‌های غلط را دوباره تمرین کن",
    convWriteLevel: "سطح را انتخاب کن",
    convWriteAll: "همه",
    convWriteDaily: "روزمرگی",
    convWriteSrcConv: "مکالمه",
    convWriteSrcDaily: "جملات",
    convWriteGuide1: "معنی فارسی و انگلیسی جمله را بخوان.",
    convWriteGuide2: "جمله آلمانی را از روی معنی تایپ کن؛ اول بدون راهنما امتحان کن.",
    convWriteGuide3: "با «بررسی» جوابت را بسنج؛ جمله‌های غلط یک بار دیگر برمی‌گردند.",
    convWriteGuideTitle: "راهنمای تمرین",
    convWriteSrcCatch: "اصطلاح",
    convWriteSrcEx: "مثال",
    convWriteTip: "معنی را بخوان، جمله آلمانی را تایپ کن، بعد «بررسی» را بزن؛ جمله‌های غلط یک بار دیگر برمی‌گردند.",
    convWriteHint2: "نمایش چند کلمه اول",
    convWriteHintHide: "پنهان کردن راهنما",
    convWriteStart: "شروع جمله:",
    convPlacement: "تعیین سطح",
    convPlacementIntro: "۱۵ سؤال؛ سطح تو را پیدا می‌کند.",
    convPlacementResult: "سطح شما: {band}",
    convStartLevel: "سطح پیشنهادی برای شروع: سطح {n}",
    convOf: "{a} از {b}",
    convLines: "خط",
    convBack: "بازگشت به مکالمه‌ها",
    statConv: "مکالمه‌های کامل",
    statPlacement: "سطح تعیین‌شده",
    badgeCFirst: "اولین مکالمه",
    badgeCFirstD: "اولین مکالمه را تمام کن",
    badgeC10: "۱۰ مکالمه",
    badgeC10D: "۱۰ مکالمه را تمام کن",
    badgeCPerfect: "مکالمه بی‌نقص",
    badgeCPerfectD: "یک مکالمه را بدون هیچ غلطی تمام کن",
    convNoPlacement: "هنوز تعیین سطح نداده‌ای",
    storyLevel: "سطح داستان",
    storyLines: "گفت‌وگو",
    grammarBack: "بازگشت به گرامر",
    storyBack: "بازگشت به داستان‌ها",
    noGrammarYet: "هنوز آزمون گرامری نداده‌ای",
    noStoryYet: "هنوز داستانی نخوانده‌ای",
    dailyAll: "همه بخش‌ها",
    dailyColloquial: "جملات محاوره‌ای",
    dailyCasual: "جملات خودمونی",
    dailySwear: "فحش‌ها",
    dailyCatch: "تیکه‌کلام‌ها",
    quizPickDomainFirst: "اول یک بخش را انتخاب کن",
    welcomeTitle: "DeVoc",
    welcomeSub: "واژه‌نامه جامع آلمانی",
    welcomeQ: "می‌خوای چی رو چک کنی؟",
    close: "بستن",
    levelQuizBtn: "آزمون این سطح",
    emptyTitle: "واژه‌ای یافت نشد",
    bootLoading: "در حال بارگذاری واژه‌ها…",
    emptySub: "عبارت جستجو یا فیلتر دسته را تغییر دهید.",
    linkCopied: "لینک کانال کپی شد",
    levelWord: "سطح",
    quizLevel: "آزمون سطح {n}",
    quizReview: "آزمون مرور",
    quizReviewDue: "آزمون مرور سررسید",
    quizCategory: "آزمون دسته‌بندی «{n}»",
    quizCumulative: "آزمون جامع ۱۰ سطح",
    pickerQuizTitle: "انتخاب آزمون",
    pickerQuizLevel: "سطح",
    pickerQuizKind: "نوع آزمون",
    pickerKindMixed: "مختلط (همه نوع‌ها)",
    pickerStart: "شروع آزمون",
    pickerCatTitle: "انتخاب دسته‌بندی",
    pickerCatSearch: "جستجو",
    pickerReviewTitle: "مرور",
    pickerSentTitle: "انتخاب دسته جملات",
    casualSentences: "جملات خودمونی",
    pickerCasualTitle: "انتخاب دسته جملات خودمونی",
    allCasual: "همه جملات خودمونی",
    pickerNoResult: "موردی پیدا نشد",
    quizMulti: "آزمون سطوح {n}",
    pickerLevelsLabel: "سطوح را انتخاب کن (می‌توانی چند سطح را با هم انتخاب کنی):",
    pickerSelectedLevels: "{n} سطح انتخاب شده",
    pickerSelectAll: "همه سطوح",
    poolLevelsLabel: "سطوح را انتخاب کن (می‌توانی چند سطح را با هم انتخاب کنی):",
    sharePreparing: "در حال آماده‌سازی تصویر…",
    shareDone: "به اشتراک گذاشته شد.",
    shareFailed: "اشتراک‌گذاری انجام نشد.",
    shareError: "ساختن تصویر پروفایل ممکن نشد؛ دوباره تلاش کن.",
    shareShotNote: "برای اشتراک این تصویر، از آن اسکرین‌شات بگیرید.",
    shareSaved: "تصویر برای ذخیره فرستاده شد؛ از منوی بازشده «ذخیره در فایل‌ها» را انتخاب کن.",
    shareSave: "ذخیره تصویر",
    telegramCopied: "آیدی کانال کپی شد",
    shareTextOnly: "اشتراک‌گذاری متنی",
    qDe2fa: "معنی فارسی این کلمه آلمانی چیست؟",
    qSense: "این کلمه در این جمله چه معنایی دارد؟",
    qFa2de: "این معنی فارسی، کدام کلمه آلمانی است؟",
    qDe2en: "معنی انگلیسی این کلمه آلمانی چیست؟",
    qEn2de: "کدام کلمه آلمانی این معنی را می‌دهد؟",
    qListen: "به تلفظ گوش کن؛ کدام کلمه را شنیدی؟",
    qType: "نوع این کلمه چیست؟",
    correct: "درست!",
    wrong: "اشتباه!",
    correctAnswer: "پاسخ درست:",
    yourAnswer: "پاسخ تو:",
    next: "بعدی",
    finish: "پایان",
    results: "نتیجه آزمون",
    score: "امتیاز",
    best: "بهترین",
    retry: "تلاش دوباره",
    need4: "برای آزمون مرور به حداقل ۴ کلمه یاد گرفته‌شده نیاز است.",
    plural: "جمع",
    markReview: "مرور",
    markKnown: "بلدم",
    noLearned: "هنوز کلمه‌ای علامت نزده‌اید",
    reviewEmpty: "هنوز کلمه‌ای برای مرور نیست.",
    streakStat: "استریک: {n} روز",
    todayStat: "امروز: {a} از {g} کلمه",
    rankStat: "درجه: {r}",
    wordsCount: "{n} کلمه",
    flashTitle: "فلش‌کارت",
    flashPool: "مجموعه کلمات",
    poolCurrent: "سطح فعلی",
    poolAny: "هر سطح",
    poolReview: "مرور",
    poolAll: "همه",
    flashKnow: "بلد بودم",
    flashDont: "بلد نبودم",
    flashFlip: "برای دیدن معنی کلیک کن",
    flashDone: "دور فلش‌کارت تمام شد",
    flashAgain: "دور جدید",
    flashEmpty: "کلمه‌ای برای تمرین نیست.",
    dictTitle: "دیکته شنیداری",
    dictHintBtn: "راهنما",
    dictCheck: "بررسی",
    dictNext: "کلمه بعد",
    dictPh: "کلمه را بنویس…",
    dictNote: "نیازی به نوشتن علائم نگارشی نیست.",
    dictCorrect: "درست!",
    dictWrong: "اشتباه! کلمه درست:",
    statsTitle: "آمار",
    statLearned: "کلمات یاد گرفته‌شده",
    statBest: "بهترین امتیاز",
    statAttempts: "تعداد آزمون",
    statGoal: "پیشرفت هدف روزانه",
    statTotal: "مجموع",
    streakTitle: "تقویم و استریک",
    profileTitle: "پروفایل",
    rankLabel: "درجه:",
    rankNext: "{c} امتیاز تا درجه «{n}»",
    rankMax: "بالاترین درجه را داری!",
    skillOverall: "امتیاز کلی",
    skillOverallFormula: "میانگین درصد ۴ مهارت",
    skillHowMuch: "من چقدر آلمانی بلدم!",
    skillVocab: "واژگان",
    skillGrammar: "گرامر",
    skillWriting: "نوشتار",
    skillReading: "خواندن",
    skillOf: "{a} از {b}",
    skillCorrectOf: "{a} از {b} درست",
    grammarChaptersDone: "فصل {a} از {b}",
    grammarDosesDone: "سطح تور {a} از {b}",
    grammarChaptersCount: "{n} فصل گرامر",
    profileNamePh: "نام تو",
    saveName: "ذخیره نام",
    editProfile: "ویرایش پروفایل",
    saveProfile: "ذخیره پروفایل",
    choosePhoto: "انتخاب عکس آواتار",
    bannerTitle: "بنر پروفایل",
    bannerNone: "بدون بنر",
    bannerCustom: "بنر دلخواه",
    removePhoto: "حذف عکس",
    statQuizzes: "آزمون کامل",
    statCorrect: "پاسخ صحیح",
    statDict: "دیکته درست",
    statBestDay: "بهترین روز",
    statStreak: "روز متوالی",
    badgesTitle: "مدال‌ها",
    badgesOf: "از",
    settingsTitle: "تنظیمات",
    theme: "تم",
    themeLight: "روشن",
    accent: "رنگ اصلی",
    themeAmoled: "AMOLED",
    sound: "صدا",
    soundOn: "روشن",
    soundOff: "خاموش",
    language: "زبان",
    faFont: "اندازه فونت فارسی",
    deFont: "اندازه فونت آلمانی",
    showIpa: "نمایش تلفظ انگلیسی (IPA)",
    showFp: "نمایش تلفظ فارسی",
    showEn: "نمایش معنی انگلیسی",
    quizCount: "تعداد سوال آزمون",
    dailyGoal: "هدف روزانه (کلمه)",
    practiceCount: "تعداد تمرین در هر دور",
    showWelcome: "نمایش منوی شروع هنگام باز شدن برنامه",
    backup: "پشتیبان‌گیری",
    backupCopy: "کپی پشتیبان",
    backupCopied: "پشتیبان کپی شد",
    backupRestoreText: "بازیابی از متن",
    backupRestored: "پشتیبان بازیابی شد",
    backupInvalid: "فایل پشتیبان معتبر نیست",
    backupTextPh: "متن پشتیبان را اینجا بچسبانید",
    small: "کوچک",
    medium: "متوسط",
    large: "بزرگ",
    backupHint: "کلمات یاد گرفته‌شده، برنامه مرور، آزمون‌ها، استریک و تنظیمات را با «کپی پشتیبان» کپی کن؛ در نسخه جدید با «بازیابی از متن» برگردان.",
    backupTextPh2: "پشتیبان اینجا نمایش داده می‌شود؛ روی آن بزن و همه را انتخاب و کپی کن.",
    backupRestoreHint: "برای بازیابی، متن پشتیبان را در کادر زیر بچسبان و «بازیابی از متن» را بزن:",
    reset: "بازنشانی",
    backupMobileHint: "متن پشتیبان را کپی کن و جایی امن نگه دار؛ در نسخه جدید آن را در «بازیابی از متن» بچسبان.",
    confirmResetLearned: "همه کلمات یاد گرفته‌شده پاک شوند؟",
    confirmResetScores: "همه بهترین امتیازهای آزمون پاک شوند؟",
    backupManual: "متن پشتیبان در کادر بالا آماده است؛ آن را انتخاب و کپی کن.",
    qrBackup: "QR code پشتیبان",
    qrBackupHint: "پروفایل و پیشرفتت را با یک QR code به گوشی دیگر منتقل کن؛ عکس پروفایل منتقل نمی‌شود.",
    qrGenerate: "تولید QR code پشتیبان",
    qrShotHint: "از این QR اسکرین‌شات بگیر و نگه دار؛ در گوشی جدید با «خواندن QR از تصویر» آن را برگردان.",
    qrImport: "خواندن QR از تصویر",
    qrTooBig: "پیشرفتت برای یک QR code خیلی زیاد شده؛ از «کپی پشتیبان» استفاده کن.",
    qrGenerated: "QR code ساخته شد",
    qrNoCode: "در این تصویر QR code پیدا نشد.",
    qrInvalid: "این QR code پشتیبان معتبر نیست.",
    qrRestored: "پشتیبان از QR بازیابی شد",
    resetLearned: "پاک کردن کلمات یاد گرفته‌شده",
    resetScores: "پاک کردن امتیازها",
    resetAll: "پاک کردن کامل پروفایل و همه پیشرفت",
    resetAllHint: "نام و عکس و بنر پروفایل، امتیاز و رتبه، استریک، کلمات یاد گرفته‌شده، مرور و اشتباه‌ها، آزمون‌ها و همه پیشرفت پاک می‌شود و برنامه مثل روز اول می‌شود. زبان، تم، رنگ و اندازه فونت می‌ماند. این کار برگشت‌پذیر نیست؛ اگر پشتیبان می‌خواهی اول از بالا پشتیبان بگیر.",
    resetAllConfirm: "بله، همه را پاک کن",
    resetCancel: "انصراف",
    resetDone: "پاک شد",
    langTitle: "زبان خود را انتخاب کنید",
    langSub: "زبان برنامه را انتخاب کنید؛ بعدا از تنظیمات می‌توانید آن را عوض کنید.",
    welcomeBack: "بازگشت",
    catQuiz: "آزمون دسته‌بندی",
    replayAudio: "پخش دوباره تلفظ",
    promptEnMean: "معنی انگلیسی آن:",
    fpLabel: "تلفظ فارسی",
    article: "حرف تعریف",
    wordType: "نوع کلمه",
    quizSub: "سؤال {n} از {total} — امتیاز تا اینجا: {score}",
    quizSubBest: "بهترین امتیاز شما در این آزمون: {best} از {total}",
    backToWords: "بازگشت به واژه‌ها",
    nextQuestion: "سؤال بعد",
    seeResult: "دیدن نتیجه",
    fbCorrect: "آفرین! پاسخ شما درست است.",
    fbWrong: "پاسخ شما غلط است.",
    hearCorrect: "شنیدن دوباره تلفظ صحیح",
    verdict100: "عالی! همه پاسخ‌ها درست بود.",
    verdict80: "خیلی خوب! فقط چند مورد را مرور کن.",
    verdict50: "خوب پیش می‌روی؛ موارد زیر را دوباره بخوان.",
    verdict0: "اشکالی ندارد؛ با مرور موارد زیر و تکرار آزمون، بهتر می‌شوی.",
    scoreOf: "{s} از {t}",
    pctCorrect: "{p} درست",
    bestScoreLine: "بهترین امتیاز شما در این آزمون: {b} از {t}",
    wrongListTitle: "مواردی که غلط جواب دادی ({n} مورد):",
    noWrong: "هیچ مورد غلطی نداشتی؛ آفرین!",
    retryQuiz: "تکرار آزمون با سؤال‌های جدید",
    resultsTitle: "نتیجه {t}",
    play: "پخش",
    slowPlay: "آهسته ۰٫۵×",
    playPron: "پخش تلفظ",
    slowPron: "پخش آهسته تلفظ",
    audioFailNote: "پخش صدا در این مرورگر ممکن نشد. فایل‌های صوتی همراه برنامه هستند؛ اگر باز هم صدا پخش نشد، برنامه را یک بار ببندید و دوباره باز کنید.",
    quizLevelCount: "آزمون سطح {n} ({m} واژه)",
    learnedCount: "{n} واژه یاد گرفته‌شده",
    noDueToday: "امروز کلمه سررسیدی نداری",
    dueToday: "{n} کلمه برای مرور امروز سررسید شده است",
    reviewSub: "کلمات یاد گرفته‌شده شما",
    allLevels: "همه سطح‌ها",
    reviewEmptyTitle: "هنوز کلمه‌ای برای مرور علامت نزده‌اید",
    reviewEmptySub: "روی دکمه «مرور» کنار هر کلمه بزنید تا اینجا اضافه شود و بعد با آزمون مرور آن‌ها را تمرین کنید.",
    noSentences: "هنوز جمله‌ای در این بخش نیست",
    checkSentences: "فایل data/words/sentences.js را بررسی کنید.",
    levelNotReady: "این سطح هنوز آماده نشده",
    levelNotReadySub: "می‌توانید با ویرایش فایل data/levels/level-{n}.js، واژگان را اضافه کنید.",
    wordsShown: "{n} واژه نمایش داده می‌شود",
    wordsShownOf: "{a} از {b} واژه",
    showMore: "نمایش بیشتر",
    need4Title: "برای آزمون مرور حداقل ۴ کلمه لازم است",
    need4Sub: "تا اینجا {n} کلمه علامت زده‌اید؛ چند کلمه دیگر را با دکمه «مرور» علامت بزنید.",
    need4DueTitle: "برای آزمون سررسید حداقل ۴ کلمه لازم است",
    need4DueSub: "امروز {n} کلمه سررسید شده است؛ با «آزمون مرور» همه کلمات یاد گرفته‌شده را تمرین کنید.",
    markForReview: "علامت زدن {w} برای مرور",
    markForKnown: "علامت زدن {w} به‌عنوان بلدم",
    allSentences: "همه جملات",
    sentencesCount: "{n} جمله",
    poolLabel: "از کدام سطح؟",
    start: "شروع",
    flashProgress: "{a} از {b} — بلد بودی: {c}",
    flashTap: "برای دیدن معنی بزن",
    flashDoneTitle: "تمام شد!",
    flashDoneLine: "{a} از {b} کارت را بلد بودی.",
    dictProgress: "سؤال {a} از {b} — درست: {c}",
    dictPrompt: "به تلفظ گوش کن و کلمه را بنویس",
    dictNote2: "علائم نگارشی (نقطه، علامت سؤال و …) لازم نیست؛ فقط حروف کلمه را بنویس. حرف تعریف (der / die / das) را می‌توانی بنویسی یا ننویسی؛ هر دو درست است.",
    dictCorrectFull: "آفرین! درست نوشتی.",
    dictWrongFull: "اشتباه! کلمه درست: {w}",
    dictDoneTitle: "تمرین دیکته تمام شد!",
    dictDoneLine: "{a} از {b} کلمه را درست نوشتی.",
    meaningLabel: "معنی",
    statWordsOf: "{a} از {b} واژه",
    statStreakDays: "روز متوالی فعالیت",
    todayGoal: "هدف امروز",
    todayGoalOf: "{a} از {g}",
    statBestLine: "بهترین نمره آزمون: {b} از {t} — {a} بار آزمون داده‌ای",
    noQuizYet: "هنوز آزمون نداده‌ای",
    statReviewLine: "{b} بهترین نمره — {a} بار",
    noReviewQuizYet: "هنوز آزمون مرور نداده‌ای",
    calStreak: "استریک: {n} روز متوالی",
    calActiveMonth: "روزهای فعال این ماه: {n} روز",
    calPrev: "ماه قبل ›",
    calNext: "‹ ماه بعد",
    calActiveDay: "روز فعال",
    defaultName: "زبان‌آموز",
    avatarAlt: "آواتار",
    colorN: "رنگ {n}",
    shareTitle: "اشتراک‌گذاری پروفایل",
    shareGenerating: "در حال ساخت تصویر…",
    shareNow: "اشتراک‌گذاری",
    shareDownload: "دانلود تصویر",
    shareNote: "اگر اشتراک‌گذاری تصویر انجام نشد، از «اشتراک‌گذاری متنی» استفاده کن یا روی تصویر نگه دار و آن را ذخیره کن.",
    back: "بازگشت",
    shareText: "پیشرفت من در یادگیری آلمانی",
    shareNoBadges: "هنوز مدالی نگرفته‌ای؛ تمرین کن تا مدال بگیری!",
    shareStatWords: "کلمات",
    shareStatStreak: "استریک",
    shareStatQuizzes: "آزمون‌ها",
    shareStatCorrect: "پاسخ صحیح",
    aboutHtml: `<img class="about-logo" src="assets/devoc-logo.jpg" alt="DeVoc"><h2 class="welcome-title">درباره ما</h2><p class="about-text">این برنامه رایگان برای کاربران ایرانی ساخته شده تا لغات زبان آلمانی را به‌صورت ویژه و مرحله‌به‌مرحله یاد بگیرند؛ از سطح مبتدی تا پیشرفته، همراه با تلفظ فارسی، نوع کلمه، پخش صدای آفلاین و آزمون هر سطح.</p><p class="about-text">برای ارتباط با من، به ایمیل <a class="about-link" href="mailto:d_b_amir98@yahoo.com" dir="ltr">d_b_amir98@yahoo.com</a> پیام بدهید یا به کانال تلگرام مراجعه کنید: <button class="about-link" type="button" id="telegramCopyBtn" dir="ltr">@DeVocab</button></p><div class="about-toast" id="aboutToast" hidden>لینک کانال کپی شد</div>`,
    helpHtml: `<h2>راهنما</h2><p><strong>خانه و برنامه امروز:</strong> خانه مسیر کامل دایره‌ای ۱۱۷ درسنامه از A1.1 تا C1.2 است و برنامه امروز فقط سطح فعلی تو را قطاری نشان می‌دهد؛ روی هر دایره بزن تا جایزه XP و شروع یا بعداً را ببینی. نمره آلمانی از ۱۰۰ در خانه و پروفایل است. نوار پایین: خانه، برنامه امروز، لغات، گرامر، حالت‌ها، تنظیمات.</p><p><strong>لغات:</strong> در هر سطح، کارت هر کلمه معنی فارسی و انگلیسی، تلفظ IPA و تلفظ فارسی، نوع کلمه و صدای آفلاین را نشان می‌دهد. با دکمه پخش، صدا را بشنو؛ با «آهسته» نسخه آرام‌تر را بشنو؛ با «مرور» کلمه را برای مرور علامت بزن.</p><p><strong>آزمون‌ها:</strong> هر سطح یک آزمون چندگزینه‌ای دارد؛ پاسخ درست و غلط مشخص می‌شود و در صورت اشتباه، پاسخ درست با توضیح نمایش داده می‌شود. «آزمون جامع» همه ۱۰ سطح را می‌پوشاند.</p><p><strong>مرور:</strong> کلمات علامت‌زده‌شده اینجا جمع می‌شوند؛ با تکرار هوشمند، کلمات سررسیدشده امروز را مرور کن.</p><p><strong>دسته‌بندی‌ها:</strong> کلمات را بر اساس موضوع ببین و آزمون هر دسته را بده.</p><p><strong>حالت‌ها:</strong> در نوار پایین سه زیربخش جدا دارد: «آموزش کامل» جدول حرف تعریف، چهار حالت و قاعده‌ها را یاد می‌دهد؛ «اسم‌های دسته‌بندی‌شده» همهٔ اسم‌ها را بر اساس نوع صرفشان با توضیح و صدا نشان می‌دهد؛ و «آزمون حالت‌ها» آزمون اختصاصی حالت‌هاست.</p><p><strong>فلش‌کارت:</strong> کارت را برگردان و بگو بلد بودی یا نه.</p><p><strong>دیکته شنیداری:</strong> به صدا گوش کن و کلمه را بنویس؛ «راهنما» هر بار یک حرف بیشتر نشان می‌دهد. نیازی به علائم نگارشی نیست.</p><p><strong>جملات محاوره‌ای:</strong> جمله‌های روزمره با صدا، در ۱۰ دسته.</p><p><strong>آمار و تقویم:</strong> پیشرفت هر سطح، استریک روزهای متوالی و تقویم فعالیت.</p><p><strong>پروفایل:</strong> نام و آواتار خودت، درجه پیشرفت بر اساس کلمات یاد گرفته‌شده و مدال‌هایی که با تمرین به دست می‌آوری.</p><p><strong>تنظیمات:</strong> تم، زبان، صدا، اندازه فونت، تعداد سوال آزمون، هدف روزانه و پشتیبان‌گیری.</p>`,
    today: "امروز",
    todayPlan: "برنامه امروز",
    continueLearning: "ادامه یادگیری",
    startLearning: "شروع یادگیری",
    plant: "کاشت واژه",
    plantDone: "کاشته شد!",
    plantStepSee: "ببین و گوش کن",
    plantStepMcq: "معنی را انتخاب کن",
    plantStepRev: "واژه آلمانی را انتخاب کن",
    plantStepType: "واژه را تایپ کن",
    xp: "امتیاز",
    xpLevel: "سطح {a}",
    xpToNext: "{a} امتیاز تا سطح بعد",
    gems: "جم",
    freeze: "فریز استریک",
    freezeBuy: "خرید فریز (۱۰ جم)",
    freezeUsed: "یک فریز مصرف شد و رشته‌ات نجات پیدا کرد!",
    freezeMax: "حداکثر ۲ فریز می‌توانی داشته باشی",
    freezeNotEnough: "جم کافی نداری",
    freezeFree: "فریز رایگان این هفته: {a} از {b}",
    freezeFreeDate: "داده‌شده در {a}",
    freezeFreeNone: "فریز رایگان این هفته تمام شد — فریز بعدی ۱۰ جم است",
    freezeFreeHeld: "این هفته فریز رایگان نگرفتی چون از قبل ۲ فریز داشتی",
    freezeRepair: "ترمیم رشته با فریز",
    freezeRepairHint: "روزهای جا مانده‌ی ۷ روز گذشته را با فریز پر کن — هر روز ۱ فریز",
    freezeRepairPartial: "از {a} روز جا مانده، با فریزهایت فقط {b} روز اخیر پر می‌شود",
    freezeRepairDone: "رشته‌ات با {a} فریز ترمیم شد — استریک اکنون {b} روز است",
    freezeRepairNoFreeze: "برای ترمیم رشته فریز نداری — اول فریز بخر",
    freezeRepairTooOld: "آخرین فعالیتت بیش از ۷ روز پیش بوده؛ رشته دیگر قابل ترمیم نیست",
    quests: "مأموریت‌های امروز",
    questDone: "انجام شد",
    questReward: "{a} امتیاز و {b} جم",
    difficult: "واژه‌های دشوار",
    difficultSub: "واژه‌هایی که برایت سخت‌اند؛ بیشتر تمرینشان کن",
    difficultEmpty: "واژه دشواری نداری — عالی است!",
    difficultSource: "واژه‌هایی که خودت برای مرور علامت زدی + واژه‌هایی که موتور هوشمند دشوار تشخیص داده",
    speedReview: "مرور سرعتی",
    speedBest: "بهترین رکورد: {a}",
    speedScore: "امتیاز: {a}",
    speedIntro: "۶۰ ثانیه، ۲۰ واژه؛ هر جواب درست ۱ امتیاز، جواب زیر ۳ ثانیه ۱ امتیاز اضافه می‌گیرد.",
    speedNeed4: "برای مرور سرعتی حداقل ۴ کلمه بلد باش؛ اول چند کلمه را با «بلدم» علامت بزن.",
    speedDone: "مرور سرعتی تمام شد!",
    speedLives: "جان: {a}",
    speedTimeUp: "وقت تمام شد!",
    speedNoLives: "جان‌هایت تمام شد!",
    mastery: "تسلط",
    nextLesson: "درس بعدی",
    tomorrowLoad: "فردا {n} کارت مرور داری (حدود {m} دقیقه)",
    retention: "ماندگاری کلی: {a}",
    daysToFinish: "{a} روز تا پایان این سطح",
    again: "یادم نیست",
    hard: "سخت بود",
    good: "خوب",
    easy: "آسان بود",
    streakRisk: "هنوز امروز تمرین نکرده‌ای — رشته‌ات در خطر است!",
    weekXp: "امتیاز این هفته: {a}",
    weekXpVs: "هفته قبل: {a}",
    weekBest: "رکورد هفته: {a}",
    startPlan: "شروع برنامه",
    planReview: "مرور {a} کارت",
    planNew: "یاد بگیر {a} کلمه جدید",
    planQuiz: "۱ آزمون",
    planConv: "۱ مکالمه",
    planMinutes: "حدود {a} دقیقه",
    planDone: "برنامه امروز کامل شد!",
    todaySkills: "مهارت‌های امروز",
    todayLevelLine: "سطح امروز: {a}",
    todayTaughtToday: "امروز: {a} مورد",
    todayExam: "آزمون",
    todayExamSub: "فقط از درس‌های امروز",
    todayExamQs: "{a} سؤال",
    todayExamEmpty: "اول یکی از مهارت‌های امروز را تمرین کن؛ آزمون فقط از همان درس‌ها ساخته می‌شود",
    reviewGrade: "چقدر یادت بود؟",
    searchAllPh: "جستجو",
    xpRank: "سطح امتیاز",
    plantProgress: "کلمه {a} از {b}",
    inSentence: "در جمله",
    sensesTitle: "معانی دیگر",
    inflectToggle: "صرف و تصریف",
    inflectHide: "پنهان کردن صرف",
    wordNoteTitle: "توضیح",
    wordNoteHide: "پنهان کردن توضیح",
    wordFamilyTitle: "کلمات هم‌خانواده",
    exam: "آزمون رسمی",
    examReading: "بانک خواندن",
    examWriting: "کارگاه نوشتار",
    examListening: "بانک شنیدن",
    examSpeaking: "تمرین گفتار",
    examSprach: "تمرین Sprachbausteine",
    examCompletion: "وضعیت سطح",
  },
  en: {
    appTitle: "DeVoc",
    appSub: "From beginner to advanced",
    levels: "Levels",
    wordsSection: "Words",
    quizzes: "Quiz",
    review: "Review",
    categories: "Categories",
    practice: "Practice",
    prodPracticeTitle: "Production practice",
    sentences: "Everyday Sentences",
    dailyLife: "Daily life in Germany",
    settings: "Settings",
    searchPh: "Search",
    totalWords: "words in total",
    audioNote: "This app is made free for Iranian users all around the world!",
    reviewViewBtn: "View learned words",
    reviewQuizBtn: "Review quiz",
    dueBtn: "Today's due review",
    goWords: "Words",
    goFlash: "Flashcards",
    goDict: "Listening Dictation",
    goStats: "Statistics",
    goProfile: "Profile",
    goHelp: "Help",
    goAbout: "About Us",
    grammar: "Grammar",
    cases: "Cases",
    casesToggle: "Noun cases",
    casesHide: "Hide cases",
    caseSingular: "Singular",
    caseSingularM: "Singular (masculine)",
    caseSingularF: "Singular (feminine)",
    casePlural: "Plural",
    caseNom: "subject",
    caseAkk: "direct object",
    caseDat: "indirect object",
    caseGen: "possession",
    casesArticleTable: "Definite article table",
    casesGenderRules: "Why der, die or das? Gender rules",
    casesExamples: "Examples: why this case?",
    casesBrowse: "All nouns by gender and case",
    casesSearchPh: "Search",
    casesGenderFilter: "Gender",
    casesFocusFilter: "Focus on a case",
    casesCount: "{a} of {b} nouns",
    casesPrev: "Previous",
    casesNext: "Next",
    casesPage: "Page {a} of {b}",
    casesNoData: "Declension for this noun is not ready yet.",
    casesAudioPending: "Audio for this phrase is not ready yet",
    casesGenderWhy: "Why this gender?",
    casesDeclWhy: "Why these forms?",
    casesPatternFilter: "Declension type (pattern)",
    casesPatternHint: "Separate nouns by declension type: each group has its own rule and its noun count is shown beside it.",
    casesPatternExamples: "Examples of this group with audio",
    casesQuizTitle: "Cases quiz",
    casesQuizIntro: "Each quiz has 10 questions: choose the correct form, fill the gap governed by a preposition or verb, and identify the case. Review each declension group separately or take the mixed quiz.",
    casesQuizMixed: "Mixed (all)",
    casesQuizProgress: "Best scores: {a} of {b} ({p})",
    casesQuizStart: "Start quiz ({n} questions)",
    casesQuizAgain: "Quiz again",
    casesQuizResult: "Result: {a} of {b} ({p})",
    casesQuizStep: "Question {a} of {b} — score {s}",
    casesQuizForm: "What is the {kase} of “{noun}” in the {num}?",
    casesQuizGapSub: "Noun: {noun} — {num}",
    casesQuizIdentify: "Which case of “{noun}” in the {num} is “{phrase}”?",
    casesPartTeach: "Complete teaching",
    casesPartTeachSub: "Article table, four cases, rules and examples",
    casesPartWords: "Categorized nouns",
    casesPartWordsSub: "{n} nouns in {g} declension groups",
    casesPartQuizSub: "Best scores: {a} of {b}",
    casesAllNouns: "All nouns",
    casesPatternRules: "Declension-type rules (pattern groups)",
    stories: "Stories",
    goContact: "Contact Us",
    playAll: "Play the whole story",
    contactIntro: "Reach out with suggestions, bug reports or collaboration:",
    contactEmail: "Email",
    contactTelegram: "Telegram",
    tourSkip: "Skip tour",
    tourNext: "Next",
    tourFinish: "Start learning",
    tourTitle: "DeVoc guided tour",
    pickerDomain: "Quiz section",
    domVocab: "Vocabulary",
    domGrammar: "Grammar",
    domDaily: "Daily life",
    domStory: "Story",
    pickerKindsLabel: "Choose question types (you can pick several):",
    pickerGrammarLevels: "Choose grammar levels (you can pick several):",
    pickerDailySub: "Which daily-life part?",
    quizGrammar: "Grammar quiz",
    quizDaily: "Daily-life quiz",
    quizStory: "Story quiz",
    quizMixed: "Mixed quiz",
    storyPickTitle: "Choose a story",
    storyListenFirst: "First listen to and read the story carefully, then tap “I'm ready”:",
    storyReady: "I'm ready, show the questions",
    storyReadyTitle: "Ready for the questions?",
    storyColorsTitle: "Word colour guide:",
    posNoun: "Noun",
    posVerb: "Verb",
    posAdj: "Adjective",
    posAdv: "Adverb",
    posPrep: "Preposition",
    posPron: "Pronoun",
    posArt: "Article",
    grammarChapters: "Chapters of this level",
    grammarQuizBtn: "Quiz this chapter",
    grammarReviewBtn: "Review this level",
    grammarExamples: "Examples",
    swearSection: "Swear words",
    catchSection: "Catchphrases",
    colloquialSection: "Colloquial sentences",
    casualSection: "Casual sentences",
    levelCatsTitle: "Categories of this level",
    levelCatsBtn: "Categories of this level",
    levelCatsHint: "You can select several categories together; with none selected, all words of the level are shown.",
    levelCatsShow: "Show {n} words",
    levelFlashBtn: "Flashcards for this level",
    flashCatsLabel: "Categories",
    flashCatsHint: "Pick one or more categories; flashcards are built only from words in those categories.",
    flashCatSelectAll: "Select all",
    flashCatClear: "Clear selection",
    flashCatNone: "Select at least one category to start.",
    flashCatSummary: "{a} of {b} categories selected — {w} words",
    flashCatEmptyPool: "There are no words in this set; choose another level or set.",
    flashCatOther: "Other",
    flashCatStart: "Start flashcards",
    filterAll: "All words of the level",
    filterUnlearned: "Not reviewed",
    filterLearned: "Reviewed",
    filterKnown: "Known",
    catAll: "All",
    backupLightTitle: "Light backup",
    backupLightDesc: "Only your name, level, passed words per level, medals and settings are saved.",
    backupQrTitle: "Backup with QR",
    statGrammar: "Grammar quizzes",
    statStories: "Stories read",
    grammarLevelLabel: "Grammar level",
    badgeGFirst: "First grammar quiz",
    badgeGFirstD: "Finish your first grammar quiz",
    badgeG5: "5 grammar quizzes",
    badgeG5D: "Finish 5 grammar quizzes",
    badgeGPerfect: "Perfect grammar score",
    badgeGPerfectD: "Get a perfect score in a grammar quiz",
    badgeSFirst: "First story",
    badgeSFirstD: "Read your first story and finish its quiz",
    badgeS10: "10 stories",
    badgeS10D: "Read 10 stories and finish their quizzes",
    badgeSPerfect: "Perfect story score",
    badgeSPerfectD: "Get a perfect score in a story quiz",
    conv: "Conversations",
    convTitle: "Choose a conversation",
    lessonGroup: "Lessons",
    lessonCurrentEntry: "Current lesson: {a}",
    lessonEntryHint: "With the words and content of this lesson",
    convLesson: "Lesson",
    convChoose: "Which answer is correct?",
    convCorrect: "Correct!",
    convWrong: "Wrong!",
    convCorrectIs: "Correct answer:",
    convDone: "Done! {a} of {b} answers were correct.",
    convReplay: "Replay conversation",
    convPlayAll: "Play all",
    convPlaying: "Playing…",
    convPlayStop: "Stop playback",
    convShadow: "Shadowing",
    convShadowGood: "I said it well",
    convShadowHard: "It was hard",
    convShadowListen: "Listen and repeat",
    convWrite: "Writing",
    convWriteIntro: "15 sentences from conversations, daily sentences, phrases and examples; read the Persian and English meanings and type the German sentence.",
    convWriteHint: "Show Persian pronunciation",
    convWriteType: "Type the German sentence:",
    convWriteDone: "Writing practice finished!",
    convWriteScore: "You wrote {a} of {b} sentences correctly.",
    writeDiffLabel: "Wrong words",
    convWriteAgain: "Practice the wrong sentences again",
    convWriteLevel: "Choose a level",
    convWriteAll: "All",
    convWriteDaily: "Daily life",
    convWriteSrcConv: "Conversation",
    convWriteSrcDaily: "Sentences",
    convWriteGuide1: "Read the Persian and English meaning of the sentence.",
    convWriteGuide2: "Type the German sentence from the meaning; try first without a hint.",
    convWriteGuide3: "Check your answer with the check button; wrong sentences come back once more.",
    convWriteGuideTitle: "How it works",
    convWriteSrcCatch: "Phrase",
    convWriteSrcEx: "Example",
    convWriteTip: "Read the meaning, type the German sentence, then tap Check; wrong sentences come back once more.",
    convWriteHint2: "Show the first words",
    convWriteHintHide: "Hide hints",
    convWriteStart: "Sentence start:",
    convPlacement: "Placement test",
    convPlacementIntro: "15 questions to find your level.",
    convPlacementResult: "Your level: {band}",
    convStartLevel: "Suggested starting level: Level {n}",
    convOf: "{a} of {b}",
    convLines: "lines",
    convBack: "Back to conversations",
    statConv: "Conversations done",
    statPlacement: "Placement level",
    badgeCFirst: "First conversation",
    badgeCFirstD: "Finish your first conversation",
    badgeC10: "10 conversations",
    badgeC10D: "Finish 10 conversations",
    badgeCPerfect: "Flawless conversation",
    badgeCPerfectD: "Finish a conversation with no wrong answers",
    convNoPlacement: "You have not taken the placement test yet",
    storyLevel: "Story level",
    storyLines: "Dialogue",
    grammarBack: "Back to grammar",
    storyBack: "Back to stories",
    noGrammarYet: "You have not taken a grammar quiz yet",
    noStoryYet: "You have not read a story yet",
    dailyAll: "All parts",
    dailyColloquial: "Colloquial sentences",
    dailyCasual: "Casual sentences",
    dailySwear: "Swear words",
    dailyCatch: "Catchphrases",
    quizPickDomainFirst: "Pick a section first",
    welcomeTitle: "DeVoc",
    welcomeSub: "Complete German Vocabulary",
    welcomeQ: "What would you like to check?",
    close: "Close",
    levelQuizBtn: "Quiz this level",
    emptyTitle: "No words found",
    bootLoading: "Loading words…",
    emptySub: "Change the search text or category filter.",
    linkCopied: "Channel link copied",
    levelWord: "Level",
    quizLevel: "Level {n} Quiz",
    quizReview: "Review Quiz",
    quizReviewDue: "Due Review Quiz",
    quizCategory: "“{n}” Category Quiz",
    quizCumulative: "10-Level Cumulative Quiz",
    pickerQuizTitle: "Choose a Quiz",
    pickerQuizLevel: "Level",
    pickerQuizKind: "Quiz type",
    pickerKindMixed: "Mixed (all types)",
    pickerStart: "Start Quiz",
    pickerCatTitle: "Choose a Category",
    pickerCatSearch: "Search",
    pickerReviewTitle: "Review",
    pickerSentTitle: "Choose a Sentence Category",
    casualSentences: "Casual sentences",
    pickerCasualTitle: "Choose a Casual Sentence Category",
    allCasual: "All casual sentences",
    pickerNoResult: "No results",
    quizMulti: "Levels {n} Quiz",
    pickerLevelsLabel: "Choose levels (you can select several levels together):",
    pickerSelectedLevels: "{n} levels selected",
    pickerSelectAll: "All levels",
    poolLevelsLabel: "Choose levels (you can select several levels together):",
    sharePreparing: "Preparing the image…",
    shareDone: "Shared.",
    shareFailed: "Sharing did not work.",
    shareError: "The profile image could not be created; please try again.",
    shareShotNote: "To share this image, take a screenshot of it.",
    shareSaved: "The image was sent to the share sheet — choose “Save to Files” there.",
    shareSave: "Save image",
    telegramCopied: "Channel ID copied",
    shareTextOnly: "Share as text",
    qDe2fa: "What is the Persian meaning of this German word?",
    qSense: "What does the word mean in this sentence?",
    qFa2de: "Which German word has this Persian meaning?",
    qDe2en: "What is the English meaning of this German word?",
    qEn2de: "Which German word has this meaning?",
    qListen: "Listen; which word did you hear?",
    qType: "What type is this word?",
    correct: "Correct!",
    wrong: "Wrong!",
    correctAnswer: "Correct answer:",
    yourAnswer: "Your answer:",
    next: "Next",
    finish: "Finish",
    results: "Quiz result",
    score: "Score",
    best: "Best",
    retry: "Retry",
    need4: "Review quiz needs at least 4 learned words.",
    plural: "Plural",
    markReview: "Review",
    markKnown: "Known",
    noLearned: "You haven't marked any word yet",
    reviewEmpty: "No words to review yet.",
    streakStat: "Streak: {n} days",
    todayStat: "Today: {a} of {g} words",
    rankStat: "Rank: {r}",
    wordsCount: "{n} words",
    flashTitle: "Flashcards",
    flashPool: "Word set",
    poolCurrent: "Current level",
    poolAny: "Any level",
    poolReview: "Review",
    poolAll: "All",
    flashKnow: "I knew it",
    flashDont: "I didn't know",
    flashFlip: "Tap to see the meaning",
    flashDone: "Flashcard round finished",
    flashAgain: "New round",
    flashEmpty: "No words to practice.",
    dictTitle: "Listening Dictation",
    dictHintBtn: "Hint",
    dictCheck: "Check",
    dictNext: "Next word",
    dictPh: "Type the word…",
    dictNote: "No need to type punctuation.",
    dictCorrect: "Correct!",
    dictWrong: "Wrong! The correct word:",
    statsTitle: "Statistics",
    statLearned: "Words learned",
    statBest: "Best score",
    statAttempts: "Quiz attempts",
    statGoal: "Daily goal progress",
    statTotal: "Total",
    streakTitle: "Calendar & Streak",
    profileTitle: "Profile",
    rankLabel: "Rank:",
    rankNext: "{c} XP to reach “{n}”",
    rankMax: "You have the highest rank!",
    skillOverall: "Overall score",
    skillOverallFormula: "Mean of the 4 skill percentages",
    skillHowMuch: "How much German do I know!",
    skillVocab: "Vocabulary",
    skillGrammar: "Grammar",
    skillWriting: "Writing",
    skillReading: "Reading",
    skillOf: "{a} of {b}",
    skillCorrectOf: "{a} of {b} correct",
    grammarChaptersDone: "Chapter {a} of {b}",
    grammarDosesDone: "Tour level {a} of {b}",
    grammarChaptersCount: "{n} grammar chapters",
    profileNamePh: "Your name",
    saveName: "Save name",
    editProfile: "Edit profile",
    saveProfile: "Save profile",
    choosePhoto: "Choose avatar photo",
    bannerTitle: "Profile banner",
    bannerNone: "No banner",
    bannerCustom: "Custom banner",
    removePhoto: "Remove photo",
    statQuizzes: "Quizzes done",
    statCorrect: "Correct answers",
    statDict: "Correct dictations",
    statBestDay: "Best day",
    statStreak: "Day streak",
    badgesTitle: "Badges",
    badgesOf: "of",
    settingsTitle: "Settings",
    theme: "Theme",
    themeLight: "Light",
    accent: "Accent",
    themeAmoled: "AMOLED",
    sound: "Sound",
    soundOn: "On",
    soundOff: "Off",
    language: "Language",
    faFont: "Persian font size",
    deFont: "German font size",
    showIpa: "Show English pronunciation (IPA)",
    showFp: "Show Persian pronunciation",
    showEn: "Show English meaning",
    quizCount: "Questions per quiz",
    dailyGoal: "Daily goal (words)",
    practiceCount: "Practice items per round",
    showWelcome: "Show start menu on launch",
    backup: "Backup",
    backupCopy: "Copy backup",
    backupCopied: "Backup copied",
    backupRestoreText: "Restore from text",
    backupRestored: "Backup restored",
    backupInvalid: "Invalid backup file",
    backupTextPh: "Paste backup text here",
    small: "Small",
    medium: "Medium",
    large: "Large",
    backupHint: "Copy your learned words, review plan, quizzes, streak and settings with “Copy backup”; restore them in the new version with “Restore from text”.",
    backupTextPh2: "The backup is shown here; tap it, select all and copy.",
    backupRestoreHint: "To restore, paste the backup text in the box below and tap “Restore from text”:",
    reset: "Reset",
    backupMobileHint: "Copy the backup text and keep it somewhere safe; in the new version paste it into “Restore from text”.",
    confirmResetLearned: "Clear all learned words?",
    confirmResetScores: "Clear all quiz best scores?",
    backupManual: "The backup text is ready in the box above; select and copy it.",
    qrBackup: "Backup QR code",
    qrBackupHint: "Move your profile and progress to another phone with a QR code; the profile photo is not transferred.",
    qrGenerate: "Generate backup QR code",
    qrShotHint: "Take a screenshot of this QR code and keep it; on the new phone, restore it with “Read QR from image”.",
    qrImport: "Read QR from image",
    qrTooBig: "Your progress is too large for one QR code; use “Copy backup” instead.",
    qrGenerated: "QR code generated",
    qrNoCode: "No QR code was found in this image.",
    qrInvalid: "This QR code is not a valid backup.",
    qrRestored: "Backup restored from QR",
    resetLearned: "Clear learned words",
    resetScores: "Clear scores",
    resetAll: "Erase profile and all progress",
    resetAllHint: "Your profile name, photo and banner, XP and rank, streak, learned words, review and mistakes, exams and all progress will be erased and the app will start fresh. Language, theme, accent colour and font sizes are kept. This cannot be undone; take a backup above first if you want one.",
    resetAllConfirm: "Yes, erase everything",
    resetCancel: "Cancel",
    resetDone: "Cleared",
    langTitle: "Choose your language",
    langSub: "Choose the app language; you can change it later in Settings.",
    welcomeBack: "Back",
    catQuiz: "Category Quiz",
    replayAudio: "Replay pronunciation",
    promptEnMean: "Its English meaning:",
    fpLabel: "Persian pronunciation",
    article: "Article",
    wordType: "Word type",
    quizSub: "Question {n} of {total} — Score so far: {score}",
    quizSubBest: "Your best score in this quiz: {best} of {total}",
    backToWords: "Back to words",
    nextQuestion: "Next question",
    seeResult: "See result",
    fbCorrect: "Well done! Your answer is correct.",
    fbWrong: "Your answer is wrong.",
    hearCorrect: "Hear the correct pronunciation again",
    verdict100: "Excellent! All answers were correct.",
    verdict80: "Very good! Just review a few items.",
    verdict50: "You're doing well; re-read the items below.",
    verdict0: "No problem; review the items below and retake the quiz to improve.",
    scoreOf: "{s} of {t}",
    pctCorrect: "{p} correct",
    bestScoreLine: "Your best score in this quiz: {b} of {t}",
    wrongListTitle: "Items you answered wrong ({n}):",
    noWrong: "No wrong answers; well done!",
    retryQuiz: "Retake quiz with new questions",
    resultsTitle: "Result: {t}",
    play: "Play",
    slowPlay: "Slow 0.5×",
    playPron: "Play pronunciation",
    slowPron: "Play slow pronunciation",
    audioFailNote: "Audio could not play in this browser. The audio files are bundled with the app; if it still doesn't play, close and reopen the app.",
    quizLevelCount: "Level {n} Quiz ({m} words)",
    learnedCount: "{n} words learned",
    noDueToday: "No words due today",
    dueToday: "{n} words are due for review today",
    reviewSub: "Your learned words",
    allLevels: "All levels",
    reviewEmptyTitle: "You haven't marked any word for review yet",
    reviewEmptySub: "Tap the “Review” button next to a word to add it here, then practice with the review quiz.",
    noSentences: "No sentences in this section yet",
    checkSentences: "Check the data/words/sentences.js file.",
    levelNotReady: "This level is not ready yet",
    levelNotReadySub: "You can add words by editing data/levels/level-{n}.js.",
    wordsShown: "{n} words shown",
    wordsShownOf: "{a} of {b} words",
    showMore: "Show more",
    need4Title: "Review quiz needs at least 4 words",
    need4Sub: "You have marked {n} words so far; mark a few more with the “Review” button.",
    need4DueTitle: "Due review quiz needs at least 4 words",
    need4DueSub: "{n} words are due today; practice all learned words with the “Review Quiz”.",
    markForReview: "Mark {w} for review",
    markForKnown: "Mark {w} as known",
    allSentences: "All sentences",
    sentencesCount: "{n} sentences",
    poolLabel: "From which level?",
    start: "Start",
    flashProgress: "{a} of {b} — Known: {c}",
    flashTap: "Tap to see the meaning",
    flashDoneTitle: "Done!",
    flashDoneLine: "You knew {a} of {b} cards.",
    dictProgress: "Question {a} of {b} — Correct: {c}",
    dictPrompt: "Listen and type the word",
    dictNote2: "Punctuation (dots, question marks, …) is not needed; just type the letters of the word. You may type the article (der / die / das) or leave it out; both are correct.",
    dictCorrectFull: "Well done! You wrote it correctly.",
    dictWrongFull: "Wrong! The correct word: {w}",
    dictDoneTitle: "Dictation practice finished!",
    dictDoneLine: "You wrote {a} of {b} words correctly.",
    meaningLabel: "Meaning",
    statWordsOf: "{a} of {b} words",
    statStreakDays: "Consecutive active days",
    todayGoal: "Today's goal",
    todayGoalOf: "{a} of {g}",
    statBestLine: "Best quiz score: {b} of {t} — {a} attempts",
    noQuizYet: "No quiz taken yet",
    statReviewLine: "Best score {b} — {a} attempts",
    noReviewQuizYet: "No review quiz taken yet",
    calStreak: "Streak: {n} consecutive days",
    calActiveMonth: "Active days this month: {n} days",
    calPrev: "‹ Prev",
    calNext: "Next ›",
    calActiveDay: "Active day",
    defaultName: "Learner",
    avatarAlt: "Avatar",
    colorN: "Color {n}",
    shareTitle: "Share Profile",
    shareGenerating: "Generating image…",
    shareNow: "Share",
    shareDownload: "Download image",
    shareNote: "If image sharing does not work, use “Share as text”, or long-press the image to save it.",
    back: "Back",
    shareText: "My German learning progress",
    shareNoBadges: "No badges yet — practice to earn one!",
    shareStatWords: "Words",
    shareStatStreak: "Streak",
    shareStatQuizzes: "Quizzes",
    shareStatCorrect: "Correct",
    aboutHtml: `<img class="about-logo" src="assets/devoc-logo.jpg" alt="DeVoc"><h2 class="welcome-title">About Us</h2><p class="about-text">This free app was made for Iranian users to learn German vocabulary step by step, from beginner to advanced, with Persian pronunciation, word types, offline audio and a quiz for every level.</p><p class="about-text">To contact me, send an email to <a class="about-link" href="mailto:d_b_amir98@yahoo.com" dir="ltr">d_b_amir98@yahoo.com</a> or visit the Telegram channel: <button class="about-link" type="button" id="telegramCopyBtn" dir="ltr">@DeVocab</button></p><div class="about-toast" id="aboutToast" hidden>Channel link copied</div>`,
    helpHtml: `<h2>Help</h2><p><strong>Home and Today's plan:</strong> Home is the full circular path of 117 lessons from A1.1 to C1.2 and Today's plan shows only your current level in a train; tap any circle to see its XP reward and choose Start or Later. Your German score out of 100 is on Home and in your profile. Bottom bar: Home, Today's plan, Words, Grammar, Cases, Settings.</p><p><strong>Words:</strong> In each level, every word card shows the Persian and English meanings, IPA and Persian pronunciation, word type and offline audio. Tap play to listen, “Slow” for the slower version, and “Review” to mark a word for review.</p><p><strong>Quizzes:</strong> Each level has a multiple-choice quiz; correct and wrong answers are marked, and a wrong answer shows the correct one with an explanation. The “Cumulative Quiz” covers all 10 levels.</p><p><strong>Review:</strong> Your marked words gather here; smart repetition brings back the words due today.</p><p><strong>Categories:</strong> Browse words by topic and take a quiz for each category.</p><p><strong>Cases:</strong> The bottom bar entry has three separate sub-sections: “Complete teaching” covers the article table, the four cases and the rules; “Categorized nouns” lists every noun by declension type with explanations and audio; and “Cases quiz” is the dedicated cases quiz.</p><p><strong>Flashcards:</strong> Flip the card and say whether you knew it.</p><p><strong>Listening Dictation:</strong> Listen and type the word; “Hint” reveals one more letter each time. No punctuation needed.</p><p><strong>Everyday Sentences:</strong> Daily sentences with audio, in 10 categories.</p><p><strong>Statistics & Calendar:</strong> Progress per level, your day streak and the activity calendar.</p><p><strong>Profile:</strong> Your name and avatar, a rank based on words you have learned, and badges you earn by practicing.</p><p><strong>Settings:</strong> Theme, language, sounds, font sizes, quiz length, daily goal and backup.</p>`,
    today: "Today",
    todayPlan: "Today's plan",
    continueLearning: "Continue learning",
    startLearning: "Start learning",
    plant: "Plant words",
    plantDone: "Planted!",
    plantStepSee: "See and listen",
    plantStepMcq: "Pick the meaning",
    plantStepRev: "Pick the German word",
    plantStepType: "Type the word",
    xp: "XP",
    xpLevel: "Level {a}",
    xpToNext: "{a} XP to the next level",
    gems: "Gems",
    freeze: "Streak freeze",
    freezeBuy: "Buy a freeze (10 gems)",
    freezeUsed: "A freeze was used and your streak was saved!",
    freezeMax: "You can hold at most 2 freezes",
    freezeNotEnough: "Not enough gems",
    freezeFree: "Free freezes this week: {a} of {b}",
    freezeFreeDate: "Granted on {a}",
    freezeFreeNone: "This week's free freezes are used up — the next freeze costs 10 gems",
    freezeFreeHeld: "No free freeze this week — you already held 2 freezes",
    freezeRepair: "Repair streak with a freeze",
    freezeRepairHint: "Fill missed days from the last 7 days with a freeze — 1 freeze per day",
    freezeRepairPartial: "Of {a} missed days, your freezes only cover the most recent {b}",
    freezeRepairDone: "Your streak was repaired with {a} freeze(s) — your streak is now {b} days",
    freezeRepairNoFreeze: "You have no freezes to repair your streak — buy one first",
    freezeRepairTooOld: "Your last activity was more than 7 days ago; the streak can no longer be repaired",
    quests: "Today's quests",
    questDone: "Done",
    questReward: "{a} XP and {b} gems",
    difficult: "Difficult words",
    difficultSub: "Words that are hard for you — practice them more",
    difficultEmpty: "No difficult words — great!",
    difficultSource: "Words you flagged for review yourself + words the smart engine judged difficult",
    speedReview: "Speed review",
    speedBest: "Best score: {a}",
    speedScore: "Score: {a}",
    speedIntro: "60 seconds, 20 words; each correct answer is 1 XP, answers under 3 seconds earn 1 bonus XP.",
    speedNeed4: "Speed review needs at least 4 known words; mark a few words as known first.",
    speedDone: "Speed review finished!",
    speedLives: "Lives: {a}",
    speedTimeUp: "Time's up!",
    speedNoLives: "Out of lives!",
    mastery: "Mastery",
    nextLesson: "Next lesson",
    tomorrowLoad: "Tomorrow you have {n} review cards (about {m} minutes)",
    retention: "Overall retention: {a}",
    daysToFinish: "{a} days to finish this level",
    again: "Again",
    hard: "Hard",
    good: "Good",
    easy: "Easy",
    streakRisk: "You haven't practiced today yet — your streak is at risk!",
    weekXp: "This week's XP: {a}",
    weekXpVs: "Last week: {a}",
    weekBest: "Weekly record: {a}",
    startPlan: "Start the plan",
    planReview: "Review {a} cards",
    planNew: "Learn {a} new words",
    planQuiz: "1 quiz",
    planConv: "1 conversation",
    planMinutes: "About {a} minutes",
    planDone: "Today's plan is complete!",
    todaySkills: "Today's skills",
    todayLevelLine: "Today's level: {a}",
    todayTaughtToday: "Today: {a}",
    todayExam: "Exam",
    todayExamSub: "Only from today's lessons",
    todayExamQs: "{a} questions",
    todayExamEmpty: "Practise one of today's skills first; the exam is built only from those lessons",
    reviewGrade: "How well did you remember it?",
    searchAllPh: "Search",
    xpRank: "XP level",
    plantProgress: "Word {a} of {b}",
    inSentence: "In a sentence",
    sensesTitle: "Other meanings",
    inflectToggle: "Forms & declension",
    inflectHide: "Hide forms",
    wordNoteTitle: "Note",
    wordNoteHide: "Hide note",
    wordFamilyTitle: "Word family",
    exam: "Exam practice",
    examReading: "Reading bank",
    examWriting: "Writing workshop",
    examListening: "Listening bank",
    examSpeaking: "Speaking trainer",
    examSprach: "Sprachbausteine drills",
    examCompletion: "Level status",
  }
};
if (typeof window !== "undefined" && window.TOUR2_STR) { Object.assign(STR.fa, window.TOUR2_STR.fa); Object.assign(STR.en, window.TOUR2_STR.en); }
Object.assign(STR.fa, {
  homeTitle: "خانه",
  matchingTitle: "جفت‌های هم‌معنی",
  homeSub: "مسیر یادگیری تو، قدم بعدی و مرورهای امروز در یک نگاه",
  homeContinue: "ادامه بده",
  homeContinueSub: "از آخرین جایی که بودی: {a}",
  homeNextSub: "قدم بعدی مسیر: {a}",
  homeTodaySeq: "ترتیب امروز",
  homeStepReview: "مرور سررسیدها",
  homeStepNew: "واژه‌های جدید",
  homeStepGrammar: "گرامر",
  homeStepReading: "خواندن و مکالمه",
  homeStepWriting: "نوشتار",
  homeStepExam: "آزمون امروز",
  homeStepDone: "انجام شد",
  homeStepCurrent: "قدم فعلی",
  homeStepUpcoming: "بعدی",
  homeStartHere: "از اینجا شروع کن",
  homeMicroNote: "قدم‌های کوچک و پیوسته: هر روز فقط یک قدم کوچک از هر مهارت؛ درس کامل گرامر هیچ‌وقت یک‌جا داده نمی‌شود.",
  microStepOf: "قدم {a} از {b}",
  microGrammarSub: "{a} — قدم {b} از {c} (فقط یک نکته)",
  microGrammarQuizSub: "{a} — قدم پایانی: آزمون کوتاه فصل",
  microDoneNext: "خواندم، قدم بعدی",
  microQuizStart: "شروع آزمون کوتاه فصل",
  microBackToday: "بازگشت به برنامه امروز",
  microFullChapter: "مشاهده فصل کامل",
  microWritingSub: "فقط یک تمرین نوشتاری کوتاه",
  microReadingSub: "فقط یک گفت‌وگو یا داستان کوتاه",
  microSpeakingSub: "فقط یک تمرین کوتاه گفتار",
  microListeningSub: "فقط یک دیکته کوتاه",
  homeStepSpeaking: "گفتار و شنیدن",
  microQuestion: "حالا یک سؤال از همین نکته",
  microCorrectWhy: "درست گفتی. چرا؟",
  microWrongWhy: "پاسخ درست این است؛ چرا؟",
  microAnswerFirst: "اول به سؤال پاسخ بده",
  microCriteria: "معیار قبولی این تمرین: از {a} سؤال، دست‌کم {b} پاسخ درست لازم است.",
  microProgressLine: "سؤال {a} از {b} · پاسخ درست تا حالا: {c} از {d} لازم",
  microPassTitle: "قبول شدی!",
  microFailTitle: "این بار قبول نشدی",
  microPassBody: "از {a} سؤال، {b} پاسخ درست دادی و معیار قبولی {c} بود. این تمرین کامل شد.",
  microFailBody: "از {a} سؤال، {b} پاسخ درست دادی ولی برای قبولی دست‌کم {c} پاسخ درست لازم بود. دوباره تلاش کن؛ اشتباه‌هایت در دفترچه اشتباه‌ها ثبت شده‌اند.",
  microRetry: "تلاش دوباره",
  microBackHome: "بازگشت به خانه",
  homePath: "نقشه مسیر A1 تا C1",
  homePathSub: "هر جلد با واژه‌ها و زیرسطح گرامرش؛ درصدها انجام‌شده تقسیم بر کل‌اند",
  homeVolume: "جلد {a}",
  homeGrammarUnit: "گرامر {a}",
  homeWordsUnit: "واژه‌ها",
  homeStreakLine: "استریک {a} روز",
  homeXpLine: "{a} XP — رتبه {b}",
  homeGoalLine: "هدف امروز: {a} از {b} واژه",
  reviewCenter: "مرکز مرور",
  reviewCenterSub: "سررسیدها، اشتباه‌ها، واژه‌های دشوار و مهارت‌های ضعیف",
  reviewDueTile: "سررسید امروز",
  reviewMistakesTile: "دفتر اشتباه‌ها",
  reviewDifficultTile: "واژه‌های دشوار",
  reviewWeakTile: "مهارت‌های ضعیف",
  reviewOpenCenter: "باز کردن مرکز مرور",
  mistakesEmpty: "هنوز اشتباهی ثبت نشده است.",
  mistakesEmptySub: "یک آزمون بده؛ هر پاسخ غلط خودکار اینجا جمع می‌شود تا دوباره تمرینش کنی.",
  mistakesStartQuiz: "شروع آزمون",
  mistakesAll: "همه",
  mistakesRetry: "تلاش دوباره",
  mistakesRetryPh: "پاسخ درست را بنویس…\u200F",
  mistakesRetryCheck: "بررسی پاسخ",
  mistakesRetryOk: "درست شد؛ این اشتباه تسلط‌یافته و از دفتر حذف شد.",
  mistakesRetryBad: "هنوز درست نیست؛ پاسخ درست را ببین و دوباره تلاش کن.",
  mistakesChosen: "پاسخ تو",
  mistakesCorrect: "پاسخ درست",
  mistakesCountLine: "{a} اشتباه در {b} بخش",
  weakSkillsTitle: "تمرین هدفمند مهارت‌های ضعیف",
  weakMistakes: "اشتباه‌ها",
  weakWords: "واژه‌ها",
  weakListening: "شنیدن و دیکته",
  weakSpeaking: "گفتار",
  weakSpeakingNote: "تمرین گفتار خودارزیابی است؛ برنامه صدا را نمره نمی‌دهد.",
  weakGrammar: "گرامر",
  weakWriting: "نوشتار",
  weakReading: "خواندن",
  weakNoData: "هنوز داده‌ای برای این مهارت نیست؛ با یک تمرین شروع کن.",
  skillListening: "شنیدن",
  skillSpeaking: "گفتار",
  grammarChapterOf: "فصل {a} از {b}",
  grammarFormsLabel: "صورت‌های آلمانی",
  grammarListen: "گوش کنید:",
  grammarExplainLabel: "توضیح",
  grammarMistakeLabel: "اشتباه رایج",
  navMenu: "منو",
  primaryNav: "ناوبری اصلی",
  homeYouAreHere: "الان اینجایی: {a}",
  navTheme: "تغییر تم روشن و AMOLED",
  navCalendar: "تقویم و استریک",
  pathTitle: "مسیر یادگیری آلمانی",
  pathSub: "دایره‌ها را به ترتیب پشت سر بگذار؛ هرچه پایین‌تر بروی، تمرین‌ها پیشرفته‌تر می‌شوند.",
  pathScore: "نمره آلمانی تو",
  pathScoreOf: "{a} از {b}",
  pathScoreLevel: "سطح فعلی مسیر: {a}",
  pathScoreFormula: "نمره از تمرین‌های کامل‌شده مسیر حساب می‌شود؛ بخش‌های بالاتر وزن بیشتری دارند. اگر هیچ تمرینی انجام نشده باشد، نمره صفر است.",
  pathNodesDone: "{a} از {b} تمرین مسیر کامل شده",
  pathSection: "بخش {a}",
  pathUnit: "سطح {a}",
  pathLesson: "درسنامه {a} – {b}",
  pathUnitOf: "سطح {a} از {b}",
  pathPosition: "سطح {a} از {b}، تمرین {c} از {d}",
  pathGoal: "هدف این بخش: {a}",
  pathStart: "شروع کن",
  pathStartBadge: "شروع",
  pathBackToLevel: "بازگشت به سطح",
  pathLater: "بعداً",
  pathClose: "بستن",
  pathReplay: "تمرین دوباره",
  pathXpReward: "{a} XP جایزه",
  pathXpEarned: "{a} از {b} XP این بخش گرفته شده",
  pathLockedTitle: "این تمرین هنوز قفل است",
  pathLockedBody: "اول تمرین «{a}» را با موفقیت تمام کن تا این دایره باز شود.",
  pathCurrent: "تمرین فعلی تو",
  pathDone: "کامل شده",
  pathLocked: "قفل",
  pathAvailable: "باز است",
  pathContinue: "ادامه مسیر",
  pathExamPass: "برای باز شدن سطح بعد، در آزمون دست‌کم {a} درصد بگیر.",
  pathTypeWords: "لغات این سطح",
  pathTypeGrammar: "گرامر این سطح",
  pathTypeConv: "سؤال گفتگو",
  pathTypeMatching: "وصل‌کردنی",
  pathTypeFlash: "فلش‌کارت",
  pathTypeReading: "ریدینگ",
  pathTypeDictation: "املا و شنیدن",
  pathTypeWriting: "نوشتار",
  pathTypeSpeaking: "گفتار",
  pathTypeListening: "شنیدن",
  pathTypeCases: "حالت‌های اسم",
  pathTypeReview: "مرور سررسیدها و اشتباه‌ها",
  pathTypeExam: "آزمون نهایی سطح",
  pathTypeSectionExam: "آزمون پایان بخش",
  pathTeachWords: "واژه‌های تازه این درسنامه را جلسه‌به‌جلسه با دیدن، شنیدن، انتخاب و تایپ کردن یاد می‌گیری تا همه واژه‌های درسنامه تمام شود.",
  pathTeachGrammar: "یک نکته گرامری این سطح، با توضیح کوتاه و یک سؤال و دلیل پاسخ درست: {a}",
  pathTeachConv: "گفتگوی همین درسنامه را می‌خوانی و در نقطه‌های انتخاب، پاسخ درست را پیدا می‌کنی؛ ترجمه فارسی و انگلیسی هر جمله زیر آن است: {a}",
  pathTeachStory: "یک داستان این سطح را می‌خوانی و به سؤال‌هایش پاسخ می‌دهی: {a}",
  pathTeachMatching: "واژه‌های آلمانی را به معنی درستشان وصل می‌کنی.",
  pathTeachFlash: "با فلش‌کارت واژه‌ها را مرور می‌کنی و می‌گویی کدام را بلد بودی.",
  pathTeachReading: "یک متن کوتاه با همان واژه‌هایی که در این سطح یاد گرفته‌ای می‌خوانی؛ واژه‌های تازه زیرخط‌دارند و معنی‌شان زیر متن است.",
  pathTeachDictation: "به تلفظ گوش می‌کنی و واژه را درست می‌نویسی.",
  pathTeachWriting: "با همان واژه‌های یادگرفته‌شده این سطح، جمله‌های آسان آلمانی می‌سازی.",
  pathTeachSpeaking: "با عبارت‌های آماده این سطح، بلند صحبت کردن را تمرین می‌کنی؛ خودت را می‌سنجی.",
  pathTeachListening: "به صدا گوش می‌کنی و آنچه شنیدی را می‌نویسی.",
  pathTeachCases: "حالت اسم‌ها را در جای درستشان تمرین می‌کنی: {a}",
  pathTeachReview: "اشتباه‌های خودت را با آزمون چهارگزینه‌ای هوشمند و توضیح پاسخ مرور می‌کنی.",
  pathTeachExam: "آزمون نهایی همین سطح از لغات و گرامر همین سطح است؛ با قبولی آن، سطح بعدی باز می‌شود.",
  pathCriteria: "از {a} سؤال، دست‌کم {b} پاسخ درست برای قبولی لازم است.",
  pathSkillProgress: "سؤال {a} از {b} · پاسخ درست تا حالا: {c} از {d} لازم",
  pathSkillPass: "قبول شدی!",
  pathSkillFail: "این بار قبول نشدی؛ دوباره تلاش کن.",
  pathSkillScore: "{a} پاسخ درست از {b} سؤال (حد قبولی: {c})",
  pathSkillRight: "درست است.",
  pathSkillWrong: "نادرست است.",
  pathReadingIntro: "این متن کوتاه فقط با واژه‌های همین درسنامه و درس‌های قبل ساخته شده است؛ واژه‌های تازه زیرخط‌دار و رنگی‌اند و معنی فارسی و انگلیسی‌شان زیر متن آمده است.",
  pathReadingQ: "معنی این جمله چیست؟ «{a}»",
  pathReadingWordQ: "معنی واژه «{a}» چیست؟",
  pathWritingScope: "فقط با واژه‌هایی که تا این درسنامه یاد گرفته‌ای بنویس؛ معنی فارسی و انگلیسی هر جمله داده شده است و بانک واژه‌ها زیر آن است.",
  pathSessionInfo: "تا حالا {a} از {b} واژه این درسنامه تمرین شده است؛ این درسنامه {c} جلسه دارد و هر جلسه حدود {d} واژه است.",
  pathParts: "{a} از {b} بخش",
  pathNewWords: "واژه‌های تازه این متن",
  pathNewWordUnknown: "واژه تازه",
  pathReviewIntro: "مرور هوشمند اشتباه‌های خودت از لغت، گرامر، گفتار و نوشتار؛ برای هر پاسخ، دلیل درستی‌اش را می‌بینی.",
  pathReviewFallback: "هنوز اشتباهی ثبت نشده است؛ پس واژه‌های همین سطح را مرور می‌کنی.",
  pathReviewFallbackQ: "معنی «{a}» چیست؟",
  pathExamConvQ: "در گفتگوی این سطح، پاسخ درست کدام است؟",
  pathQuestLevel: "سطح {b} ({a})",
  pathTeachSectionExam: "آزمون پایان این بخش است؛ با موفقیت در آن، بخش بعدی باز می‌شود.",
  pathCaseNom: "حالت فاعلی (Nominativ)",
  pathCaseAkk: "حالت مفعولی مستقیم (Akkusativ)",
  pathCaseDat: "حالت مفعولی غیرمستقیم (Dativ)",
  pathCaseGen: "حالت ملکی (Genitiv)",
  pathCaseDrill: "تمرین چهار حالت روی اسم‌های یادگرفته‌شده",
  pathTodayTitle: "سطح امروز تو",
  pathTodaySub: "آموزش و تمرین‌های همین سطح، دایره‌به‌دایره و قطاری زیر هم؛ روی هر دایره بزن تا شروعش کنی.",
  pathTodayCurrent: "سطح فعلی تو",
  pathSectionProgress: "{a} از {b} تمرین",
  pathExpand: "دیدن تمرین‌ها",
  pathCollapse: "بستن تمرین‌ها",
  pathGateTitle: "پرش به سطح {a}؟",
  pathGateBody: "برای شروع از سطح {a} باید اول آزمون نهایی سطح {b} را قبول شوی تا برنامه مطمئن شود این‌ها را بلدی. اگر قبول شوی، از سطح {a} ادامه می‌دهی؛ اگر نه، در مسیر فعلی می‌مانی و همان‌جا ادامه بده تا جاهای خالی پر شود.",
  pathGateStart: "شروع آزمون نهایی سطح {a}",
  pathLevelNow: "سطح {a} — {b}",
  pathLevelDoneCount: "{a} از {b} تمرین این سطح کامل شده",
  pathGoalA11: "سلام و معرفی، الفبا، عددها و جمله‌های ساده روزمره",
  pathGoalA12: "گذشته ساده، حالت مفعولی غیرمستقیم و کارهای روزمره در شهر",
  pathGoalA21: "روتین روزانه، دلیل آوردن و توصیف آدم‌ها و چیزها",
  pathGoalA22: "سفر، رسانه و جمله‌های وابسته و موصولی ساده",
  pathGoalB11: "نظر دادن با دلیل، حالت ملکی و برنامه‌های آینده",
  pathGoalB12: "بحث و استدلال، زندگی‌نامه و موضوع‌های اجتماعی",
  pathGoalB21: "بحث روان درباره موضوع‌های انتزاعی و محیط کار",
  pathGoalB22: "استدلال دقیق، متن‌های تخصصی و سخن غیرمستقیم",
  pathGoalC11: "متن‌های دشوار دانشگاهی و حرفه‌ای با ساختارهای پیشرفته",
  pathGoalC12: "تسلط انعطاف‌پذیر، سبک رسمی و محاوره‌ای و آمادگی آزمون نهایی"
});
Object.assign(STR.en, {
  homeTitle: "Home",
  matchingTitle: "Matching pairs",
  homeSub: "Your learning path, next step and today's review at a glance",
  homeContinue: "Continue",
  homeContinueSub: "From where you left off: {a}",
  homeNextSub: "Next step on the path: {a}",
  homeTodaySeq: "Today's order",
  homeStepReview: "Due review",
  homeStepNew: "New words",
  homeStepGrammar: "Grammar",
  homeStepReading: "Reading and conversation",
  homeStepWriting: "Writing",
  homeStepExam: "Today's exam",
  homeStepDone: "Done",
  homeStepCurrent: "Current step",
  homeStepUpcoming: "Up next",
  homeStartHere: "Start here",
  homeMicroNote: "Small, steady steps: one small step per skill each day; a whole grammar chapter is never given at once.",
  microStepOf: "Step {a} of {b}",
  microGrammarSub: "{a} — step {b} of {c} (one point only)",
  microGrammarQuizSub: "{a} — final step: short chapter quiz",
  microDoneNext: "Done, next step",
  microQuizStart: "Start the short chapter quiz",
  microBackToday: "Back to today's plan",
  microFullChapter: "View the full chapter",
  microWritingSub: "Just one short writing task",
  microReadingSub: "Just one short dialogue or story",
  microSpeakingSub: "Just one short speaking drill",
  microListeningSub: "Just one short dictation",
  homeStepSpeaking: "Speaking and listening",
  microQuestion: "Now one question on this point",
  microCorrectWhy: "Correct. Why?",
  microWrongWhy: "The correct answer is this; why?",
  microAnswerFirst: "Answer the question first",
  microCriteria: "Pass mark for this exercise: at least {b} correct answers out of {a} questions.",
  microProgressLine: "Question {a} of {b} · correct so far: {c} of {d} needed",
  microPassTitle: "You passed!",
  microFailTitle: "Not passed this time",
  microPassBody: "You answered {b} of {a} questions correctly and the pass mark was {c}. This exercise is complete.",
  microFailBody: "You answered {b} of {a} questions correctly, but at least {c} correct answers were needed to pass. Try again; your mistakes are saved in the mistakes notebook.",
  microRetry: "Try again",
  microBackHome: "Back to home",
  homePath: "Path map A1 to C1",
  homePathSub: "Each volume with its words and grammar sublevel; percentages are completed divided by total",
  homeVolume: "Volume {a}",
  homeGrammarUnit: "Grammar {a}",
  homeWordsUnit: "Words",
  homeStreakLine: "{a}-day streak",
  homeXpLine: "{a} XP — rank {b}",
  homeGoalLine: "Today's goal: {a} of {b} words",
  reviewCenter: "Review center",
  reviewCenterSub: "Due words, mistakes, difficult words and weak skills",
  reviewDueTile: "Due today",
  reviewMistakesTile: "Mistakes notebook",
  reviewDifficultTile: "Difficult words",
  reviewWeakTile: "Weak skills",
  reviewOpenCenter: "Open the review center",
  mistakesEmpty: "No mistakes recorded yet.",
  mistakesEmptySub: "Take a quiz; every wrong answer is collected here automatically so you can practise it again.",
  mistakesStartQuiz: "Start a quiz",
  mistakesAll: "All",
  mistakesRetry: "Retry",
  mistakesRetryPh: "Type the correct answer…",
  mistakesRetryCheck: "Check answer",
  mistakesRetryOk: "Correct; this mistake is mastered and removed from the notebook.",
  mistakesRetryBad: "Not correct yet; see the correct answer and try again.",
  mistakesChosen: "Your answer",
  mistakesCorrect: "Correct answer",
  mistakesCountLine: "{a} mistakes in {b} sections",
  weakSkillsTitle: "Targeted weak-skill practice",
  weakMistakes: "Mistakes",
  weakWords: "Words",
  weakListening: "Listening and dictation",
  weakSpeaking: "Speaking",
  weakSpeakingNote: "Speaking practice is self-assessed; the app does not grade your voice.",
  weakGrammar: "Grammar",
  weakWriting: "Writing",
  weakReading: "Reading",
  weakNoData: "No data for this skill yet; start with one practice session.",
  skillListening: "Listening",
  skillSpeaking: "Speaking",
  grammarChapterOf: "Chapter {a} of {b}",
  grammarFormsLabel: "German forms",
  grammarListen: "Listen:",
  grammarExplainLabel: "Explanation",
  grammarMistakeLabel: "Common mistake",
  navMenu: "Menu",
  primaryNav: "Primary navigation",
  homeYouAreHere: "You are here: {a}",
  navTheme: "Toggle light and AMOLED theme",
  navCalendar: "Calendar and streak",
  pathTitle: "Your German learning path",
  pathSub: "Finish the circles in order; the further down you scroll, the more advanced the exercises get.",
  pathScore: "Your German score",
  pathScoreOf: "{a} of {b}",
  pathScoreLevel: "Current path level: {a}",
  pathScoreFormula: "The score comes from completed path exercises; higher sections weigh more. With no exercise done, the score is zero.",
  pathNodesDone: "{a} of {b} path exercises completed",
  pathSection: "Section {a}",
  pathUnit: "Level {a}",
  pathLesson: "Lesson {a} – {b}",
  pathUnitOf: "Level {a} of {b}",
  pathPosition: "Level {a} of {b}, exercise {c} of {d}",
  pathGoal: "Goal of this section: {a}",
  pathStart: "Start",
  pathStartBadge: "Start",
  pathBackToLevel: "Back to my level",
  pathLater: "Later",
  pathClose: "Close",
  pathReplay: "Practise again",
  pathXpReward: "{a} XP reward",
  pathXpEarned: "{a} of {b} XP of this section earned",
  pathLockedTitle: "This exercise is still locked",
  pathLockedBody: "Finish the exercise “{a}” successfully first to unlock this circle.",
  pathCurrent: "Your current exercise",
  pathDone: "Completed",
  pathLocked: "Locked",
  pathAvailable: "Unlocked",
  pathContinue: "Continue the path",
  pathExamPass: "Score at least {a} percent in the exam to unlock the next level.",
  pathTypeWords: "Words of this level",
  pathTypeGrammar: "Grammar of this level",
  pathTypeConv: "Conversation question",
  pathTypeMatching: "Matching pairs",
  pathTypeFlash: "Flashcards",
  pathTypeReading: "Reading",
  pathTypeDictation: "Dictation and listening",
  pathTypeWriting: "Writing",
  pathTypeSpeaking: "Speaking",
  pathTypeListening: "Listening",
  pathTypeCases: "Noun cases",
  pathTypeReview: "Due review and mistakes",
  pathTypeExam: "Level final exam",
  pathTypeSectionExam: "Section final exam",
  pathTeachWords: "You learn the new words of this lesson session by session, by seeing, hearing, choosing and typing them, until every word of the lesson is done.",
  pathTeachGrammar: "One grammar point of this level, with a short explanation, one question and why the answer is correct: {a}",
  pathTeachConv: "You read the conversation of this lesson and find the right reply at the choice points; the Persian and English translation of every line is below it: {a}",
  pathTeachStory: "You read a story of this level and answer its questions: {a}",
  pathTeachMatching: "You connect German words to their correct meanings.",
  pathTeachFlash: "You review words with flashcards and say which ones you knew.",
  pathTeachReading: "You read a short text made of the words you learned in this level; new words are underlined with meanings below.",
  pathTeachDictation: "You listen to the pronunciation and write the word correctly.",
  pathTeachWriting: "You build easy German sentences with the words learned in this level.",
  pathTeachSpeaking: "You practise speaking out loud with ready phrases of this level; you assess yourself.",
  pathTeachListening: "You listen and write what you heard.",
  pathTeachCases: "You practise noun cases in their right place: {a}",
  pathTeachReview: "You review your own mistakes in a smart four-choice quiz with explanations.",
  pathTeachExam: "The final exam of this level covers its words and grammar; passing it unlocks the next level.",
  pathCriteria: "You need at least {b} correct answers out of {a} questions to pass.",
  pathSkillProgress: "Question {a} of {b} · correct so far: {c} of {d} needed",
  pathSkillPass: "You passed!",
  pathSkillFail: "Not passed this time; try again.",
  pathSkillScore: "{a} correct answers out of {b} questions (pass mark: {c})",
  pathSkillRight: "Correct.",
  pathSkillWrong: "Not correct.",
  pathReadingIntro: "This short text is built only from words of this lesson and earlier lessons; new words are underlined and coloured, with their Persian and English meanings below the text.",
  pathReadingQ: "What does this sentence mean? “{a}”",
  pathReadingWordQ: "What does the word “{a}” mean?",
  pathWritingScope: "Write only with words you have learned up to this lesson; the Persian and English meaning of every sentence is given, with a word bank below.",
  pathSessionInfo: "So far {a} of {b} words of this lesson are practised; this lesson has {c} sessions of about {d} words each.",
  pathParts: "{a} of {b} parts",
  pathNewWords: "New words in this text",
  pathNewWordUnknown: "New word",
  pathReviewIntro: "A smart review of your own mistakes from vocabulary, grammar, speaking and writing; every answer comes with its explanation.",
  pathReviewFallback: "No mistakes recorded yet, so you review the words of this level.",
  pathReviewFallbackQ: "What does “{a}” mean?",
  pathExamConvQ: "In this level's conversation, which reply is correct?",
  pathQuestLevel: "Level {b} ({a})",
  pathTeachSectionExam: "This is the final exam of the section; passing it unlocks the next section.",
  pathCaseNom: "Nominative case (Nominativ)",
  pathCaseAkk: "Accusative case (Akkusativ)",
  pathCaseDat: "Dative case (Dativ)",
  pathCaseGen: "Genitive case (Genitiv)",
  pathCaseDrill: "Four-case drill on nouns you have learned",
  pathTodayTitle: "Your level today",
  pathTodaySub: "The teaching and exercises of this level only, circle by circle in a train; tap a circle to start it.",
  pathTodayCurrent: "Your current level",
  pathSectionProgress: "{a} of {b} exercises",
  pathExpand: "Show exercises",
  pathCollapse: "Hide exercises",
  pathGateTitle: "Jump to level {a}?",
  pathGateBody: "To start at level {a} you must first pass the final exam of level {b}, so the app can be sure you know this material. Pass and you continue from level {a}; fail and you stay on your current path and fill the gaps there.",
  pathGateStart: "Start the final exam of level {a}",
  pathLevelNow: "Level {a} — {b}",
  pathLevelDoneCount: "{a} of {b} exercises of this level completed",
  pathGoalA11: "Greetings and introductions, the alphabet, numbers and simple everyday sentences",
  pathGoalA12: "The simple past, the dative case and everyday tasks around town",
  pathGoalA21: "Daily routines, giving reasons and describing people and things",
  pathGoalA22: "Travel, media and simple subordinate and relative clauses",
  pathGoalB11: "Giving opinions with reasons, the genitive case and future plans",
  pathGoalB12: "Discussion and argument, biographies and social topics",
  pathGoalB21: "Fluent discussion of abstract topics and the working world",
  pathGoalB22: "Precise argument, specialist texts and reported speech",
  pathGoalC11: "Demanding academic and professional texts with advanced structures",
  pathGoalC12: "Flexible mastery, formal and colloquial register and final exam readiness"
});

const SETTINGS_KEY = "de-settings-v1";
const DEFAULT_SETTINGS = {
  lang: null,
  theme: "amoled",
  sound: true,
  faSize: 1,
  deSize: 1,
  showIpa: true,
  showFp: true,
  showEn: true,
  quizCount: 20,
  showWelcome: true,
  dailyGoal: 10,
  practiceCount: 20
};
function loadSettings() {
  let s = {};
  try { s = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}") || {}; } catch (e) { s = {}; }
  if (s.theme == null) {
    try {
      const old = localStorage.getItem("theme");
      if (old === "dark" || old === "amoled") s.theme = "amoled";
      else if (old === "light") s.theme = "light";
    } catch (e) {}
  }
  const out = Object.assign({}, DEFAULT_SETTINGS, s);
  if (["fa", "en"].indexOf(out.lang) === -1) out.lang = null;
  if (out.theme === "dark") out.theme = "amoled";
  else if (out.theme === "system") {
    let prefersDark = false;
    try { prefersDark = !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches); } catch (e) {}
    out.theme = prefersDark ? "amoled" : "light";
  }
  if (["light", "amoled"].indexOf(out.theme) === -1) out.theme = DEFAULT_SETTINGS.theme;
  if (typeof out.sound !== "boolean") out.sound = DEFAULT_SETTINGS.sound;
  if ([0.9, 1, 1.15].indexOf(out.faSize) === -1) out.faSize = DEFAULT_SETTINGS.faSize;
  if ([0.9, 1, 1.15].indexOf(out.deSize) === -1) out.deSize = DEFAULT_SETTINGS.deSize;
  if ([10, 20, 30].indexOf(out.quizCount) === -1) out.quizCount = DEFAULT_SETTINGS.quizCount;
  if ([5, 10, 20].indexOf(out.dailyGoal) === -1) out.dailyGoal = DEFAULT_SETTINGS.dailyGoal;
  if ([10, 20, 30].indexOf(out.practiceCount) === -1) out.practiceCount = DEFAULT_SETTINGS.practiceCount;
  return out;
}
let settings = loadSettings();
function normalizeThemeValue(v) {
  if (v === "light" || v === "amoled") return v;
  if (v === "dark") return "amoled";
  if (v === "system") {
    try { return (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "amoled" : "light"; } catch (e) { return "amoled"; }
  }
  return DEFAULT_SETTINGS.theme;
}
function saveSettings() {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) {}
}

const LEARNED_KEY = "de-learned-v1";
const REVIEW_WRONG_KEY = "de-review-wrong-v1";
function loadLearned() {
  try {
    const arr = JSON.parse(localStorage.getItem(LEARNED_KEY) || "[]");
    return new Set(Array.isArray(arr) ? arr : []);
  } catch (e) { return new Set(); }
}
let learned = loadLearned();
function saveLearned() {
  try { localStorage.setItem(LEARNED_KEY, JSON.stringify(Array.from(learned))); } catch (e) {}
}
const FLAG_REVIEW_KEY = "de-flag-review-v1";
function loadFlagged() {
  try {
    const arr = JSON.parse(localStorage.getItem(FLAG_REVIEW_KEY) || "[]");
    return new Set(Array.isArray(arr) ? arr : []);
  } catch (e) { return new Set(); }
}
let flagged = loadFlagged();
function saveFlagged() {
  try { localStorage.setItem(FLAG_REVIEW_KEY, JSON.stringify(Array.from(flagged))); } catch (e) {}
}
function learnedWords() {
  const out = [];
  const seen = new Set();
  LEVELS.forEach(l => l.words.forEach(w => {
    if (learned.has(w.d) && !seen.has(w.d)) { seen.add(w.d); out.push(w); }
  }));
  return out;
}
function getReviewWrong() {
  try {
    const arr = JSON.parse(localStorage.getItem(REVIEW_WRONG_KEY) || "[]");
    return Array.isArray(arr) ? arr : [];
  } catch (e) { return []; }
}
function saveReviewWrong(list) {
  try { localStorage.setItem(REVIEW_WRONG_KEY, JSON.stringify(list)); } catch (e) {}
}

const SRS_KEY = "de-srs-v1";
const SRS_STEPS = [1, 3, 7];
function loadSrs() {
  try {
    const o = JSON.parse(localStorage.getItem(SRS_KEY) || "{}");
    return (o && typeof o === "object") ? o : {};
  } catch (e) { return {}; }
}
function saveSrs(o) {
  try { localStorage.setItem(SRS_KEY, JSON.stringify(o)); } catch (e) {}
}

const FSRS_KEY = "de-fsrs-v1";
const FSRS_BAK_KEY = "de-srs-v1.bak";
let fsrsCache = null;
let fsrsDirty = false;
let fsrsSaveTimer = null;
function loadFsrs() {
  if (fsrsCache) return fsrsCache;
  try {
    const o = JSON.parse(localStorage.getItem(FSRS_KEY) || "{}");
    fsrsCache = (o && typeof o === "object" && o.items && typeof o.items === "object") ? o.items : {};
  } catch (e) { fsrsCache = {}; }
  return fsrsCache;
}
function flushFsrsSave() {
  if (fsrsSaveTimer) { clearTimeout(fsrsSaveTimer); fsrsSaveTimer = null; }
  if (!fsrsDirty) return;
  fsrsDirty = false;
  try { localStorage.setItem(FSRS_KEY, JSON.stringify({ version: 1, items: fsrsCache || {} })); } catch (e) {}
  if (typeof flushXpSave === "function") flushXpSave();
}
function scheduleFsrsSave() {
  fsrsDirty = true;
  if (fsrsSaveTimer) return;
  fsrsSaveTimer = setTimeout(flushFsrsSave, 5000);
}
function fsrsDay() { if (window.FSRS) return window.FSRS.today(); const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000); }
function fsrsKey(word) { return "w:" + word; }
function fsrsGradeWord(word, grade, modeBit) {
  const state = loadFsrs();
  const today = fsrsDay();
  const key = fsrsKey(word);
  const old = state[key];
  let rec;
  if (!old) {
    rec = window.FSRS ? window.FSRS.initialState(grade, today) : { d: 5.16, s: 3.71, due: today, r: 0, l: 0, m: 1, last: today, p: 0, ld: [] };
  } else {
    const days = Math.max(0, today - (old.last || 0));
    rec = window.FSRS ? window.FSRS.review(old, grade, days, today) : old;
  }
  if (modeBit) rec.p = (rec.p || 0) | modeBit;
  state[key] = rec;
  scheduleFsrsSave();
  if (typeof questCount === "function") questCount("review");
  if (typeof awardAction === "function") awardAction("reviewCard");
  return rec;
}
function fsrsStateFor(word) {
  const state = loadFsrs();
  return state[fsrsKey(word)] || null;
}
function masteryFor(word) {
  const rec = fsrsStateFor(word);
  if (!rec || !window.FSRS) return 0;
  return window.FSRS.masteryOf(rec, fsrsDay());
}
let wordByGermanCache = null;
function wordByGerman() {
  if (wordByGermanCache) return wordByGermanCache;
  const map = new Map();
  LEVELS.forEach(l => l.words.forEach(w => { if (!map.has(w.d)) map.set(w.d, w); }));
  wordByGermanCache = map;
  return map;
}
function fsrsQueue() {
  if (!window.FSRS) return [];
  const q = window.FSRS.buildDailyQueue(loadFsrs(), fsrsDay(), Array.from(flagged).map(d => "w:" + d));
  const map = wordByGerman();
  const out = [];
  q.forEach(item => {
    if (item.key.indexOf("w:") === 0) {
      const w = map.get(item.key.slice(2));
      if (w) out.push(w);
    }
  });
  return out;
}
function difficultWords() {
  const map = wordByGerman();
  const out = [];
  const seen = new Set();
  flagged.forEach(d => {
    const w = map.get(d);
    if (w && !seen.has(d)) { seen.add(d); out.push(w); }
  });
  if (!window.FSRS) return out;
  const state = loadFsrs();
  const today = fsrsDay();
  Object.keys(state).forEach(k => {
    if (k.indexOf("w:") !== 0) return;
    if (!window.FSRS.isDifficult(state[k], today)) return;
    const german = k.slice(2);
    if (seen.has(german)) return;
    const w = map.get(german);
    if (w) { seen.add(german); out.push(w); }
  });
  return out;
}
function levelMastery(n) {
  const level = LEVELS.find(l => l.number === n);
  if (!level || !level.words.length) return 0;
  const learnedInLevel = level.words.filter(w => learned.has(w.d));
  if (!learnedInLevel.length) return 0;
  let sum = 0;
  learnedInLevel.forEach(w => { sum += masteryFor(w.d); });
  return Math.round(sum / learnedInLevel.length);
}
function levelKnownCount(n) {
  const level = LEVELS.find(l => l.number === n);
  if (!level) return { known: 0, total: 0, pct: 0 };
  const known = level.words.filter(w => learned.has(w.d)).length;
  const total = level.words.length;
  return { known: known, total: total, pct: total ? Math.round((known / total) * 100) : 0 };
}
function levelKnownLabel(n) {
  const c = levelKnownCount(n);
  return t("statWordsOf", { a: num(c.known), b: num(c.total) }) + " (" + pctText(c.pct) + ")";
}
function refreshLevelTiles() {
  document.querySelectorAll(".level-tile").forEach(tile => {
    const n = parseInt(tile.dataset.level, 10);
    if (!n) return;
    const c = levelKnownCount(n);
    const fill = tile.querySelector(".level-mastery-fill");
    if (fill) fill.style.width = c.pct + "%";
    const label = tile.querySelector(".level-mastery-label");
    if (label) label.textContent = levelKnownLabel(n);
  });
}
function grammarChapterDone(chId) {
  const stats = loadQuizStats();
  const st = stats["grammar-" + chId];
  if (!st) return false;
  const total = parseInt(st.total, 10) || 0;
  if (total <= 0) return false;
  const best = parseInt(st.best, 10) || 0;
  return (best / total) * 100 >= 60;
}
function grammarChapterById(chId) {
  for (let i = 0; i < GRAMMAR.levels.length; i++) {
    const ch = GRAMMAR.levels[i].chapters.find(c => c.id === chId);
    if (ch) return { lv: GRAMMAR.levels[i], ch: ch };
  }
  return null;
}
function curriculumDoseList() {
  if (window.CURRICULUM && typeof window.CURRICULUM.doses === "function") return window.CURRICULUM.doses();
  const out = [];
  GRAMMAR.levels.forEach((lv, li) => lv.chapters.forEach(ch => out.push({ id: ch.id + "-dose1", chapter: ch.id, sublevel: li + 1, dose: 1, doses: 1, index: out.length })));
  return out;
}
function doseDone(dose) {
  const found = grammarChapterById(dose.chapter);
  if (!found) return false;
  if (grammarChapterDone(dose.chapter)) return true;
  const total = grammarChapterBlockCount(found.ch);
  if (!total) return false;
  const step = Math.max(0, Math.min(total, parseInt(loadMicro().grammar[dose.chapter], 10) || 0));
  return step >= Math.ceil(total * dose.dose / dose.doses);
}
function grammarAssignedChapters(sublevel) {
  const lv = GRAMMAR.levels[sublevel - 1];
  if (!lv) return [];
  return lv.chapters.map(ch => ({ lv: lv, ch: ch }));
}
function casesGate() {
  const order = (window.CURRICULUM && window.CURRICULUM.caseOrder) || [];
  const introduced = order.filter(c => grammarChapterDone(c.chapter) || (nextGrammarMicro() && nextGrammarMicro().ch.id === c.chapter)).map(c => c.kase);
  if (!introduced.length) introduced.push("nominativ");
  return { introduced: introduced, fullParadigm: todayLevel() >= 5 || grammarChapterDone("g09"), learnedNounsOnly: true };
}
function grammarLevelProgress(lvId) {
  const li = GRAMMAR.levels.findIndex(l => l.id === lvId);
  if (li < 0) return { done: 0, total: 0, pct: 0 };
  const doses = curriculumDoseList().filter(d => d.sublevel === li + 1);
  const total = doses.length;
  const done = doses.filter(d => doseDone(d)).length;
  return { done: done, total: total, pct: total ? Math.round((done / total) * 100) : 0 };
}
function grammarLevelProgressLabel(lvId) {
  const p = grammarLevelProgress(lvId);
  return t("grammarDosesDone", { a: num(p.done), b: num(p.total) }) + " (" + pctText(p.pct) + ")";
}
function grammarProgressHtml(lvId) {
  const p = grammarLevelProgress(lvId);
  const label = t("grammarDosesDone", { a: num(p.done), b: num(p.total) });
  return "<div class=\"stat-row grammar-progress\" data-grammar-progress=\"" + lvId + "\"><div class=\"stat-row-head grammar-progress-head\"><span class=\"grammar-progress-label\"><bdi>" + escapeHtml(label) + "</bdi></span><span class=\"grammar-progress-pct\" dir=\"ltr\"><bdi dir=\"ltr\">" + pctText(p.pct) + "</bdi></span></div><div class=\"stat-bar\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"" + p.pct + "\" aria-label=\"" + escapeHtml(label) + "\"><div class=\"stat-fill\" style=\"width: " + p.pct + "%\"></div></div></div>";
}
function refreshGrammarMenu() {
  document.querySelectorAll("[data-grammar-menu-progress]").forEach(el => {
    const lvId = el.dataset.grammarMenuProgress;
    const p = grammarLevelProgress(lvId);
    const fill = el.querySelector(".level-mastery-fill");
    if (fill) fill.style.width = p.pct + "%";
    const label = el.querySelector(".level-mastery-label");
    if (label) label.textContent = grammarLevelProgressLabel(lvId);
  });
}
function quizTotals(prefixes) {
  const stats = loadQuizStats();
  let best = 0;
  let total = 0;
  Object.keys(stats).forEach(id => {
    let hit = false;
    prefixes.forEach(pr => { if (id.indexOf(pr) === 0) hit = true; });
    if (!hit) return;
    const st = stats[id];
    if (st && st.attempts > 0 && st.total > 0) { best += st.best || 0; total += st.total; }
  });
  return { best: best, total: total };
}
function ratioPct(done, total) {
  if (!total) return 0;
  return Math.max(0, Math.min(100, Math.round((done / total) * 100)));
}
function skillProgress() {
  const totalWords = LEVELS.reduce((s, l) => s + l.words.length, 0);
  const vocabDone = LEVELS.reduce((s, l) => s + levelKnownCount(l.number).known, 0);
  const vocabTotal = totalWords;
  const vocabPct = ratioPct(vocabDone, vocabTotal);
  let gDone = 0;
  let gTotal = 0;
  GRAMMAR.levels.forEach(lv => { const p = grammarLevelProgress(lv.id); gDone += p.done; gTotal += p.total; });
  const casesQuizProg = (typeof casesQuizProgress === "function") ? casesQuizProgress() : { done: 0, total: 0 };
  const grammarDone = gDone + casesQuizProg.done / 10;
  const grammarTotal = gTotal + casesQuizProg.total / 10;
  const grammarPct = ratioPct(grammarDone, grammarTotal);
  const ach = loadAchievements();
  const storyIds = {};
  STORIES.forEach(st => { storyIds[st.id] = true; });
  const storiesDoneSet = {};
  (Array.isArray(ach.storiesDone) ? ach.storiesDone : []).forEach(id => { if (storyIds[id]) storiesDoneSet[id] = true; });
  const storiesDone = Object.keys(storiesDoneSet).length;
  const store = EXAM_loadStore();
  const texts = EXAM_readingTexts();
  const textsDone = texts.filter(tx => typeof store.reading[tx.id] === "number").length;
  const convDoneMap = loadConvDone();
  const convDone = CONVERSATIONS.filter(c => convDoneMap[c.id]).length;
  const convTotal = CONVERSATIONS.length;
  const readDone = storiesDone + textsDone + convDone;
  const readTotal = STORIES.length + texts.length + convTotal;
  const readingDone = readDone;
  const readingTotal = readTotal;
  const readingPct = ratioPct(readingDone, readingTotal);
  const writingTaskList = Array.isArray(window.WRITING_TASKS) ? window.WRITING_TASKS : [];
  const examScoreSum = writingTaskList.reduce((s, tk) => {
    const w = store.writing[tk.id];
    return s + (w && typeof w.score === "number" ? Math.max(0, Math.min(100, w.score)) : 0);
  }, 0);
  const workshopTasks = writingTaskList.length || 13;
  const writingDone = examScoreSum;
  const writingTotal = workshopTasks * 100;
  const writingPct = ratioPct(writingDone, writingTotal);
  const skills = [
    { key: "vocab", label: t("skillVocab"), done: vocabDone, total: vocabTotal, pct: vocabPct, text: t("skillOf", { a: num(vocabDone), b: num(vocabTotal) }), color: "var(--skill-vocab)" },
    { key: "grammar", label: t("skillGrammar"), done: grammarDone, total: grammarTotal, pct: grammarPct, text: t("skillOf", { a: num(grammarDone), b: num(grammarTotal) }), color: "var(--skill-grammar)" },
    { key: "reading", label: t("skillReading"), done: readingDone, total: readingTotal, pct: readingPct, text: t("skillOf", { a: num(readingDone), b: num(readingTotal) }), color: "var(--skill-reading)" },
    { key: "writing", label: t("skillWriting"), done: writingDone, total: writingTotal, pct: writingPct, text: t("skillOf", { a: num(writingDone), b: num(writingTotal) }), color: "var(--skill-writing)" }
  ];
  const overall = Math.round(skills.reduce((s, sk) => s + sk.pct, 0) / skills.length);
  return { skills: skills, overall: overall };
}
function skillProgressHtml() {
  const sp = skillProgress();
  const rows = sp.skills.map(sk => '<div class="stat-row" data-skill-row="' + sk.key + '"><div class="stat-row-head"><span>' + escapeHtml(sk.label) + '</span><span>' + escapeHtml(sk.text) + ' (' + pctText(sk.pct) + ')</span></div><div class="stat-bar"><div class="stat-fill" style="width: ' + sk.pct + '%; background: ' + sk.color + '"></div></div></div>').join('');
  return '<div class="profile-skills"><div class="profile-skills-title">' + escapeHtml(t("skillHowMuch")) + '</div>' + rows + '<div class="stat-row" data-skill-row="overall"><div class="stat-row-head"><span>' + escapeHtml(t("skillOverall")) + '</span><span>' + pctText(sp.overall) + '</span></div><div class="stat-bar"><div class="stat-fill" style="width: ' + sp.overall + '%"></div></div><div class="stat-sub">' + escapeHtml(t("skillOverallFormula")) + '</div></div></div>';
}
function migrateFsrs() {
  try {
    const raw = localStorage.getItem(FSRS_KEY);
    if (raw) {
      const o = JSON.parse(raw);
      if (o && o.version === 1 && o.items) return;
    }
  } catch (e) {}
  try {
    const oldRaw = localStorage.getItem(SRS_KEY);
    if (oldRaw && !localStorage.getItem(FSRS_BAK_KEY)) {
      localStorage.setItem(FSRS_BAK_KEY, oldRaw);
    }
  } catch (e) {}
  const today = fsrsDay();
  const items = {};
  const oldSrs = loadSrs();
  const boxMap = { 0: { d: 5, s: 1 }, 1: { d: 4, s: 3 }, 2: { d: 3, s: 7 } };
  learned.forEach(german => {
    const old = oldSrs[german];
    if (old && boxMap[old.box]) {
      const base = boxMap[old.box];
      const due = window.FSRS ? window.FSRS.dayNum(old.due || "") : today;
      items[fsrsKey(german)] = { d: base.d, s: base.s, due: due, r: old.box, l: 0, m: 2, last: due - Math.round(base.s), p: 0, ld: [] };
    } else {
      items[fsrsKey(german)] = { d: 5.16, s: 3.71, due: today, r: 0, l: 0, m: 1, last: today, p: 0, ld: [] };
    }
  });
  fsrsCache = items;
  fsrsDirty = true;
  flushFsrsSave();
}

function rebuildFsrsForLearned() {
  const state = loadFsrs();
  const today = fsrsDay();
  let changed = false;
  learned.forEach(german => {
    if (!state[fsrsKey(german)]) {
      state[fsrsKey(german)] = { d: 5.16, s: 3.71, due: today, r: 0, l: 0, m: 1, last: today, p: 0, ld: [] };
      changed = true;
    }
  });
  if (changed) scheduleFsrsSave();
}
function maybeConsumeFreeze() {
  try {
    if (typeof loadGems !== "function") return;
    const gems = loadGems();
    if (!gems.freezes || gems.freezes <= 0) return;
    const arr = getActivity();
    if (!arr.length) return;
    const sorted = arr.slice().sort();
    const lastDay = window.FSRS ? window.FSRS.dayNum(sorted[sorted.length - 1]) : 0;
    const today = fsrsDay();
    const gap = today - lastDay;
    if (gap < 2 || gap > 3) return;
    const missed = gap - 1;
    if (gems.freezes < missed) return;
    gems.freezes = gems.freezes - missed;
    if (typeof gems.freeFreezeLeft === "number" && gems.freeFreezeLeft > 0) gems.freeFreezeLeft = Math.max(0, gems.freeFreezeLeft - missed);
    for (let i = 1; i <= missed; i++) {
      const ds = window.FSRS ? window.FSRS.dateStr(lastDay + i) : fmtDate(new Date((lastDay + i) * 86400000));
      arr.push(ds);
    }
    localStorage.setItem(ACTIVITY_KEY, JSON.stringify(arr));
    gems.lastFreezeUsed = fmtDate(new Date());
    if (typeof saveGems === "function") saveGems(gems);
  } catch (e) {}
}
function fmtDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return y + "-" + m + "-" + day;
}
function addDays(dateStr, n) {
  const d = new Date(dateStr + "T12:00:00");
  d.setDate(d.getDate() + n);
  return fmtDate(d);
}
function srsUpdate(word, correct) {
  fsrsGradeWord(word, correct ? 3 : 1, 0);
}
function srsDueWords() {
  const state = loadFsrs();
  const today = fsrsDay();
  const map = wordByGerman();
  return Object.keys(state).filter(k => k.indexOf("w:") === 0 && state[k] && typeof state[k].s === "number" && state[k].due <= today).sort((a, b) => (state[a].due - state[b].due) || ((state[a].last || 0) - (state[b].last || 0))).map(k => map.get(k.slice(2))).filter(w => !!w);
}

const ACTIVITY_KEY = "de-activity-v1";
function getActivity() {
  try {
    const arr = JSON.parse(localStorage.getItem(ACTIVITY_KEY) || "[]");
    return Array.isArray(arr) ? arr : [];
  } catch (e) { return []; }
}
function recordActivity() {
  maybeConsumeFreeze();
  try {
    const today = fmtDate(new Date());
    const arr = getActivity();
    if (arr.indexOf(today) === -1) {
      arr.push(today);
      localStorage.setItem(ACTIVITY_KEY, JSON.stringify(arr));
      if (typeof awardAction === "function") awardAction("streakDay");
    }
  } catch (e) {}
  updateStreakBadge();
}
function getStreak() {
  maybeConsumeFreeze();
  const days = new Set(getActivity());
  let streak = 0;
  const d = new Date();
  if (!days.has(fmtDate(d))) d.setDate(d.getDate() - 1);
  while (days.has(fmtDate(d))) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

const LEARNED_DATES_KEY = "de-learned-dates-v1";
function loadLearnedDates() {
  try {
    const o = JSON.parse(localStorage.getItem(LEARNED_DATES_KEY) || "{}");
    return (o && typeof o === "object") ? o : {};
  } catch (e) { return {}; }
}
function saveLearnedDates(o) {
  try { localStorage.setItem(LEARNED_DATES_KEY, JSON.stringify(o)); } catch (e) {}
}
function learnedTodayCount() {
  const today = fmtDate(new Date());
  const dates = loadLearnedDates();
  return Object.keys(dates).filter(d => dates[d] === today).length;
}

const QUIZ_STATS_KEY = "de-quiz-stats-v1";
function loadQuizStats() {
  try {
    const o = JSON.parse(localStorage.getItem(QUIZ_STATS_KEY) || "{}");
    return (o && typeof o === "object") ? o : {};
  } catch (e) { return {}; }
}
function saveQuizStats(o) {
  try { localStorage.setItem(QUIZ_STATS_KEY, JSON.stringify(o)); } catch (e) {}
}

const LEVELS = [];
for (let i = 1; i <= 10; i++) {
  const loaded = window["LEVEL_" + i];
  if (loaded && Array.isArray(loaded.words)) {
    LEVELS.push(loaded);
  } else {
    LEVELS.push({
      number: i,
      title: "سطح " + i,
      subtitle: "در حال آماده‌سازی",
      color: "gray",
      words: []
    });
  }
}

const LEVEL_EN = {
  1: { cefr: "A1", sub: "Basic and essential vocabulary" },
  2: { cefr: "A2", sub: "Daily life, work, shopping, health and relationships" },
  3: { cefr: "A2/B1", sub: "Work, society, environment, media and communication" },
  4: { cefr: "B1", sub: "Emotions, personality, art, technology, politics and law" },
  5: { cefr: "B1", sub: "History, religion, philosophy, literature, science and idioms" },
  6: { cefr: "B1/B2", sub: "Architecture, agriculture, gardening, cooking, fashion, cinema, real estate and animals" },
  7: { cefr: "B1/B2", sub: "University, internet, technology, wildlife, emergency, cars, hotel and decoration" },
  8: { cefr: "B1/B2", sub: "Aviation, shipping, military, agriculture, nutrition, energy, genetics, AI and public health" },
  9: { cefr: "B2", sub: "Music, opera, dance, theatre, literature, poetry, critique, aesthetics, ethics, theology, mythology, folklore, museum, auction and jewellery" },
  10: { cefr: "B2/C1", sub: "Diplomacy, international organisations, climate, digital economy, consumer law, marketing, accounting, innovation, textiles, civil engineering, gastronomy, sports management, journalism, pharmaceuticals and human resources" }
};
function levelTitle(l) {
  if (settings.lang === "en") {
    const e = LEVEL_EN[l.number] || {};
    return "Level " + (e.cefr || ("L" + l.number)) + " — Book " + num(l.number);
  }
  return l.title;
}
function levelSubtitle(l) {
  if (settings.lang === "en") return (LEVEL_EN[l.number] || {}).sub || "";
  return l.subtitle || "";
}

let activeLevel = null;
let activeCategory = "all";
let selectedCats = new Set();
let learnFilter = "all";
let query = "";
let quiz = null;
let reviewMode = false;
let categoryMode = false;
let sentenceMode = false;

const $ = id => document.getElementById(id);

function escapeHtml(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;
  }
  return a;
}

function distractorNorm(s) {
  return String(s || "").trim().toLowerCase().split(" ").filter(Boolean).join(" ");
}
function distractorLev(a, b) {
  const m = a.length;
  const n = b.length;
  if (Math.abs(m - n) > 2) return 3;
  if (m === 0) return n;
  if (n === 0) return m;
  let prev = [];
  let cur = [];
  for (let j = 0; j <= n; j++) prev.push(j);
  for (let i = 1; i <= m; i++) {
    cur = [i];
    for (let j = 1; j <= n; j++) {
      const cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
      cur.push(Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost));
    }
    prev = cur;
  }
  return prev[n];
}
function distractorPrefixLen(a, b) {
  let k = 0;
  while (k < a.length && k < b.length && a.charAt(k) === b.charAt(k)) k++;
  return k;
}
const DISTRACTOR_STOP = ["the", "and", "for", "with", "from", "that", "this", "your", "you"];
function distractorTokens(s) {
  return distractorNorm(s).split(" ").filter(t => t.length >= 3 && DISTRACTOR_STOP.indexOf(t) === -1);
}
function distractorShared(a, b) {
  const ta = distractorTokens(a);
  const tb = distractorTokens(b);
  let n = 0;
  ta.forEach(t => { if (tb.indexOf(t) !== -1) n++; });
  return n;
}
function distractorScore(correct, w, preferSame) {
  let s = 0;
  if (preferSame && correct.c && w.c === correct.c) s += 3;
  if (preferSame && correct.t && w.t === correct.t) s += 2;
  if (correct.a && w.a === correct.a) s += 1;
  const cd = distractorNorm(correct.d);
  const wd = distractorNorm(w.d);
  if (cd && wd) {
    if (distractorPrefixLen(cd, wd) >= 3) s += 2;
    if (distractorLev(cd, wd) <= 2) s += 2;
    const cf = cd.split(" ")[0];
    const wf = wd.split(" ")[0];
    if (cf.length >= 3 && cf === wf) s += 2;
  }
  if (distractorShared(correct.e, w.e) > 0) s += 2;
  if (distractorShared(correct.f, w.f) > 0) s += 1;
  return s;
}
function distractorIsClose(correct, w) {
  if (correct.c && w.c === correct.c) return true;
  if (correct.t && w.t === correct.t) return true;
  return distractorScore(correct, w, false) >= 2;
}
function pickDistractors(pool, correct, key, count, preferSame) {
  const seen = new Set([key(correct)]);
  const cd = distractorNorm(correct.d);
  const cf = distractorNorm(correct.f);
  const ce = distractorNorm(correct.e);
  const clash = (w) => {
    if (cd && distractorNorm(w.d) === cd) return true;
    if (cf && distractorNorm(w.f) === cf) return true;
    if (ce && distractorNorm(w.e) === ce) return true;
    return false;
  };
  const cands = shuffle((pool || []).filter(w => {
    if (!w || w === correct) return false;
    const k = key(w);
    if (!k || seen.has(k)) return false;
    if (clash(w)) return false;
    return true;
  }));
  cands.sort((a, b) => distractorScore(correct, b, preferSame) - distractorScore(correct, a, preferSame));
  const out = [];
  for (const w of cands) {
    if (out.length >= count) break;
    const k = key(w);
    if (!k || seen.has(k)) continue;
    if (clash(w)) continue;
    seen.add(k);
    out.push(w);
  }
  return out;
}
function sentenceDistractorScore(correct, x) {
  let s = 0;
  s += distractorShared(correct.d, x.d) * 2;
  s += distractorShared(correct.f, x.f);
  const cl = String(correct.d || "").length;
  const xl = String(x.d || "").length;
  if (cl && xl && Math.abs(cl - xl) <= Math.max(4, cl * 0.25)) s += 1;
  return s;
}
function pickSentenceDistractors(items, correct, key, count) {
  const cd = distractorNorm(correct.d);
  const cf = distractorNorm(correct.f);
  const ce = distractorNorm(correct.e);
  const seen = new Set([key(correct)]);
  const cands = shuffle((items || []).filter(x => {
    if (!x || x === correct) return false;
    const k = key(x);
    if (!k || seen.has(k)) return false;
    if (cd && distractorNorm(x.d) === cd) return false;
    if (cf && distractorNorm(x.f) === cf) return false;
    if (ce && distractorNorm(x.e) === ce) return false;
    return true;
  }));
  cands.sort((a, b) => sentenceDistractorScore(correct, b) - sentenceDistractorScore(correct, a));
  const out = [];
  for (const x of cands) {
    if (out.length >= count) break;
    const k = key(x);
    if (!k || seen.has(k)) continue;
    seen.add(k);
    out.push(x);
  }
  return out;
}

let germanVoice = null;
let voicesLoaded = false;
let audioHintShown = false;
let currentAudio = null;
let playTimer = null;
let playSeq = 0;
const PLAY_DELAY_MS = 80;

function audioFileFor(text, rate) {
  const m = window.AUDIO_MANIFEST || {};
  const e = m[text];
  if (!e) return null;
  if (typeof e === "string") return { file: e, slow: false };
  if (rate === 0.5 && e["50"]) return { file: e["50"], slow: true };
  return { file: e.n || null, slow: false };
}

function playAudioFile(text, btn, onFail, rate, article, onDone) {
  const wantRate = rate || 1;
  const resolved = audioFileFor(text, wantRate);
  if (!resolved || !resolved.file || !("Audio" in window)) {
    if (onFail) onFail();
    return false;
  }
  if (article && article !== text) {
    const art = audioFileFor(article, wantRate);
    if (art && art.file && ("Audio" in window)) {
      return playAudioFile(article, btn, () => playAudioFile(text, btn, onFail, wantRate, null, onDone), wantRate, null, () => playAudioFile(text, btn, onFail, wantRate, null, onDone));
    }
  }
  try {
    stopSpeaking();
    const a = new Audio("audio/" + resolved.file);
    a.playbackRate = resolved.slow ? 1 : wantRate;
    currentAudio = a;
    let failed = false;
    const fail = () => {
      if (failed) return;
      failed = true;
      if (btn) btn.classList.remove("speaking");
      if (currentAudio === a) currentAudio = null;
      if (onFail) onFail();
    };
    if (btn) btn.classList.add("speaking");
    a.onended = () => {
      if (btn) btn.classList.remove("speaking");
      if (currentAudio === a) currentAudio = null;
      if (onDone) onDone();
    };
    a.onerror = fail;
    const mySeq = playSeq;
    playTimer = setTimeout(() => {
      playTimer = null;
      if (mySeq !== playSeq || currentAudio !== a) return;
      const p = a.play();
      if (p && p.catch) p.catch(fail);
    }, PLAY_DELAY_MS);
    return true;
  } catch (e) {
    if (onFail) onFail();
    return false;
  }
}

function loadVoices() {
  if (!("speechSynthesis" in window)) return;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return;
  voicesLoaded = true;
  const de = voices.filter(v => (v.lang || "").toLowerCase().indexOf("de") === 0);
  if (de.length === 0) {
    germanVoice = null;
    return;
  }
  const preferred = de.find(v => /google deutsch/i.test(v.name))
    || de.find(v => /katja|anna|conrad|petra|stefan|microsoft/i.test(v.name))
    || de.find(v => (v.lang || "").toLowerCase() === "de-de")
    || de[0];
  germanVoice = preferred;
}

function showAudioHint() {
  if (audioHintShown) return;
  audioHintShown = true;
  const note = $("audioNote");
  if (note) {
    note.textContent = t("audioFailNote");
    note.classList.add("warn");
  }
}

function speakWithVoice(text, btn, rate) {
  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
    showAudioHint();
    return false;
  }
  if (!voicesLoaded) loadVoices();
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "de-DE";
    u.rate = 0.85 * (rate || 1);
    u.pitch = 1;
    if (germanVoice) u.voice = germanVoice;
    if (btn) {
      btn.classList.add("speaking");
      u.onend = () => btn.classList.remove("speaking");
      u.onerror = () => btn.classList.remove("speaking");
    }
    window.speechSynthesis.speak(u);
    return true;
  } catch (e) {
    showAudioHint();
    return false;
  }
}

function speakGerman(text, btn, rate, article) {
  const r = rate || 1;
  if (audioFileFor(text)) {
    return playAudioFile(text, btn, () => speakWithVoice(text, btn, r), r, article);
  }
  return speakWithVoice(text, btn, r);
}

function stopSpeaking() {
  if (playTimer) {
    clearTimeout(playTimer);
    playTimer = null;
  }
  playSeq++;
  if (currentAudio) {
    try { currentAudio.pause(); } catch (e) {}
    currentAudio = null;
  }
  if ("speechSynthesis" in window) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }
  document.querySelectorAll(".audio-btn.speaking").forEach(b => b.classList.remove("speaking"));
}

let feedbackCtx = null;
function feedbackAudioCtx() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!feedbackCtx) feedbackCtx = new AC();
    if (feedbackCtx.state === "suspended") feedbackCtx.resume();
    return feedbackCtx;
  } catch (e) { return null; }
}
function feedbackTone(ctx, freq, start, dur, type, vol) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, ctx.currentTime + start);
  g.gain.setValueAtTime(0.0001, ctx.currentTime + start);
  g.gain.exponentialRampToValueAtTime(vol, ctx.currentTime + start + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + start + dur);
  o.connect(g);
  g.connect(ctx.destination);
  o.start(ctx.currentTime + start);
  o.stop(ctx.currentTime + start + dur + 0.05);
}
let lastFeedbackKind = "";
let lastFeedbackAt = 0;
function playFeedback(kind) {
  if (settings.sound === false) return;
  const now = Date.now();
  if (kind === lastFeedbackKind && now - lastFeedbackAt < 140) return;
  lastFeedbackKind = kind;
  lastFeedbackAt = now;
  const ctx = feedbackAudioCtx();
  if (!ctx) return;
  if (kind === "correct") {
    feedbackTone(ctx, 659.25, 0, 0.14, "sine", 0.14);
    feedbackTone(ctx, 880, 0.09, 0.22, "sine", 0.14);
    feedbackTone(ctx, 1318.5, 0.09, 0.18, "sine", 0.05);
  } else if (kind === "wrong") {
    feedbackTone(ctx, 233.08, 0, 0.18, "triangle", 0.11);
    feedbackTone(ctx, 174.61, 0.09, 0.24, "triangle", 0.11);
  } else if (kind === "flip") {
    feedbackTone(ctx, 1046.5, 0, 0.06, "sine", 0.06);
  } else if (kind === "complete") {
    feedbackTone(ctx, 523.25, 0, 0.14, "sine", 0.13);
    feedbackTone(ctx, 659.25, 0.1, 0.14, "sine", 0.13);
    feedbackTone(ctx, 783.99, 0.2, 0.24, "sine", 0.13);
  } else if (kind === "perfect") {
    feedbackTone(ctx, 523.25, 0, 0.14, "sine", 0.13);
    feedbackTone(ctx, 659.25, 0.1, 0.14, "sine", 0.13);
    feedbackTone(ctx, 783.99, 0.2, 0.14, "sine", 0.13);
    feedbackTone(ctx, 1046.5, 0.3, 0.28, "sine", 0.14);
  }
}
if (typeof window !== "undefined") {
  window.playFeedback = playFeedback;
  window.DeVocPlayFeedback = playFeedback;
}
function scrollDownToFeedback(el, nextEl, force) {
  if (!el || typeof window === "undefined") return;
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior = reduced ? "auto" : "smooth";
  const panel = el.closest ? el.closest(".overlay-panel") : null;
  const run = () => {
    const target = nextEl && !nextEl.hidden && !nextEl.disabled ? nextEl : el;
    const rect = target.getBoundingClientRect();
    const fbRect = el.getBoundingClientRect();
    if (panel && panel.scrollHeight > panel.clientHeight) {
      const top = panel.scrollTop + Math.min(fbRect.top, rect.top) - panel.getBoundingClientRect().top - 16;
      if (force || top > panel.scrollTop) panel.scrollTo({ top: Math.max(0, top), behavior: behavior });
      return;
    }
    const headerH = 88;
    const navH = 96;
    const viewH = window.innerHeight || 0;
    let y = window.scrollY + Math.min(fbRect.top, rect.top) - headerH;
    const bottomY = window.scrollY + rect.bottom - (viewH - navH);
    if (bottomY > y) y = bottomY;
    if (force || y > window.scrollY + 1) window.scrollTo({ top: Math.max(0, y), behavior: behavior });
  };
  if (window.requestAnimationFrame) window.requestAnimationFrame(run);
  else run();
}
function audioButton(text, label, article, extra) {
  return `<span class="audio-group"><button class="audio-btn" type="button" data-say="${escapeHtml(text)}" data-art="${escapeHtml(article || "")}"${extra || ""} aria-label="${escapeHtml(label || (t("playPron") + " " + text))}">${svgIcon("volume")}<span>${t("play")}</span></button><button class="audio-btn slow" type="button" data-say="${escapeHtml(text)}" data-art="${escapeHtml(article || "")}"${extra || ""} data-rate="0.5" aria-label="${t("slowPron")} ${escapeHtml(text)}">${svgIcon("gauge")}<span class="slow-label">${escapeHtml(t("slowPlay")).replace("۰٫۵×", isoLtr("۰٫۵×")).replace("0.5×", isoLtr("0.5×"))}</span></button></span>`;
}

function categoryLabel(cat) {
  if (settings.lang === "en") {
    if (CATEGORY_EN[cat]) return CATEGORY_EN[cat];
    if (CATEGORY_KEY_EN[cat]) return CATEGORY_KEY_EN[cat];
    return cat;
  }
  return CATEGORY_LABELS[cat] || cat;
}
const SENT_CAT_EN = {
  "سلام و احوال‌پرسی": "Greetings",
  "معرفی و آشنایی": "Introductions",
  "خرید": "Shopping",
  "رستوران و کافه": "Restaurant & café",
  "مسیر و جهت": "Directions",
  "مکالمه روزمره": "Everyday conversation",
  "تلفن و پیام": "Phone & messages",
  "سلامتی": "Health",
  "سفر": "Travel",
  "خداحافظی": "Farewells",
  "اداره و مدارک": "Bureaucracy & documents",
  "دکتر و درمان": "Doctor & treatment",
  "کار و شغل": "Work & jobs",
  "حمل‌ونقل عمومی": "Public transport",
  "خانه و همسایه": "Home & neighbours",
  "بانک و پول": "Bank & money"
};
function sentenceCatLabel(cat) {
  if (settings.lang === "en") return SENT_CAT_EN[cat] || cat;
  return cat;
}
function listSep() { return settings.lang === "en" ? ", " : "، "; }

function buildCategoryMenu() {
  const menu = $("catMenu");
  if (!menu) return;
  menu.innerHTML = "";
  const b = document.createElement("button");
  b.type = "button";
  b.className = "cat-menu-btn";
  b.innerHTML = icon("grid") + `<span>${escapeHtml(t("pickerCatTitle"))}</span><span class="cat-count">${allCategoriesCount().toLocaleString(LOCALE())}</span>`;
  b.addEventListener("click", openCategoryPicker);
  menu.appendChild(b);
}
function allCategoriesCount() {
  const seen = new Set();
  LEVELS.forEach(l => l.words.forEach(w => seen.add(w.c)));
  return seen.size;
}

function showCategory(cat) {
  navPush("cat:" + cat, navCurrentRestore());
  syncNavCurrent("cat:" + cat);
  resetViewState();
  closeQuiz();
  todayMode = false;
  categoryMode = true;
  reviewMode = false;
  sentenceMode = false;
  grammarMode = false;
  storyMode = false;
  activeCategory = "all";
  query = "";
  $("searchInput").value = "";
  const pool = [];
  LEVELS.forEach(l => l.words.forEach(w => {
    if (w.c === cat) pool.push(Object.assign({}, w, { _level: l.number }));
  }));
  const label = categoryLabel(cat);
  const byLevel = {};
  pool.forEach(w => { byLevel[w._level] = (byLevel[w._level] || 0) + 1; });
  const breakdown = Object.keys(byLevel).sort((a, b) => a - b)
    .map(n => t("levelWord") + " " + num(parseInt(n, 10)) + ": " + num(byLevel[n])).join(listSep());
  activeLevel = {
    number: 0,
    title: label,
    subtitle: t("wordsCount", { n: num(pool.length) }) + (breakdown ? " — " + breakdown : ""),
    color: "gray",
    words: pool
  };
  document.querySelectorAll(".level-tile").forEach(t => t.classList.remove("active"));
  const qb = $("levelQuizBtn");
  if (qb) {
    qb.textContent = t("catQuiz");
    qb.style.display = "";
  }
  buildChips();
  applyFilters();
  closeSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startCategoryQuiz() {
  if (!categoryMode || !activeLevel) return;
  startQuiz({ id: "cat", title: t("quizCategory", { n: activeLevel.title }), words: activeLevel.words.slice() });
}

function buildSidebar() {
  const container = $("levels");
  if (!container) return;
  container.innerHTML = "";
  LEVELS.forEach(level => {
    const colors = LEVEL_COLORS[level.color] || LEVEL_COLORS.gray;
    const tile = document.createElement("button");
    tile.className = "level-tile";
    tile.dataset.level = level.number;
    tile.style.setProperty("--level-accent", colors.solid);
    tile.style.setProperty("--level-accent-soft", colors.soft);
    tile.style.setProperty("--level-accent-deep", colors.deep || colors.solid);
    const count = level.words.length.toLocaleString(LOCALE());
    const m = levelKnownCount(level.number).pct;
    tile.innerHTML = `
      <div class="level-num">${level.number.toLocaleString(LOCALE())}</div>
      <div class="level-info">
        <div class="level-title">${icon(LEVEL_ICONS[level.number - 1] || "layers", "tile-icon")}<span class="level-title-text">${escapeHtml(levelTitle(level))}</span></div>
        <div class="level-subtitle card-meta">${escapeHtml(levelSubtitle(level))}</div>
        <div class="level-count card-meta">${t("wordsCount", { n: count })}</div>
        <div class="level-mastery"><div class="level-mastery-fill" style="width: ${m}%"></div></div>
        <div class="level-mastery-label">${levelKnownLabel(level.number)}</div>
      </div>
    `;
    tile.addEventListener("click", () => switchLevel(level.number));
    const cb = tile.querySelector(".level-complete-btn");
    if (cb) cb.addEventListener("click", (e) => { e.stopPropagation(); if (typeof EXAM_openCompletion === "function") EXAM_openCompletion(level.number); });
    container.appendChild(tile);
  });
  const total = LEVELS.reduce((sum, l) => sum + l.words.length, 0);
  $("totalCount").textContent = total.toLocaleString(LOCALE());
  buildQuizMenu();
  buildCategoryMenu();
  buildSentenceMenu();
  buildCasualMenu();
  buildGrammarMenu();
  buildDailyLifeMenu();
  initSidebarSections();
  decorateSidebar();
  updateReviewCount();
}

function buildQuizMenu() {
  const menu = $("quizMenu");
  if (!menu) return;
  menu.innerHTML = "";
  const b = document.createElement("button");
  b.type = "button";
  b.className = "quiz-menu-btn quiz-menu-all";
  b.innerHTML = icon("quiz") + "<span>" + escapeHtml(t("pickerQuizTitle")) + "</span>" + `<span class="cat-count">${LEVELS.length.toLocaleString(LOCALE())}</span>`;
  b.addEventListener("click", openQuizPicker);
  menu.appendChild(b);
}

let navStack = [];
let navGuard = false;
function navPush(key, closeFn, dropKeys) {
  if (navGuard) return;
  if (typeof history === "undefined" || !history.pushState) return;
  if (dropKeys) dropKeys.forEach(function (k) { navDrop(k); });
  const top = navStack[navStack.length - 1];
  if (top && top.key === key) return;
  try {
    history.pushState({ devocNav: key }, "");
  } catch (e) {
    return;
  }
  navStack.push({ key: key, close: closeFn });
}
function navDrop(key) {
  if (!key) return;
  for (let i = navStack.length - 1; i >= 0; i--) {
    if (navStack[i].key === key) navStack.splice(i, 1);
  }
}
function navHide(id) {
  return function () {
    const ov = $(id);
    if (ov) ov.hidden = true;
  };
}
function navKeyForOverlay(id) {
  const m = { pickerOverlay: "picker", profileOverlay: "profile", shareOverlay: "share", settingsOverlay: "settings", helpOverlay: "help", tourOverlay: "tour", welcomeOverlay: "welcome", flashOverlay: "flashcards", dictOverlay: "dictation", writeOverlay: "writing", statsOverlay: "stats", calOverlay: "calendar", contactOverlay: "contact", langOverlay: "lang", prodOverlay: "prod" };
  return m[id] || "";
}
function navBackToLevel(n) {
  return function () {
    switchLevel(n || (LEVELS[0] ? LEVELS[0].number : 1));
  };
}
function navBackToGrammarLevel(lvId) {
  return function () { openGrammarLevel(lvId); };
}
function navBackToGrammarChapter(lvId, chId) {
  return function () { openGrammarChapter(lvId, chId); };
}
function navBackToStory(id) {
  return function () { showStory(id); };
}
function navBackToConv(id) {
  return function () { showConversation(id); };
}
function navCurrentRestore() {
  if (homeMode) return function () { openHome(); };
  if (reviewCenterMode) return function () { openReviewCenter(); };
  if (typeof casesMode !== "undefined" && casesMode && typeof openCases === "function") {
    const casesPart = typeof casesPartId === "function" ? casesPartId() : "teach";
    return function () { openCases(casesPart); };
  }
  if (grammarMode && activeGrammar && activeGrammar.ch) return navBackToGrammarChapter(activeGrammar.lv, activeGrammar.ch);
  if (grammarMode && activeGrammar) return navBackToGrammarLevel(activeGrammar.lv);
  if (storyMode && activeStory) return navBackToStory(activeStory.id);
  if (convMode && activeConv) return navBackToConv(activeConv.id);
  if (levelCatsMode && activeLevel && activeLevel.number) return function () { openLevelCats(); };
  if (reviewMode) return function () { showReview(); };
  if (todayMode) return function () { returnToToday(); };
  if (activeLevel && activeLevel.number) return navBackToLevel(activeLevel.number);
  return navBackToLevel(0);
}
window.addEventListener("popstate", function () {
  if (navGuard) return;
  if (!navStack.length) return;
  navGuard = true;
  try {
    const top = navStack.pop();
    if (top && typeof top.close === "function") top.close();
  } finally {
    navGuard = false;
  }
});
function openPicker(title) {
  navPush("picker", closePicker);
  const ov = $("pickerOverlay");
  const body = $("pickerBody");
  if (!ov || !body) return;
  $("pickerTitle").textContent = title;
  body.innerHTML = "";
  ov.hidden = false;
}
function closePicker() {
  navDrop("picker");
  const ov = $("pickerOverlay");
  if (ov) ov.hidden = true;
}
function pickerLtrHtml(text) {
  const parts = String(text == null ? "" : text).split(/([A-Za-z0-9]+(?:[ .,'’\-\/:;()+]*[A-Za-z0-9]+)*)/g);
  let out = "";
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    if (!p) continue;
    if (/^[A-Za-z0-9]/.test(p)) out += "<bdi dir=\"ltr\" class=\"bidi-inline\">" + escapeHtml(p) + "</bdi>";
    else out += escapeHtml(p);
  }
  return out;
}
function pickerOption(label, sub, onPick, iconName) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "picker-option";
  b.innerHTML = (iconName ? icon(iconName, "cat-icon") : "") + `<span class="picker-option-text"><span class="picker-option-label">${pickerLtrHtml(label)}</span>${sub ? `<span class="card-meta picker-option-meta picker-option-sub">${pickerLtrHtml(sub)}</span>` : ""}</span>`;
  b.addEventListener("click", () => { closePicker(); onPick(); });
  return b;
}
function openQuizPicker() {
  openPicker(t("pickerQuizTitle"));
  const body = $("pickerBody");
  const pickedDomains = new Set(["vocab"]);
  recordLastView("quizzes");
  syncNavCurrent("quizzes");
  const pickedLevels = new Set(todayMode ? [todayLevel()] : []);
  const pickedKinds = new Set();
  const pickedGrammarLevels = new Set();
  const pickedDailySubs = new Set();
  const kinds = quizKinds(false);
  const mkGroup = (title) => {
    const wrap = document.createElement("div");
    wrap.className = "picker-group";
    wrap.innerHTML = `<div class="picker-group-title">${escapeHtml(title)}</div>`;
    body.appendChild(wrap);
    return wrap;
  };
  const mkGrid = (wrap) => {
    const g = document.createElement("div");
    g.className = "picker-grid";
    wrap.appendChild(g);
    return g;
  };
  const mkChip = (grid, label, active, onToggle) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "picker-chip" + (active ? " active" : "");
    b.textContent = label;
    b.addEventListener("click", () => { onToggle(b); });
    grid.appendChild(b);
    return b;
  };
  if (typeof pathCurrentUnit === "function") {
    const cur = pathCurrentUnit();
    if (cur) {
      const lg = mkGroup(t("lessonGroup"));
      lg.appendChild(pickerOption(t("lessonCurrentEntry", { a: pathLessonName(cur) }), t("lessonEntryHint"), () => openLessonSection("exam"), "trophy"));
    }
  }
  const domWrap = mkGroup(t("pickerDomain"));
  const domGrid = mkGrid(domWrap);
  let startBtn = null;
  const refreshGroups = () => {
    vocabWrap.style.display = pickedDomains.has("vocab") ? "" : "none";
    gramWrap.style.display = pickedDomains.has("grammar") ? "" : "none";
    dailyWrap.style.display = pickedDomains.has("daily") ? "" : "none";
    storyWrap.style.display = pickedDomains.has("story") ? "" : "none";
    if (startBtn) startBtn.style.display = (pickedDomains.size === 1 && pickedDomains.has("story")) ? "none" : "";
  };
  const domBtns = new Map();
  let vocabStillDefault = true;
  [["vocab", t("domVocab")], ["grammar", t("domGrammar")], ["daily", t("dailyLife")], ["story", t("domStory")]].forEach(([id, label]) => {
    const domBtn = mkChip(domGrid, label, pickedDomains.has(id), (b) => {
      if (id === "vocab") vocabStillDefault = false;
      if (!pickedDomains.has(id) && id === "daily" && vocabStillDefault && pickedDomains.has("vocab") && pickedLevels.size === 0 && pickedKinds.size === 0) {
        pickedDomains.delete("vocab");
        vocabStillDefault = false;
        const vocabBtn = domBtns.get("vocab");
        if (vocabBtn) vocabBtn.classList.remove("active");
      }
      if (pickedDomains.has(id)) pickedDomains.delete(id); else pickedDomains.add(id);
      b.classList.toggle("active", pickedDomains.has(id));
      refreshGroups();
    });
    domBtns.set(id, domBtn);
  });
  const vocabWrap = mkGroup(t("pickerLevelsLabel"));
  const levelGrid = mkGrid(vocabWrap);
  const levelBtns = [];
  LEVELS.forEach(l => {
    const b = mkChip(levelGrid, t("quizLevel", { n: num(l.number) }), pickedLevels.has(l.number), (btn) => {
      if (pickedLevels.has(l.number)) pickedLevels.delete(l.number); else pickedLevels.add(l.number);
      btn.classList.toggle("active", pickedLevels.has(l.number));
      updateSelected();
    });
    b.disabled = l.words.length === 0;
    levelBtns.push([l.number, b]);
  });
  const allBtn = mkChip(levelGrid, t("pickerSelectAll"), false, () => {
    if (pickedLevels.size === LEVELS.length) {
      pickedLevels.clear();
      levelBtns.forEach(([nn, b]) => b.classList.remove("active"));
    } else {
      LEVELS.forEach(l => pickedLevels.add(l.number));
      levelBtns.forEach(([nn, b]) => b.classList.add("active"));
    }
    updateSelected();
  });
  const selLine = document.createElement("div");
  selLine.className = "picker-selected";
  vocabWrap.appendChild(selLine);
  const updateSelected = () => {
    const nn = pickedLevels.size;
    selLine.textContent = nn === 0 ? "" : t("pickerSelectedLevels", { n: num(nn) });
    allBtn.classList.toggle("active", nn === LEVELS.length);
  };
  updateSelected();
  const kindWrap = document.createElement("div");
  kindWrap.className = "picker-group";
  kindWrap.innerHTML = `<div class="picker-group-title">${escapeHtml(t("pickerKindsLabel"))}</div>`;
  vocabWrap.appendChild(kindWrap);
  const kindGrid = mkGrid(kindWrap);
  const mixed = mkChip(kindGrid, t("pickerKindMixed"), true, () => {
    pickedKinds.clear();
    kindGrid.querySelectorAll(".picker-chip").forEach(c => c.classList.remove("active"));
    mixed.classList.add("active");
  });
  kinds.forEach(k => {
    mkChip(kindGrid, quizKindTitle(k), false, (b) => {
      if (pickedKinds.has(k)) pickedKinds.delete(k); else pickedKinds.add(k);
      b.classList.toggle("active", pickedKinds.has(k));
      mixed.classList.toggle("active", pickedKinds.size === 0);
    });
  });
  const gramWrap = mkGroup(t("pickerGrammarLevels"));
  const gramGrid = mkGrid(gramWrap);
  GRAMMAR.levels.forEach(lv => {
    mkChip(gramGrid, lv.code, false, (b) => {
      if (pickedGrammarLevels.has(lv.id)) pickedGrammarLevels.delete(lv.id); else pickedGrammarLevels.add(lv.id);
      b.classList.toggle("active", pickedGrammarLevels.has(lv.id));
    });
  });
  const dailyWrap = mkGroup(t("pickerDailySub"));
  const dailyGrid = mkGrid(dailyWrap);
  [["all", t("dailyAll")], ["colloquial", t("dailyColloquial")], ["casual", t("dailyCasual")], ["swear", t("dailySwear")], ["catch", t("dailyCatch")]].forEach(([id, label]) => {
    mkChip(dailyGrid, label, false, (b) => {
      if (id === "all") {
        pickedDailySubs.clear();
        dailyGrid.querySelectorAll(".picker-chip").forEach(c => c.classList.remove("active"));
        b.classList.add("active");
        return;
      }
      if (pickedDailySubs.has(id)) pickedDailySubs.delete(id); else pickedDailySubs.add(id);
      b.classList.toggle("active", pickedDailySubs.has(id));
      dailyGrid.querySelectorAll(".picker-chip").forEach(c => { if (c.textContent === t("dailyAll")) c.classList.remove("active"); });
    });
  });
  const storyWrap = mkGroup(t("storyPickTitle"));
  const storyLevelGrid = mkGrid(storyWrap);
  const storyList = document.createElement("div");
  storyList.className = "picker-list";
  storyWrap.appendChild(storyList);
  let pickedStoryLevel = "A1";
  const storyLevelBtns = [];
  const renderStoryList = () => {
    storyList.innerHTML = "";
    STORIES.filter(st => st.level === pickedStoryLevel).forEach(st => {
      storyList.appendChild(pickerOption(settings.lang === "en" ? st.title_en : st.title_fa, settings.lang === "en" ? st.topic_en : st.topic_fa, () => startStoryQuiz(st), "book"));
    });
  };
  ["A1", "A2", "B1", "B2", "C1"].forEach(lv => {
    const b = mkChip(storyLevelGrid, lv, lv === pickedStoryLevel, () => {
      pickedStoryLevel = lv;
      storyLevelBtns.forEach(([id, x]) => x.classList.toggle("active", id === lv));
      renderStoryList();
    });
    storyLevelBtns.push([lv, b]);
  });
  renderStoryList();
  refreshGroups();
  const placeBtn = document.createElement("button");
  placeBtn.type = "button";
  placeBtn.className = "quiz-btn picker-placement";
  placeBtn.textContent = t("convPlacement");
  placeBtn.addEventListener("click", () => { closePicker(); openPlacement(); });
  body.appendChild(placeBtn);
  const start = document.createElement("button");
  start.type = "button";
  start.className = "quiz-btn picker-start";
  start.innerHTML = icon("sparkles", "nav-icon btn-icon") + "<span>" + escapeHtml(t("pickerStart")) + "</span>";
  startBtn = start;
  start.addEventListener("click", () => {
    const hasVocab = pickedDomains.has("vocab");
    const hasGrammar = pickedDomains.has("grammar");
    const hasDaily = pickedDomains.has("daily");
    const kindsArg = pickedKinds.size ? Array.from(pickedKinds) : undefined;
    if (pickedDomains.has("story") && !hasVocab && !hasGrammar && !hasDaily) return;
    closePicker();
    if (!hasVocab && !hasGrammar && !hasDaily) { startQuiz(1, kindsArg); return; }
    const pool = { id: "", title: "", words: [], questions: [] };
    const levels = Array.from(pickedLevels).sort((a, b) => a - b);
    if (hasVocab) {
      const useLevels = levels.length ? levels : LEVELS.map(l => l.number);
      useLevels.forEach(nn => { const l = LEVELS.find(x => x.number === nn); if (l) l.words.forEach(w => pool.words.push(w)); });
    }
    if (hasGrammar) pool.questions = pool.questions.concat(grammarQuestionsFor(pickedGrammarLevels.size ? Array.from(pickedGrammarLevels) : null));
    if (hasDaily) pool.questions = pool.questions.concat(dailyQuestionsFor(pickedDailySubs.size ? Array.from(pickedDailySubs) : null));
    if (hasVocab && !hasGrammar && !hasDaily) {
      if (levels.length === 0) { startQuiz(1, kindsArg); return; }
      if (levels.length === LEVELS.length) { startQuiz("all", kindsArg); return; }
      if (levels.length === 1) { startQuiz(levels[0], kindsArg); return; }
      pool.id = "multi-" + levels.join("-");
      pool.title = t("quizMulti", { n: levels.map(nn => num(nn)).join("، ") });
    } else if (!hasVocab && hasGrammar && !hasDaily) {
      pool.id = "grammar-" + (pickedGrammarLevels.size ? Array.from(pickedGrammarLevels).join("-") : "all");
      pool.title = t("quizGrammar");
    } else if (!hasVocab && !hasGrammar && hasDaily) {
      pool.id = "daily-" + (pickedDailySubs.size ? Array.from(pickedDailySubs).join("-") : "all");
      pool.title = t("quizDaily");
    } else {
      pool.id = "mixed-" + ["vocab", "grammar", "daily"].filter(d => pickedDomains.has(d)).join("-");
      pool.title = t("quizMixed");
    }
    startQuiz(pool, kindsArg);
  });
  body.appendChild(start);
  refreshGroups();
}
function openCategoryPicker() {
  openPicker(t("pickerCatTitle"));
  const body = $("pickerBody");
  const counts = new Map();
  LEVELS.forEach(l => l.words.forEach(w => { counts.set(w.c, (counts.get(w.c) || 0) + 1); }));
  const cats = Array.from(counts.keys()).sort((a, b) => categoryLabel(a).localeCompare(categoryLabel(b), LOCALE()));
  recordLastView("categories");
  syncNavCurrent("categories");
  const searchWrap = document.createElement("div");
  searchWrap.className = "search-wrap search-field picker-search-wrap";
  searchWrap.innerHTML = searchIconHtml();
  const search = document.createElement("input");
  search.type = "search";
  search.className = "picker-search search-input";
  search.placeholder = t("pickerCatSearch");
  search.setAttribute("aria-label", t("pickerCatSearch"));
  search.setAttribute("autocomplete", "off");
  search.setAttribute("autocorrect", "off");
  search.setAttribute("autocapitalize", "off");
  search.setAttribute("spellcheck", "false");
  search.setAttribute("inputmode", "search");
  search.setAttribute("enterkeyhint", "search");
  searchWrap.appendChild(search);
  body.appendChild(searchWrap);
  const list = document.createElement("div");
  list.className = "picker-list";
  body.appendChild(list);
  const renderList = (q) => {
    list.innerHTML = "";
    const qq = (q || "").trim().toLowerCase();
    const filtered = cats.filter(c => {
      if (!qq) return true;
      return categoryLabel(c).toLowerCase().includes(qq) || String(c).toLowerCase().includes(qq);
    });
    if (filtered.length === 0) {
      const em = document.createElement("div");
      em.className = "picker-empty";
      em.textContent = t("pickerNoResult");
      list.appendChild(em);
      return;
    }
    filtered.forEach(cat => {
      list.appendChild(pickerOption(categoryLabel(cat), t("wordsCount", { n: num(counts.get(cat)) }), () => showCategory(cat), categoryIcon(cat)));
    });
  };
  search.addEventListener("input", () => renderList(search.value));
  renderList("");
}
function openReviewPicker() {
  openPicker(t("pickerReviewTitle"));
  syncNavCurrent("reviewcenter");
  const body = $("pickerBody");
  const n = learned.size;
  const due = srsDueWords().length;
  recordLastView("review");
  const info = document.createElement("div");
  info.className = "picker-info";
  info.innerHTML = `<div>${t("learnedCount", { n: num(n) })}</div><div>${due === 0 ? t("noDueToday") : t("dueToday", { n: num(due) })}</div>`;
  body.appendChild(info);
  const list = document.createElement("div");
  list.className = "picker-list";
  list.appendChild(pickerOption(t("reviewViewBtn"), "", showReview, "review"));
  list.appendChild(pickerOption(t("reviewQuizBtn"), "", startReviewQuiz, "quiz"));
  if (due > 0) list.appendChild(pickerOption(t("dueBtn"), "", startDueQuiz, "clock"));
  body.appendChild(list);
}
function openSentencePicker() {
  openPicker(t("pickerSentTitle"));
  syncNavCurrent("dailylife");
  const body = $("pickerBody");
  const counts = new Map();
  SENTENCES.forEach(s => counts.set(s.c, (counts.get(s.c) || 0) + 1));
  const cats = Array.from(counts.keys()).sort((a, b) => sentenceCatLabel(a).localeCompare(sentenceCatLabel(b), LOCALE()));
  const list = document.createElement("div");
  list.className = "picker-list";
  list.appendChild(pickerOption(t("allSentences"), t("wordsCount", { n: num(SENTENCES.length) }), () => showSentences("all"), "chat"));
  recordLastView("sentences");
  cats.forEach(cat => {
    list.appendChild(pickerOption(sentenceCatLabel(cat), t("wordsCount", { n: num(counts.get(cat)) }), () => showSentences(cat), sentIcon(cat)));
  });
  body.appendChild(list);
}


const GRAMMAR_AUDIO_TEXT = {
  "chapter g01 q0": "ich",
  "chapter g01 q1": "Straße",
  "chapter g01 q3": "verstehen",
  "chapter g01 q4": "Freund",
  "chapter g01 q5": "schön",
  "chapter g01 q6": "aufstehen",
  "chapter g01 q7": "Mädchen",
  "chapter g01 q9": "Information",
  "chapter g02 q0": "Mädchen",
  "chapter g02 q10": "die Tischlampe",
  "chapter g12 q5": "Du musst nicht kommen",
  "chapter g16 q9": "Ich bin stolz auf dich",
  "chapter g17 q2": "nie",
  "chapter g21 q9": "Die Tür ist geschlossen",
  "chapter g30 q1": "Es ist halb vier",
  "chapter g30 q9": "halb sieben",
  "chapter g31 q3": "Arbeitsplatz",
  "chapter g31 q4": "zum Beispiel",
  "chapter g33 q1": "ein geöffnetes Fenster",
  "chapter g33 q3": "die gelernten Wörter",
  "chapter g33 q6": "der zu lesende Text",
  "chapter g33 q8": "die Vereinigten Staaten",
  "chapter g34 q1": "das gestern gekaufte Buch",
  "chapter g34 q3": "die von mir geschriebenen Briefe",
  "chapter g34 q5": "der für uns wichtige Termin",
  "chapter g34 q6": "die in der Schule gelernten Wörter",
  "chapter g35 q1": "eine Entscheidung treffen",
  "chapter g35 q3": "zur Verfügung stehen",
  "chapter g35 q4": "einen Antrag stellen",
  "chapter g35 q7": "eine Prüfung ablegen",
  "chapter g35 q9": "einen Vertrag abschließen",
  "chapter g36 q0": "in Kraft treten",
  "chapter g36 q2": "in Erfüllung gehen",
  "chapter g36 q6": "in Frage stellen",
  "chapter g36 q7": "Ich möchte das zur Sprache bringen",
  "chapter g36 q9": "Funktionsverbgefüge",
  "chapter g37 q5": "Komm doch mit!",
  "chapter g37 q8": "Geld",
  "chapter g38 q8": "Je mehr du übst, desto besser wirst du.",
  "chapter g39 q1": "obwohl",
  "chapter g40 q15": "ein lachendes Kind",
  "chapter g40 q16": "der in Berlin lebende Mann",
  "review a11 q4": "ich",
  "review a12 q6": "wessen",
  "review b22 q8": "das Lesen",
  "review c11 q1": "das gestern gekaufte Buch",
  "review c11 q3": "in Kraft treten",
  "review c11 q5": "ein geöffnetes Fenster",
  "review c11 q6": "eine Entscheidung treffen",
  "review c11 q9": "zur Verfügung stehen"
};
function grammarAudioText(q, lv, ch) {
  const qi = ch ? ch.quiz.indexOf(q) : lv.review.indexOf(q);
  const ref = (ch ? "chapter " + ch.id : "review " + lv.id) + " q" + qi;
  return GRAMMAR_AUDIO_TEXT[ref] || "";
}
function grammarQuestion(q, lv, ch) {
  const en = settings.lang === "en";
  const prompt = en ? (q.qe || q.q) : q.q;
  const opts = en ? (q.oe || q.o) : q.o;
  const order = shuffle(opts.map((_, i) => i));
  const dir = isFaText(opts[0]) ? "rtl" : "ltr";
  const faCorrect = q.o[q.a];
  const germanAns = isFaText(faCorrect) ? grammarAudioText(q, lv, ch) : faCorrect;
  const sub = ch ? (en ? ch.title_en : ch.title_fa) : (en ? lv.title_en : lv.title_fa);
  const explain = en
    ? "Correct answer: «" + (q.oe ? q.oe[q.a] : q.o[q.a]) + "»"
    : "پاسخ صحیح: «" + q.o[q.a] + "»";
  return {
    kind: "grammar",
    prompt: prompt,
    promptDir: en ? "ltr" : "rtl",
    sub: sub,
    options: order.map(i => opts[i]),
    optionsDir: dir,
    correctIndex: order.indexOf(q.a),
    explain: explain,
    explain_fa: q.explain_fa,
    explain_en: q.explain_en,
    word: { d: germanAns, a: "", f: en ? (q.oe ? q.oe[q.a] : "") : q.o[q.a], e: q.oe ? q.oe[q.a] : "", t: "", i: "", fp: "" },
    promptAudio: false,
    chosen: null
  };
}
function grammarQuestionsFor(levelIds) {
  const qs = [];
  GRAMMAR.levels.forEach(lv => {
    if (levelIds && levelIds.length && levelIds.indexOf(lv.id) === -1) return;
    lv.chapters.forEach(ch => ch.quiz.forEach(q => qs.push(grammarQuestion(q, lv, ch))));
    lv.review.forEach(q => qs.push(grammarQuestion(q, lv, null)));
  });
  return qs;
}
function grammarQuestionsForChapter(lvId, chId) {
  const lv = GRAMMAR.levels.find(l => l.id === lvId);
  if (!lv) return [];
  const ch = lv.chapters.find(c => c.id === chId);
  if (!ch) return [];
  return ch.quiz.map(q => grammarQuestion(q, lv, ch));
}
function grammarReviewQuestions(lvId) {
  const lv = GRAMMAR.levels.find(l => l.id === lvId);
  if (!lv) return [];
  return lv.review.map(q => grammarQuestion(q, lv, null));
}
function storyQuestion(q, story) {
  const en = settings.lang === "en";
  const prompt = en ? (q.qe || q.q) : q.q;
  const correct = q.o[q.a];
  const explain = en
    ? "Correct answer: «" + correct + "» — «" + q.oe[q.a] + "»"
    : "پاسخ صحیح: «" + correct + "» — «" + q.oe[q.a] + "»";
  const order = shuffle(q.o.map((_, i) => i));
  return {
    kind: "story",
    prompt: prompt,
    promptDir: en ? "ltr" : "rtl",
    sub: en ? story.title_en : story.title_fa,
    options: order.map(i => q.o[i]),
    optionsDir: "ltr",
    correctIndex: order.indexOf(q.a),
    explain: explain,
    explain_fa: q.explain_fa,
    explain_en: q.explain_en,
    word: { d: correct, a: "", f: q.oe[q.a], e: q.oe[q.a], t: "", i: "", fp: "" },
    promptAudio: false,
    chosen: null
  };
}
function dailyQuestionsFor(subs) {
  const items = [];
  const want = subs && subs.length ? subs : ["colloquial", "casual", "swear", "catch"];
  if (want.indexOf("colloquial") !== -1) SENTENCES.forEach(x => items.push({ d: x.d, f: x.f, e: x.e }));
  if (want.indexOf("casual") !== -1) CASUAL_SENTENCES.forEach(x => items.push({ d: x.d, f: x.f, e: x.e }));
  if (want.indexOf("swear") !== -1) SWEAR_WORDS.forEach(x => items.push({ d: x.d, f: x.f, e: x.e }));
  if (want.indexOf("catch") !== -1) CATCHPHRASES.forEach(x => items.push({ d: x.d, f: x.f, e: x.e }));
  const qs = [];
  shuffle(items).slice(0, 60).forEach((it, idx) => {
    const de2fa = idx % 2 === 0;
    let prompt, options, correctIndex, promptDir, optionsDir, promptAudio;
    if (de2fa) {
      prompt = it.d; promptDir = "ltr";
      const ds = pickSentenceDistractors(items, it, x => x.f, 3);
      const opts = shuffle([it].concat(ds)).map(x => x.f);
      options = opts; correctIndex = opts.indexOf(it.f); optionsDir = "rtl"; promptAudio = true;
    } else {
      prompt = it.f; promptDir = "rtl";
      const ds = pickSentenceDistractors(items, it, x => x.d, 3);
      const opts = shuffle([it].concat(ds)).map(x => x.d);
      options = opts; correctIndex = opts.indexOf(it.d); optionsDir = "ltr"; promptAudio = false;
    }
    const explain = settings.lang === "en"
      ? "Correct answer: «" + it.d + "» — «" + it.e + "»"
      : "پاسخ صحیح: «" + it.d + "» — «" + it.f + "» (" + it.e + ")";
    qs.push({ kind: "daily", prompt: prompt, promptDir: promptDir, sub: "", options: options, optionsDir: optionsDir, correctIndex: correctIndex, explain: explain, word: { d: it.d, a: "", f: it.f, e: it.e, t: "", i: "", fp: "" }, promptAudio: promptAudio, chosen: null });
  });
  return qs;
}
function openStoryPicker() {
  openPicker(t("storyPickTitle"));
  syncNavCurrent("stories");
  const body = $("pickerBody");
  const list = document.createElement("div");
  recordLastView("stories");
  list.className = "picker-list";
  if (typeof pathCurrentUnit === "function") {
    const cur = pathCurrentUnit();
    if (cur) {
      const group = document.createElement("div");
      group.className = "picker-group";
      group.innerHTML = `<div class="picker-group-title">${escapeHtml(t("lessonGroup"))}</div>`;
      const inner = document.createElement("div");
      inner.className = "picker-list";
      inner.appendChild(pickerOption(t("lessonCurrentEntry", { a: pathLessonName(cur) }), t("lessonEntryHint"), () => openLessonSection("reading"), "book"));
      group.appendChild(inner);
      list.appendChild(group);
    }
  }
  ["A1", "A2", "B1", "B2", "C1"].forEach(lv => {
    const group = document.createElement("div");
    group.className = "picker-group";
    group.innerHTML = `<div class="picker-group-title">${lv}</div>`;
    const inner = document.createElement("div");
    inner.className = "picker-list";
    STORIES.filter(st => st.level === lv).forEach(st => {
      inner.appendChild(pickerOption(settings.lang === "en" ? st.title_en : st.title_fa, (settings.lang === "en" ? st.topic_en : st.topic_fa) + " · " + num(st.lines.length) + " " + t("convLines"), () => showStory(st.id), "book"));
    });
    group.appendChild(inner);
    list.appendChild(group);
  });
  body.appendChild(list);
}
function storyLineHtml(line) {
  const tags = line.tags || {};
  return line.d.split(/(\s+)/).map(tok => {
    const key = tok.replace(/[.,!?؟«»"“”'’]/g, "");
    const pos = tags[tok] || tags[key];
    if (!pos) return escapeHtml(tok);
    const color = POS_COLORS[pos] || "#64748b";
    return `<span class="story-word" style="color: ${color}" title="${escapeHtml(posLabel(pos))}">${escapeHtml(tok)}</span>`;
  }).join("");
}
function storyHtml(story) {
  const en = settings.lang === "en";
  const topic = en ? story.topic_en : story.topic_fa;
  const legend = ["noun", "verb", "adj", "adv", "prep", "pron", "art"].map(p =>
    `<span class="story-legend-item"><span class="story-legend-dot" style="background: ${POS_COLORS[p]}"></span>${posLabel(p)}</span>`).join("");
  const lines = story.lines.map(line => `
    <div class="story-line">
      <div class="story-line-head">
        <span class="story-speaker">${escapeHtml(line.sp)}</span>
        ${audioButton(line.d, undefined, "")}
      </div>
      <div class="story-line-de" dir="ltr">${storyLineHtml(line)}</div>
      <div class="story-line-fa">${escapeHtml(line.f)}</div>
      <div class="story-line-en" dir="ltr">${escapeHtml(line.e)}</div>
    </div>`).join("");
  return `
  <div class="story-view">
    <div class="story-meta card-meta"><span class="card-meta-item">${escapeHtml(topic)}</span><span class="card-meta-sep" aria-hidden="true">·</span><span class="card-meta-item"><bdi dir="ltr">${escapeHtml(story.level)}</bdi></span><span class="card-meta-sep" aria-hidden="true">·</span><span class="card-meta-item">${escapeHtml(num(story.lines.length) + " " + t("convLines"))}</span></div>
    <div class="story-actions">
      <button class="quiz-btn" type="button" id="storyPlayAllBtn">${t("playAll")}</button>
    </div>
    <div class="story-legend"><div class="story-legend-title">${t("storyColorsTitle")}</div>${legend}</div>
    <div class="story-lines">${lines}</div>
    <div class="story-ready">
      <div class="story-ready-title">${t("storyReadyTitle")}</div>
      <button class="quiz-btn" type="button" id="storyReadyBtn">${t("storyReady")}</button>
    </div>
    <button class="quiz-close" type="button" id="storyBackBtn">${t("storyBack")}</button>
  </div>`;
}
function showStory(id) {
  const storyFromToday = todayMode;
  navPush("story:" + id, navCurrentRestore());
  resetViewState();
  recordActivity();
  const story = STORIES.find(x => x.id === id);
  if (!story) return;
  closeQuiz();
  todayMode = false;
  convMode = false;
  storyMode = true;
  grammarMode = false;
  sentenceMode = false;
  reviewMode = false;
  categoryMode = false;
  activeStory = story;
  activeLevel = { number: 0, title: settings.lang === "en" ? story.title_en : story.title_fa, subtitle: (settings.lang === "en" ? story.topic_en : story.topic_fa) + " — " + story.level, color: "gray", words: [] };
  document.querySelectorAll(".level-tile").forEach(x => x.classList.remove("active"));
  const qb = $("levelQuizBtn");
  if (qb) qb.style.display = "none";
  const toolbar = document.querySelector(".toolbar");
  if (toolbar) toolbar.style.display = "none";
  const tools = $("levelTools");
  if (tools) tools.style.display = "none";
  const empty = $("empty");
  if (empty) empty.style.display = "none";
  const grid = $("grid");
  if (grid) grid.style.display = "";
  grid.innerHTML = storyHtml(story);
  const ready = $("storyReadyBtn");
  if (ready) ready.addEventListener("click", () => startStoryQuiz(story));
  const back = $("storyBackBtn");
  if (back) back.addEventListener("click", () => { if (storyFromToday) returnToToday(); else openStoryPicker(); });
  syncNavCurrent(storyFromToday ? "today" : "stories");
  const playAll = $("storyPlayAllBtn");
  if (playAll) playAll.addEventListener("click", () => playStoryLines(story, 0));
  closeSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function playStoryLines(story, i) {
  if (!story || i >= story.lines.length) return;
  const line = story.lines[i];
  playAudioFile(line.d, null, () => playStoryLines(story, i + 1), 1, null, () => playStoryLines(story, i + 1));
}
function startStoryQuiz(story) {
  const qs = story.questions.map(q => storyQuestion(q, story));
  startQuiz({ id: "story-" + story.id, title: t("quizStory") + " — " + (settings.lang === "en" ? story.title_en : story.title_fa), questions: qs });
}
function convTitle(c) { return settings.lang === "en" ? c.title_en : c.title_fa; }
const CONV_TOPIC_LABELS = {
  intro: { fa: "آشنایی", en: "Getting to know each other" },
  greet: { fa: "سلام و احوال‌پرسی", en: "Greetings" },
  cafe: { fa: "کافه", en: "At the café" },
  bakery: { fa: "نانوایی", en: "At the bakery" },
  shop: { fa: "خرید", en: "Shopping" },
  directions: { fa: "مسیر و جهت", en: "Directions" },
  weather: { fa: "آب‌وهوا", en: "Weather" },
  goodbye: { fa: "خداحافظی", en: "Saying goodbye" },
  restaurant: { fa: "رستوران", en: "At the restaurant" },
  clothes: { fa: "لباس", en: "Clothes" },
  weekend: { fa: "آخر هفته", en: "Weekend" },
  help: { fa: "کمک خواستن", en: "Asking for help" },
  apology: { fa: "عذرخواهی", en: "Apologizing" },
  doctor: { fa: "دکتر", en: "At the doctor" },
  pharmacy: { fa: "داروخانه", en: "At the pharmacy" },
  hotel: { fa: "هتل", en: "At the hotel" },
  phone: { fa: "تلفن", en: "On the phone" },
  birthday: { fa: "تولد", en: "Birthday" },
  party: { fa: "مهمانی", en: "Party" },
  "film-music": { fa: "فیلم و موسیقی", en: "Film and music" },
  "opinion-debate": { fa: "بحث و تبادل نظر", en: "Discussion and debate" },
  complaint: { fa: "شکایت", en: "Complaint" },
  "gym-sport": { fa: "باشگاه و ورزش", en: "Gym and sport" },
  "office-bank": { fa: "اداره و بانک", en: "Office and bank" },
  "future-wishes": { fa: "آینده و آرزوها", en: "Future and wishes" },
  meeting: { fa: "جلسه", en: "Meeting" },
  "job-interview": { fa: "مصاحبه شغلی", en: "Job interview" },
  "interview-followup": { fa: "پیگیری مصاحبه", en: "Interview follow-up" },
  news: { fa: "اخبار", en: "News" },
  "hotel-complaint": { fa: "شکایت از هتل", en: "Hotel complaint" },
  debate: { fa: "مناظره", en: "Debate" },
  negotiation: { fa: "مذاکره", en: "Negotiation" },
  irony: { fa: "طنز و کنایه", en: "Irony" },
  academic: { fa: "دانشگاهی", en: "Academic" },
  "complaint-call": { fa: "تماس شکایت", en: "Complaint call" },
  controversy: { fa: "موضوع جنجالی", en: "Controversial topic" },
  presentation: { fa: "ارائه", en: "Presentation" },
  proscons: { fa: "موافقان و مخالفان", en: "Pros and cons" },
  chart: { fa: "نمودار", en: "Charts and data" },
  interview: { fa: "مصاحبه", en: "Interview" },
  seminar: { fa: "سمینار", en: "Seminar" },
  media: { fa: "رسانه", en: "Media" },
  technology: { fa: "فناوری", en: "Technology" },
  "greet-first": { fa: "سلام و آشنایی اول", en: "First greetings" },
  "intro-self": { fa: "معرفی خود", en: "Introducing yourself" },
  "directions-bakery": { fa: "آدرس پرسیدن", en: "Asking for directions" },
  "coffee-order": { fa: "سفارش قهوه", en: "Ordering coffee" },
  "train-ticket": { fa: "بلیت قطار", en: "Train tickets" },
  checkout: { fa: "صندوق", en: "At the checkout" },
  "appointment-phone": { fa: "وقت گرفتن تلفنی", en: "Making an appointment by phone" },
  neighbour: { fa: "همسایه", en: "With a neighbour" },
  return_shop: { fa: "پس دادن کالا", en: "Returning an item" },
  help_colleague: { fa: "کمک همکار", en: "Help from a colleague" },
  landlord: { fa: "صاحبخانه", en: "Landlord" },
  weekend_trip: { fa: "سفر آخر هفته", en: "Weekend trip" },
  job_interview: { fa: "مصاحبه شغلی", en: "Job interview" },
  "news_debate": { fa: "بحث درباره خبر", en: "Debating the news" },
  "train_delay": { fa: "تأخیر قطار", en: "Train delays" },
  buergeramt: { fa: "اداره شهروندان", en: "At the Bürgeramt" },
  "post-office": { fa: "اداره پست", en: "At the post office" },
  "bus-tram": { fa: "اتوبوس و تراموا", en: "Bus and tram" },
  flatshare: { fa: "خانهٔ اشتراکی", en: "Flatshare" },
  "health-insurance": { fa: "بیمهٔ درمانی", en: "Health insurance" },
  "housing-repair": { fa: "تعمیر خانه", en: "Housing repair" },
  "school-enrolment": { fa: "ثبت‌نام مدرسه", en: "School enrolment" },
  emergency: { fa: "شرایط اضطراری", en: "Emergency" },
  "sick-note": { fa: "گواهی بیماری", en: "Sick note" },
  "flat-viewing": { fa: "بازدید آپارتمان", en: "Viewing a flat" },
  "bank-account": { fa: "حساب بانکی", en: "Bank account" },
  "appointment-formal": { fa: "قرار رسمی", en: "Formal appointment" },
  "rental-contract": { fa: "قرارداد اجاره", en: "Rental contract" },
  "employment-contract": { fa: "قرارداد کاری", en: "Employment contract" },
  "insurance-claim": { fa: "خسارت بیمه", en: "Insurance claim" },
  "register-du-sie": { fa: "سطح گفتار", en: "Register: du or Sie" },
  "formal-letter": { fa: "نامهٔ رسمی", en: "Formal letter" },
  "rent-increase": { fa: "افزایش اجاره", en: "Rent increase" },
  "integration-debate": { fa: "بحث ادغام", en: "Integration debate" },
};
function convTopicLabel(topic) {
  const e = CONV_TOPIC_LABELS[topic];
  if (e) return settings.lang === "en" ? e.en : e.fa;
  return settings.lang === "en" ? "Conversation" : "مکالمه";
}
function convLessonText(c) { return settings.lang === "en" ? c.lesson_en : c.lesson_fa; }
function convChoiceCount(c) { return c.steps.filter(s => s.choice).length; }

function openConvPicker() {
  openPicker(t("convTitle"));
  const body = $("pickerBody");
  const done = loadConvDone();
  recordLastView("conv");
  syncNavCurrent("conv");
  const list = document.createElement("div");
  list.className = "picker-list";
  if (typeof pathUnitsAll === "function" && typeof pathConvForUnit === "function") {
    const cur = pathCurrentUnit();
    if (cur) {
      const group = document.createElement("div");
      group.className = "picker-group";
      group.innerHTML = `<div class="picker-group-title">${escapeHtml(t("lessonGroup"))}</div>`;
      const inner = document.createElement("div");
      inner.className = "picker-list";
      pathUnitsAll().filter(u => u.index <= cur.index).slice(-10).reverse().forEach(u => {
        const c = pathConvForUnit(u);
        if (c) inner.appendChild(pickerOption(pathLessonName(u), t("lessonEntryHint"), () => showConversation(c.id, u), "chat"));
      });
      group.appendChild(inner);
      list.appendChild(group);
    }
  }
  CONV_BANDS.forEach(lv => {
    const group = document.createElement("div");
    group.className = "picker-group";
    group.innerHTML = `<div class="picker-group-title">${convLevelLabel(lv)}</div>`;
    const inner = document.createElement("div");
    inner.className = "picker-list";
    CONVERSATIONS.filter(c => c.level === lv).forEach(c => {
      const d = done[c.id];
      const sub = convTopicLabel(c.topic) + " · " + num(c.steps.length) + " " + t("convLines") + (d ? " · ✓ " + t("convOf", { a: num(d.correct), b: num(d.total) }) : "");
      inner.appendChild(pickerOption(convTitle(c), sub, () => showConversation(c.id), "chat"));
    });
    group.appendChild(inner);
    list.appendChild(group);
  });
  body.appendChild(list);
}

function convBubbleHtml(line, stepIdx, mark, correctionLabel) {
  const sp = line.sp;
  const name = sp === "amir" ? "Amir" : "Lara";
  const st = convState;
  const masked = !!(st && st.shadow && !st.revealed[stepIdx] && !mark);
  return `<div class="conv-bubble conv-${sp}${mark ? " conv-" + mark : ""}" data-step="${stepIdx}">
    <div class="conv-bubble-head">
      <span class="conv-avatar conv-avatar-${sp}">${escapeHtml(name.charAt(0))}</span>
      <span class="conv-name">${name}</span>
      ${mark === "correct" ? `<span class="conv-mark conv-mark-ok" aria-hidden="true">${svgIcon("check")}</span>` : ""}
      ${mark === "wrong" ? `<span class="conv-mark conv-mark-bad" aria-hidden="true">${svgIcon("x")}</span>` : ""}
    </div>
    ${correctionLabel ? `<div class="conv-correction-label">${escapeHtml(correctionLabel)}</div>` : ""}
    <div class="conv-de grammar-forms" dir="ltr">${masked ? `<span class="conv-masked">• • •</span>` : escapeHtml(line.d)}</div>
    <div class="conv-fa grammar-explain" dir="rtl">${escapeHtml(line.f)}</div>
    <div class="conv-en grammar-explain" dir="ltr">${escapeHtml(line.e)}</div>
    ${line.i || line.fp ? `<div class="conv-ipa"${masked ? " hidden" : ""} dir="ltr">${escapeHtml(line.i || "")}${line.i && line.fp ? " · " : ""}${escapeHtml(line.fp || "")}</div>` : ""}
    ${masked ? `<div class="conv-shadow-actions"><button class="quiz-btn conv-shadow-play" type="button" data-step="${stepIdx}">${t("convShadowListen")}</button></div>` : (st && st.conv && st.conv.generated && !(typeof audioFileFor === "function" && audioFileFor(convKey(sp, line.d))) ? "" : `<div class="conv-audio">${convAudioButton(line.d, sp)}</div>`)}
    ${masked ? `<div class="conv-rate" data-step="${stepIdx}" hidden>
      <button class="quiz-btn conv-rate-good" type="button" data-step="${stepIdx}">${t("convShadowGood")}</button>
      <button class="quiz-btn conv-rate-hard" type="button" data-step="${stepIdx}">${t("convShadowHard")}</button>
    </div>` : ""}
  </div>`;
}

function convOptionOrder(step, stepIdx) {
  const st = convState;
  if (!st || !st.conv || !st.conv.steps || st.conv.steps[stepIdx] !== step) return shuffle(step.options.map((op, i) => i));
  if (!st.optionOrders) st.optionOrders = {};
  if (!st.optionOrders[stepIdx]) st.optionOrders[stepIdx] = shuffle(step.options.map((op, i) => i));
  return st.optionOrders[stepIdx];
}

function convChoiceHtml(step, stepIdx) {
  const order = convOptionOrder(step, stepIdx);
  return `<div class="conv-choice" data-step="${stepIdx}">
    <div class="conv-choice-label">${t("convChoose")}</div>
    ${order.map(i => step.options[i]).map((op, pos) => `<button class="conv-option" type="button" data-step="${stepIdx}" data-opt="${order[pos]}">
      <span class="conv-option-de grammar-forms" dir="ltr">${escapeHtml(op.d)}</span>
      <span class="conv-option-fa grammar-explain" dir="rtl">${escapeHtml(op.f)}</span>
      <span class="conv-option-en grammar-explain" dir="ltr">${escapeHtml(op.e)}</span>
    </button>`).join("")}
  </div>`;
}

function convResolvedHtml(step, stepIdx, ans) {
  const lineOf = (op) => ({ sp: step.sp, d: op.d, f: op.f, e: op.e, i: op.i, fp: op.fp });
  const exText = settings.lang === "en" ? (step.explain_en || step.explain_fa) : (step.explain_fa || step.explain_en);
  const exHtml = exText ? `<div class="conv-explain" dir="${isFaText(exText) ? "rtl" : "ltr"}">${grammarInlineHtml(exText)}</div>` : "";
  if (ans.ok) {
    return convBubbleHtml(lineOf(ans.picked), stepIdx, "correct", null) + exHtml;
  }
  return convBubbleHtml(lineOf(ans.picked), stepIdx, "wrong", null)
    + convBubbleHtml(lineOf(ans.correctOpt), stepIdx, "correct", t("convCorrectIs")) + exHtml;
}

function showConversation(id, pathUnit) {
  convFromToday = todayMode || !!pathUnit;
  navPush("conv:" + id, navCurrentRestore());
  resetViewState();
  let conv = CONVERSATIONS.find(x => x.id === id);
  if (!conv && typeof pathConvAssignment === "function") {
    const assign = pathConvAssignment();
    Object.keys(assign).forEach(k => { if (assign[k].conv.id === id) conv = assign[k].conv; });
  }
  if (!conv) return;
  closeQuiz();
  todayMode = false;
  convMode = true;
  storyMode = false;
  grammarMode = false;
  sentenceMode = false;
  reviewMode = false;
  categoryMode = false;
  activeConv = conv;
  activeLevel = { number: 0, title: convTitle(conv), subtitle: convLevelLabel(conv.level) + " — " + convTopicLabel(conv.topic), color: "gray", words: [] };
  document.querySelectorAll(".level-tile").forEach(x => x.classList.remove("active"));
  const qb = $("levelQuizBtn");
  if (qb) qb.style.display = "none";
  const toolbar = document.querySelector(".toolbar");
  if (toolbar) toolbar.style.display = "none";
  const tools = $("levelTools");
  if (tools) tools.style.display = "none";
  const empty = $("empty");
  if (empty) empty.style.display = "none";
  const grid = $("grid");
  if (grid) grid.style.display = "";
  const saved = loadConvDone()[conv.id];
  convState = { conv, pathUnit: pathUnit || (conv.generated && typeof pathUnitsAll === "function" ? pathUnitsAll()[conv.unitIndex] : null), idx: 0, correct: 0, total: convChoiceCount(conv), answered: 0, answers: {}, optionOrders: {}, shadow: false, revealed: {}, done: false, playing: false, playIdx: 0, playToken: 0, playWaiting: false };
  const convHasAudio = conv.steps.some(st2 => {
    const texts = st2.choice ? st2.options.filter(o => o.correct).map(o => o.d) : [st2.d];
    return texts.some(tx => typeof audioFileFor === "function" && audioFileFor(convKey(st2.sp, tx)));
  });
  grid.innerHTML = `
  <div class="conv-view">
    <div class="conv-lesson grammar-rule"><div class="grammar-explain" dir="${settings.lang === "en" ? "ltr" : "rtl"}"><span class="conv-lesson-label">${t("convLesson")}:</span> ${grammarInlineHtml(convLessonText(conv))}</div></div>
    ${saved ? `<div class="conv-saved">${escapeHtml(t("convDone", { a: num(saved.correct), b: num(saved.total) }))}</div>` : ""}
    <div class="conv-actions">
      ${convHasAudio ? `<button class="quiz-btn" type="button" id="convPlayAllBtn">${t("convPlayAll")}</button>
      <button class="quiz-btn" type="button" id="convStopBtn" hidden>${t("convPlayStop")}</button>
      <button class="quiz-btn" type="button" id="convShadowBtn">${t("convShadow")}</button>` : ""}
      <button class="quiz-btn" type="button" id="convReplayBtn">${t("convReplay")}</button>
    </div>
    <div class="conv-lines" id="convLines"></div>
    <div class="conv-result" id="convResult" hidden></div>
    <button class="quiz-close" type="button" id="convBackBtn">${t("convBack")}</button>
  </div>`;
  if ($("convPlayAllBtn")) $("convPlayAllBtn").addEventListener("click", convPlayAll);
  if ($("convStopBtn")) $("convStopBtn").addEventListener("click", convStopPlayAll);
  if ($("convShadowBtn")) $("convShadowBtn").addEventListener("click", convToggleShadow);
  $("convReplayBtn").addEventListener("click", () => { const keepFromToday = convFromToday; const keepUnit = convState ? convState.pathUnit : null; showConversation(conv.id, keepUnit); convFromToday = keepFromToday; });
  $("convBackBtn").addEventListener("click", () => { if (convFromToday) returnToToday(); else openConvPicker(); });
  const linesEl = $("convLines");
  linesEl.addEventListener("click", (e) => {
    const opt = e.target.closest ? e.target.closest(".conv-option") : null;
    if (opt) { convAnswerChoice(parseInt(opt.dataset.step, 10), parseInt(opt.dataset.opt, 10)); return; }
    const sp = e.target.closest ? e.target.closest(".conv-shadow-play") : null;
    if (sp) { convShadowPlay(parseInt(sp.dataset.step, 10), sp); return; }
    const rg = e.target.closest ? e.target.closest(".conv-rate-good") : null;
    if (rg) { convShadowRate(parseInt(rg.dataset.step, 10)); return; }
    const rh = e.target.closest ? e.target.closest(".conv-rate-hard") : null;
    if (rh) { convShadowRate(parseInt(rh.dataset.step, 10)); return; }
  });
  syncNavCurrent(convFromToday ? "today" : "conv");
  closeSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
  convAdvance();
}

function convAdvance() {
  const st = convState;
  const lines = $("convLines");
  if (!lines || !st) return;
  while (st.idx < st.conv.steps.length) {
    const step = st.conv.steps[st.idx];
    if (step.choice) {
      if (st.answers[st.idx]) {
        lines.insertAdjacentHTML("beforeend", convResolvedHtml(step, st.idx, st.answers[st.idx]));
        st.idx++;
        continue;
      }
      lines.insertAdjacentHTML("beforeend", convChoiceHtml(step, st.idx));
      return;
    }
    lines.insertAdjacentHTML("beforeend", convBubbleHtml(step, st.idx, null, null));
    st.idx++;
  }
  convFinish();
}

function convAnswerChoice(stepIdx, optIdx) {
  const st = convState;
  if (!st) return;
  const step = st.conv.steps[stepIdx];
  if (!step || !step.choice || st.answers[stepIdx]) return;
  const picked = step.options[optIdx];
  if (!picked) return;
  const correctOpt = step.options.find(o => o.correct) || step.options[0];
  const ok = !!picked.correct;
  st.answers[stepIdx] = { picked, correctOpt, ok };
  st.answered++;
  if (st.pathUnit && typeof pathRecordParts === "function") pathRecordParts("u" + st.pathUnit.index + "-2", st.answered, st.total);
  if (ok) st.correct++;
  else recordMistake({ source: "conversation", skill: "reading", key: st.conv.id + ":" + stepIdx, prompt: convTitle(st.conv) + " — " + t("convChoose"), chosen: picked.d, correct: correctOpt.d, explanationFa: step.explain_fa || ("پاسخ درست: «" + correctOpt.d + "» — " + correctOpt.f), explanationEn: step.explain_en || ("Correct answer: «" + correctOpt.d + "» — " + correctOpt.e), audioKey: correctOpt.d });
  playFeedback(ok ? "correct" : "wrong");
  const block = document.querySelector(".conv-choice[data-step=\"" + stepIdx + "\"]");
  if (block) block.outerHTML = convResolvedHtml(step, stepIdx, st.answers[stepIdx]);
  st.idx = stepIdx + 1;
  convAdvance();
  const resolved = document.querySelector(".conv-resolved[data-step=\"" + stepIdx + "\"]") || document.querySelector(".conv-choice");
  if (resolved) scrollDownToFeedback(resolved, document.querySelector(".conv-choice") || $("convResult"));
  if (st.playing && st.playWaiting) {
    st.playWaiting = false;
    convPlayNext();
  }
}

function convFinish() {
  const st = convState;
  if (!st || st.done) return;
  st.done = true;
  const done = loadConvDone();
  const prev = done[st.conv.id];
  const changed = !prev || prev.correct !== st.correct || prev.total !== st.total;
  if (!st.conv.generated) {
    done[st.conv.id] = { correct: st.correct, total: st.total, date: fmtDate(new Date()) };
    saveConvDone(done);
  }
  if (st.pathUnit && typeof pathMarkDone === "function") { pathMarkDone("u" + st.pathUnit.index + "-2"); savePathPending(null); }
  const ach = loadAchievements();
  ach.convDone = Object.keys(done).filter(id => CONVERSATIONS.some(c => c.id === id)).length;
  if (st.total > 0 && st.correct === st.total) ach.convPerfect = true;
  saveAchievements(ach);
  if (typeof awardAction === "function") awardAction("convComplete");
  if (typeof questCount === "function") questCount("conv");
  recordDayTaught("reading", "conv:" + st.conv.id);
  if (convFromToday) markPlanDone("conv");
  recordActivity();
  if (typeof flushXpSave === "function") flushXpSave();
  if (changed) playFeedback(st.correct === st.total && st.total > 0 ? "perfect" : "complete");
  const res = $("convResult");
  if (res) {
    res.hidden = false;
    res.innerHTML = `<div class="conv-result-text">${escapeHtml(t("convDone", { a: num(st.correct), b: num(st.total) }))}</div>
    <div class="conv-result-actions">
      <button class="quiz-btn" type="button" id="convReplayBtn2">${t("convReplay")}</button>
      <button class="quiz-close" type="button" id="convBackBtn2">${t("convBack")}</button>
    </div>`;
    const rp = $("convReplayBtn2");
    if (rp) rp.addEventListener("click", () => { const keepFromToday = convFromToday; const keepUnit = st.pathUnit; showConversation(st.conv.id, keepUnit); convFromToday = keepFromToday; });
    const bk = $("convBackBtn2");
    if (bk) bk.addEventListener("click", () => { if (convFromToday) returnToToday(); else openConvPicker(); });
  }
}

function convPlayAllSyncUI() {
  const st = convState;
  const playBtn = $("convPlayAllBtn");
  if (playBtn) {
    playBtn.textContent = st && st.playing ? t("convPlaying") : t("convPlayAll");
    playBtn.disabled = !!(st && st.playing);
    playBtn.classList.toggle("active", !!(st && st.playing));
  }
  const stopBtn = $("convStopBtn");
  if (stopBtn) stopBtn.hidden = !(st && st.playing);
}
function convPlayAll() {
  const st = convState;
  if (!st || st.playing) return;
  st.playing = true;
  st.playWaiting = false;
  st.playIdx = 0;
  st.playToken++;
  convPlayAllSyncUI();
  convPlayNext();
}
function convStopPlayAll() {
  const st = convState;
  if (st) {
    st.playing = false;
    st.playWaiting = false;
    st.playToken++;
  }
  stopSpeaking();
  convPlayAllSyncUI();
}
function convPlayNext() {
  const st = convState;
  if (!st || !st.playing) return;
  if (!convMode || !$("convLines") || !$("convPlayAllBtn")) { convStopPlayAll(); return; }
  const picker = $("pickerOverlay");
  if (picker && !picker.hidden) { convStopPlayAll(); return; }
  const token = st.playToken;
  if (st.playIdx >= st.conv.steps.length) { convStopPlayAll(); return; }
  if (st.playIdx >= st.idx) {
    if (st.idx >= st.conv.steps.length) { convStopPlayAll(); return; }
    const waiting = st.conv.steps[st.idx];
    if (waiting.choice && !st.answers[st.idx]) {
      st.playWaiting = true;
      return;
    }
    convAdvance();
  }
  const step = st.conv.steps[st.playIdx];
  const myIdx = st.playIdx;
  let text = step.d;
  if (step.choice) {
    const a = st.answers[myIdx];
    if (!a) { st.playWaiting = true; return; }
    text = a.picked.d;
  }
  st.playIdx++;
  let watchTimer = null;
  let finished = false;
  const done = () => {
    if (finished) return;
    finished = true;
    if (watchTimer) clearTimeout(watchTimer);
    if (!convState || convState !== st || !st.playing || st.playToken !== token) return;
    convPlayNext();
  };
  const hasFile = !!audioFileFor(convKey(step.sp, text));
  const started = playConvLine(text, step.sp, null, 1, done);
  if (!started || !hasFile) {
    watchTimer = setTimeout(done, Math.max(1500, text.length * 120));
  } else {
    watchTimer = setTimeout(done, Math.min(30000, Math.max(6000, text.length * 300)));
  }
}

function convToggleShadow() {
  const st = convState;
  if (!st) return;
  st.shadow = !st.shadow;
  const btn = $("convShadowBtn");
  if (btn) btn.classList.toggle("active", st.shadow);
  const lines = $("convLines");
  if (!lines) return;
  lines.innerHTML = "";
  st.idx = 0;
  st.done = false;
  const res = $("convResult");
  if (res) res.hidden = true;
  convAdvance();
}

function convShadowPlay(stepIdx, btn) {
  const st = convState;
  if (!st) return;
  const step = st.conv.steps[stepIdx];
  if (!step || step.choice) return;
  playConvLine(step.d, step.sp, btn, 1);
  const bubble = btn.closest ? btn.closest(".conv-bubble") : null;
  if (bubble) {
    const rate = bubble.querySelector(".conv-rate");
    if (rate) rate.hidden = false;
  }
}

function convShadowRate(stepIdx) {
  const st = convState;
  if (!st) return;
  const step = st.conv.steps[stepIdx];
  if (!step || step.choice || st.revealed[stepIdx]) return;
  st.revealed[stepIdx] = true;
  const ach = loadAchievements();
  ach.shadowLines = (ach.shadowLines || 0) + 1;
  saveAchievements(ach);
  const bubble = document.querySelector(".conv-bubble[data-step=\"" + stepIdx + "\"]");
  if (bubble) {
    const de = bubble.querySelector(".conv-de");
    if (de) de.innerHTML = escapeHtml(step.d);
    const ipa = bubble.querySelector(".conv-ipa");
    if (ipa) ipa.hidden = false;
    const acts = bubble.querySelector(".conv-shadow-actions");
    if (acts) acts.remove();
    const rate = bubble.querySelector(".conv-rate");
    if (rate) rate.remove();
    if (!(st.conv.generated && !(typeof audioFileFor === "function" && audioFileFor(convKey(step.sp, step.d))))) {
      const audio = document.createElement("div");
      audio.className = "conv-audio";
      audio.innerHTML = convAudioButton(step.d, step.sp);
      bubble.appendChild(audio);
    }
  }
}

let writing = null;
let writingLevel = "all";
function writeFirstWords(d) {
  const words = String(d || "").trim().split(/\s+/).filter(Boolean);
  if (words.length <= 2) return words[0] || "";
  return words.slice(0, 2).join(" ") + " \u2026";
}
function writeLevelLabel(it) {
  if (!it) return "";
  if (it.level === "daily") return t("convWriteDaily");
  return String(it.level || "").toUpperCase();
}
function normWrite(s) {
  return String(s || "").trim().replace(/\s+/g, " ").replace(/[.!?]+$/, "").toLowerCase();
}
function writeDiffWords(typed, correct) {
  const a = normWrite(typed).split(" ").filter(Boolean);
  const b = normWrite(correct).split(" ").filter(Boolean);
  const max = Math.max(a.length, b.length);
  const out = [];
  for (let i = 0; i < max; i++) {
    const cw = b[i] || "";
    const tw = a[i] || "";
    out.push({ word: cw, typed: tw, ok: cw !== "" && cw === tw });
  }
  return out;
}
function writingPool(level) {
  const items = [];
  const seen = new Set();
  const addItem = (d, f, e, fp, lv, src) => {
    const dd = String(d || "").trim();
    const ff = String(f || "").trim();
    if (!dd || !ff) return;
    const key = normWrite(dd);
    if (seen.has(key)) return;
    seen.add(key);
    items.push({ d: dd, f: ff, e: String(e || "").trim(), fp: String(fp || ""), level: lv, source: src });
  };
  CONVERSATIONS.forEach(c => c.steps.forEach(s => {
    if (s.choice) {
      s.options.forEach(o => { if (o.correct) addItem(o.d, o.f, o.e, o.fp, c.level, "conv"); });
    } else {
      addItem(s.d, s.f, s.e, s.fp, c.level, "conv");
    }
  }));
  SENTENCES.forEach(x => addItem(x.d, x.f, x.e, x.fp, "daily", "daily"));
  CASUAL_SENTENCES.forEach(x => addItem(x.d, x.f, x.e, x.fp, "daily", "daily"));
  if (typeof CATCHPHRASES !== "undefined" && Array.isArray(CATCHPHRASES)) CATCHPHRASES.forEach(x => addItem(x.d, x.f, x.e, x.fp, "daily", "catch"));
  if (typeof EXAMPLES !== "undefined" && EXAMPLES) {
    const exLevel = {};
    LEVELS.forEach(l => {
      const band = l.number <= 2 ? "a1" : l.number <= 4 ? "a2" : l.number <= 6 ? "b1" : l.number <= 8 ? "b2" : "c1";
      l.words.forEach(w => { if (w.d && !exLevel[w.d]) exLevel[w.d] = band; });
    });
    Object.keys(EXAMPLES).forEach(k => {
      const lv = exLevel[k] || "daily";
      EXAMPLES[k].forEach(x => addItem(x.d, x.f, x.e, x.fp, lv, "ex"));
    });
  }
  LEVELS.forEach(l => {
    const band = l.number <= 2 ? "a1" : l.number <= 4 ? "a2" : l.number <= 6 ? "b1" : l.number <= 8 ? "b2" : "c1";
    l.words.forEach(w => {
      if (Array.isArray(w.senses)) w.senses.forEach(s => addItem(s.e, s.fa, s.en, "", band, "ex"));
    });
  });
  if (!level || level === "all") return items;
  return items.filter(x => x.level === level);
}
function writeSourceLabel(it) {
  if (!it) return "";
  if (it.source === "conv") return t("convWriteSrcConv");
  if (it.source === "catch") return t("convWriteSrcCatch");
  if (it.source === "ex") return t("convWriteSrcEx");
  return t("convWriteSrcDaily");
}
function openWriting() {
  writingPathUnit = null;
  navPush("writing", navHide("writeOverlay"));
  syncNavCurrent("writing");
  const body = $("writeBody");
  body.innerHTML = `
    <div class="practice-setup">
      <div class="practice-note">${escapeHtml(t("convWriteIntro"))}</div>
      <div class="write-guide-box">
        <div class="write-guide-title">${escapeHtml(t("convWriteGuideTitle"))}</div>
        <ol class="write-guide">
          <li>${escapeHtml(t("convWriteGuide1"))}</li>
          <li>${escapeHtml(t("convWriteGuide2"))}</li>
          <li>${escapeHtml(t("convWriteGuide3"))}</li>
        </ol>
      </div>
      <label class="practice-label">${t("convWriteLevel")}</label>
      <div class="picker-chip-row" id="writeLevels"></div>
      ${lessonEntryButtonHtml("writeLessonBtn")}<button class="quiz-btn" type="button" id="writeStartBtn">${t("start")}</button>
    </div>
    <div id="writeCard" hidden></div>
  `;
  $("writeStartBtn").addEventListener("click", startWriting);
  const wlb = $("writeLessonBtn"); if (wlb) wlb.addEventListener("click", () => openLessonSection("writing"));
  recordLastView("writing");
  const writeLevels = [["all", t("convWriteAll")], ["a1", "A1"], ["a2", "A2"], ["b1", "B1"], ["b2", "B2"], ["c1", "C1"], ["daily", t("convWriteDaily")]];
  const writeWrap = $("writeLevels");
  writeLevels.forEach(pair => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "picker-chip" + (writingLevel === pair[0] ? " active" : "");
    b.dataset.writeLevel = pair[0];
    b.textContent = pair[1];
    b.addEventListener("click", () => {
      writingLevel = pair[0];
      writeWrap.querySelectorAll(".picker-chip").forEach(x => x.classList.toggle("active", x === b));
    });
    writeWrap.appendChild(b);
  });
  $("writeOverlay").hidden = false;
  const writePanel = document.querySelector("#writeOverlay .overlay-panel");
  if (writePanel) writePanel.scrollTop = 0;
  closeSidebar();
}
function startWriting() {
  const setup = document.querySelector("#writeBody .practice-setup");
  if (setup) setup.style.display = "none";
  const pathData = writingPathUnit ? pathWritingData(writingPathUnit) : null;
  const items = pathData ? pathData.items : shuffle(writingPool(writingLevel)).slice(0, 15);
  if (items.length === 0) return;
  writing = { items, bank: pathData ? pathData.bank : [], total: items.length, index: 0, correct: 0, retry: [], retryMode: false, answered: false, hint: 0 };
  renderWriteCard();
}
function renderWriteCard() {
  const it = writing.items[writing.index];
  writing.answered = false;
  writing.hint = 0;
  const card = $("writeCard");
  card.hidden = false;
  card.innerHTML = `
    <div class="flash-progress">${t("convOf", { a: num(writing.index + 1), b: num(writing.items.length) })} · ✓ ${num(writing.correct)}${writing.retryMode ? " · " + escapeHtml(t("convWriteAgain")) : ""}</div>
    <div class="write-meta"><span class="write-badge">${escapeHtml(writeLevelLabel(it))}</span><span class="write-src">${escapeHtml(writeSourceLabel(it))}</span></div>
    <div class="write-tip">${escapeHtml(t("convWriteTip"))}</div>
    ${writingPathUnit ? `<div class="path-criteria">${escapeHtml(pathCriteriaText(writing.items.length))}</div><div class="practice-note">${escapeHtml(t("pathWritingScope"))}</div><div class="path-word-bank">${(writing.bank && writing.bank.length ? writing.bank : pathUnitWords(writingPathUnit, 10)).map(w => `<span class="path-bank-word" dir="ltr">${escapeHtml(wordDisplay(w))}</span>`).join("")}</div>` : ""}
    ${writingPathUnit ? `<div class="write-prompt" dir="rtl">${escapeHtml(it.f)}</div><div class="write-prompt-en" dir="ltr">${escapeHtml(it.e)}</div>` : settings.lang === "en" ? `<div class="write-prompt-en" dir="ltr">${escapeHtml(it.e)}</div>` : `<div class="write-prompt">${escapeHtml(it.f)}</div>`}
    <div class="write-hint" id="writeHint" hidden>${it.fp ? escapeHtml(it.fp) : ""}</div>
    <div class="write-hint" id="writeHint2" hidden>${escapeHtml(t("convWriteStart"))} <span dir="ltr">${escapeHtml(writeFirstWords(it.d))}</span></div>
    <div class="dict-note">${t("convWriteType")}</div>
    <input type="text" id="writeInput" class="dict-input" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" placeholder="Deutsch…">
    <div class="dict-actions">
      <button class="side-btn" type="button" id="writeHintBtn">${t("convWriteHint")}</button>
      <button class="quiz-btn" type="button" id="writeCheckBtn">${t("dictCheck")}</button>
    </div>
    <div class="dict-feedback" id="writeFeedback" hidden></div>
    <button class="quiz-next" type="button" id="writeNextBtn" hidden>${t("nextQuestion")}</button>
  `;
  $("writeHintBtn").addEventListener("click", () => {
    if (writing.answered) return;
    writing.hint = (writing.hint + 1) % 3;
    $("writeHint").hidden = writing.hint < 1;
    $("writeHint2").hidden = writing.hint < 2;
    $("writeHintBtn").textContent = writing.hint === 0 ? t("convWriteHint") : writing.hint === 1 ? t("convWriteHint2") : t("convWriteHintHide");
  });
  $("writeCheckBtn").addEventListener("click", checkWriting);
  $("writeInput").addEventListener("keydown", e => { if (e.key === "Enter") checkWriting(); });
  $("writeNextBtn").addEventListener("click", nextWriting);
  const inp = $("writeInput");
  if (window.visualViewport && !window.__writeVvBound) {
    window.__writeVvBound = true;
    const syncVv = function () {
      document.documentElement.style.setProperty("--write-vh", Math.max(280, window.visualViewport.height - 16) + "px");
    };
    window.visualViewport.addEventListener("resize", syncVv);
    window.visualViewport.addEventListener("scroll", syncVv);
    syncVv();
  }
  if (inp) { inp.focus({ preventScroll: true }); if (inp.scrollIntoView) inp.scrollIntoView({ block: "start" }); }
}
function checkWriting() {
  if (!writing || writing.answered) return;
  const it = writing.items[writing.index];
  const inp = $("writeInput");
  const rawTyped = (inp && inp.value) || "";
  const ok = normWrite(rawTyped) === normWrite(it.d);
  playFeedback(ok ? "correct" : "wrong");
  writing.answered = true;
  if (writingPathUnit && !writing.retryMode && typeof pathRecordParts === "function") pathRecordParts("u" + writingPathUnit.index + "-6", writing.index + 1, writing.total);
  if (ok) {
    if (!writing.retryMode) writing.correct++;
  } else {
    recordMistake({ source: "writing", skill: "writing", key: it.d, prompt: it.f, chosen: rawTyped, correct: it.d, explanationFa: "جمله درست: «" + it.d + "» — " + it.f, explanationEn: "Correct sentence: «" + it.d + "» — " + it.e, audioKey: it.d });
    if (!writing.retryMode && writing.retry.indexOf(it) === -1) writing.retry.push(it);
  }
  const fb = $("writeFeedback");
  fb.hidden = false;
  fb.className = "dict-feedback " + (ok ? "ok" : "bad");
  let diffHtml = "";
  if (!ok) {
    const diff = writeDiffWords(rawTyped, it.d);
    const rawWords = String(it.d || "").trim().split(/\s+/).filter(Boolean);
    diffHtml = "<div class=\"dict-feedback-line\">" + escapeHtml(t("writeDiffLabel")) + "</div><div class=\"dict-feedback-word\" dir=\"ltr\">" + diff.map((p, i) => "<span class=\"" + (p.ok ? "prod-diff-ok" : "prod-diff-bad") + "\">" + escapeHtml(rawWords[i] || p.word) + "</span>").join(" ") + "</div>";
  }
  fb.innerHTML = ok
    ? t("dictCorrectFull") + "<div class=\"dict-feedback-word\" dir=\"ltr\">" + escapeHtml(it.d) + "</div>"
    : t("fbWrong") + "<div class=\"dict-feedback-line\">" + t("yourAnswer") + " «" + escapeHtml(rawTyped || "—") + "»</div><div class=\"dict-feedback-word\" dir=\"ltr\">" + escapeHtml(it.d) + "</div><div class=\"dict-feedback-line\">" + t("correctAnswer") + " «" + escapeHtml(it.d) + "»</div>" + diffHtml;
  const next = $("writeNextBtn");
  next.hidden = false;
  next.textContent = writing.index === writing.items.length - 1 ? t("seeResult") : t("nextQuestion");
  scrollDownToFeedback(fb, next);
}
function nextWriting() {
  writing.index++;
  if (writing.index >= writing.items.length) {
    if (!writing.retryMode && writing.retry.length > 0) {
      writing.items = writing.retry.slice();
      writing.retry = [];
      writing.index = 0;
      writing.retryMode = true;
      renderWriteCard();
      scrollDownToFeedback($("writeCard"), null, true);
      return;
    }
    finishWriting();
    return;
  }
  renderWriteCard();
  scrollDownToFeedback($("writeCard"), null, true);
}
function finishWriting() {
  recordActivity();
  const w = loadWriting();
  w.attempts += writing.total;
  w.correct += writing.correct;
  saveWriting(w);
  if (typeof awardAction === "function") { for (let i = 0; i < writing.correct; i++) awardAction("writingCorrect"); }
  if (typeof questCount === "function") { for (let i = 0; i < writing.correct; i++) questCount("write"); }
  const ach = loadAchievements();
  ach.writingAttempts = w.attempts;
  ach.writingCorrect = w.correct;
  saveAchievements(ach);
  const pathPassed = writingPathUnit ? writing.correct >= pathPassNeed(writing.total) : null;
  if (writingPathUnit && pathPassed) { pathMarkDone("u" + writingPathUnit.index + "-6"); savePathPending(null); }
  const body = $("writeBody");
  body.innerHTML = `<div class="practice-done">
    <div class="practice-done-title">${writingPathUnit ? escapeHtml(t(pathPassed ? "pathSkillPass" : "pathSkillFail")) : t("convWriteDone")}</div>
    ${writingPathUnit ? `<div>${escapeHtml(pathCriteriaText(writing.total))}</div>` : ""}
    <div>${t("convWriteScore", { a: num(writing.correct), b: num(writing.total) })}</div>
    <button class="quiz-btn" type="button" id="writeAgainBtn">${t("flashAgain")}</button>
    <button class="quiz-close" type="button" data-close="writeOverlay">${t("close")}</button>
  </div>`;
  $("writeAgainBtn").addEventListener("click", writingPathUnit ? function () { openPathWriting(writingPathUnit); } : openWriting);
}

const PLACEMENT_BANDS = ["a1", "a2", "b1", "b2", "c1"];
const PLACEMENT_GRAMMAR = { a1: ["a11", "a12"], a2: ["a21", "a22"], b1: ["b11", "b12"], b2: ["b21", "b22"], c1: ["c11", "c12"] };
const PLACEMENT_WORDS = { a1: [1, 2], a2: [3, 4], b1: [5, 6], b2: [7, 8], c1: [9, 10] };
const PLACEMENT_START = { a1: 1, a2: 3, b1: 5, b2: 7, c1: 9 };
const PLACEMENT_TOTAL = 15;
let placement = null;
let placementPools = null;
function loadPlacement() {
  try {
    const o = JSON.parse(localStorage.getItem(PLACEMENT_KEY) || "null");
    return (o && typeof o === "object" && o.band) ? o : null;
  } catch (e) { return null; }
}
function savePlacement(o) {
  try { localStorage.setItem(PLACEMENT_KEY, JSON.stringify(o)); } catch (e) {}
}
function placementLabel() {
  const pl = loadPlacement();
  return pl && pl.band ? pl.band.toUpperCase() : "—";
}
function placementPoolFor(band) {
  const qs = [];
  shuffle(grammarQuestionsFor(PLACEMENT_GRAMMAR[band])).slice(0, 6).forEach(q => {
    qs.push({ prompt: q.prompt, promptDir: q.promptDir, sub: q.sub, options: q.options.slice(), optionsDir: q.optionsDir, correctIndex: q.correctIndex, explain: q.explain, explain_fa: q.explain_fa, explain_en: q.explain_en, band: band, key: "g:" + q.prompt });
  });
  const words = [];
  PLACEMENT_WORDS[band].forEach(n => {
    const l = LEVELS.find(x => x.number === n);
    if (l) l.words.forEach(w => words.push(w));
  });
  shuffle(words).slice(0, 6).forEach(w => {
    const ds = pickDistractors(words, w, x => x.f, 3, true);
    const opts = shuffle([w].concat(ds)).map(x => x.f);
    qs.push({ prompt: wordDisplay(w), promptDir: "ltr", sub: t("domVocab"), options: opts, optionsDir: "rtl", correctIndex: opts.indexOf(w.f), explain: t("correctAnswer") + " «" + wordDisplay(w) + "»", band: band, key: "v:" + w.d });
  });
  return shuffle(qs);
}
function openPlacement() {
  navPush("placement", navCurrentRestore());
  resetViewState();
  closeQuiz();
  todayMode = false;
  convMode = false;
  storyMode = false;
  grammarMode = false;
  sentenceMode = false;
  reviewMode = false;
  categoryMode = false;
  activeLevel = { number: 0, title: t("convPlacement"), subtitle: t("convPlacementIntro"), color: "gray", words: [] };
  document.querySelectorAll(".level-tile").forEach(x => x.classList.remove("active"));
  const qb = $("levelQuizBtn");
  if (qb) qb.style.display = "none";
  const toolbar = document.querySelector(".toolbar");
  if (toolbar) toolbar.style.display = "none";
  const tools = $("levelTools");
  if (tools) tools.style.display = "none";
  const empty = $("empty");
  if (empty) empty.style.display = "none";
  const grid = $("grid");
  if (grid) grid.style.display = "";
  placementPools = {};
  PLACEMENT_BANDS.forEach(b => { placementPools[b] = placementPoolFor(b); });
  const perBand = {};
  PLACEMENT_BANDS.forEach(b => { perBand[b] = { asked: 0, correct: 0 }; });
  placement = { bandIdx: 1, asked: 0, perBand: perBand, used: new Set(), current: null, answered: false, lastOk: false };
  grid.innerHTML = `<div class="place-view"><div class="quiz-panel" id="placePanel"></div></div>`;
  placementNext();
  closeSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function placementNext() {
  const band = PLACEMENT_BANDS[placement.bandIdx];
  let pool = placementPools[band].filter(q => !placement.used.has(q.key));
  if (pool.length === 0) {
    const bandKeys = new Set(placementPools[band].map(q => q.key));
    placement.used = new Set(Array.from(placement.used).filter(k => !bandKeys.has(k)));
    pool = placementPools[band].slice();
  }
  const q = pool[Math.floor(Math.random() * pool.length)];
  placement.used.add(q.key);
  placement.current = q;
  placement.answered = false;
  renderPlacement();
}
function renderPlacement() {
  const q = placement.current;
  const panel = $("placePanel");
  panel.innerHTML = `
    <div class="quiz-head">
      <div>
        <div class="quiz-title">${escapeHtml(t("convPlacement"))}</div>
        <div class="quiz-sub">${escapeHtml(t("convOf", { a: num(placement.asked + 1), b: num(PLACEMENT_TOTAL) }))}</div>
      </div>
      <button class="quiz-close" type="button" id="placeCloseBtn">${t("backToWords")}</button>
    </div>
    <div class="quiz-progress"><div class="quiz-progress-fill" style="width: ${Math.round(placement.asked / PLACEMENT_TOTAL * 100)}%"></div></div>
    <div class="quiz-prompt-word" dir="${q.promptDir || "rtl"}">${escapeHtml(q.prompt)}</div>
    ${q.sub ? `<div class="quiz-prompt-sub">${escapeHtml(q.sub)}</div>` : ""}
    <div class="quiz-options" id="placeOptions">
      ${q.options.map((opt, i) => `<button type="button" class="quiz-option" data-idx="${i}"${q.optionsDir ? ` dir="${q.optionsDir}"` : ""}><span class="quiz-option-num">${(i + 1).toLocaleString(LOCALE())}</span><span>${escapeHtml(opt)}</span></button>`).join("")}
    </div>
    <div class="quiz-feedback" id="placeFeedback" hidden></div>
    <div class="quiz-actions"><button class="quiz-next" type="button" id="placeNextBtn" disabled>${t("nextQuestion")}</button></div>`;
  $("placeCloseBtn").addEventListener("click", () => { placement = null; switchLevel(1); });
  panel.querySelectorAll(".quiz-option").forEach(btn => {
    btn.addEventListener("click", () => placementAnswer(parseInt(btn.dataset.idx, 10)));
  });
  $("placeNextBtn").addEventListener("click", placementAdvance);
}
function placementAnswer(idx) {
  if (!placement || placement.answered) return;
  placement.answered = true;
  const q = placement.current;
  const band = PLACEMENT_BANDS[placement.bandIdx];
  const ok = idx === q.correctIndex;
  placement.perBand[band].asked++;
  if (ok) placement.perBand[band].correct++;
  else recordMistake({ source: "placement", skill: q.key && q.key.indexOf("g:") === 0 ? "grammar" : "words", key: q.key || q.prompt, prompt: q.prompt, chosen: q.options[idx], correct: q.options[q.correctIndex], explanationFa: q.explain_fa || q.explain || "", explanationEn: q.explain_en || q.explain || "", audioKey: "" });
  placement.lastOk = ok;
  playFeedback(ok ? "correct" : "wrong");
  document.querySelectorAll("#placeOptions .quiz-option").forEach(b => {
    const i = parseInt(b.dataset.idx, 10);
    b.disabled = true;
    if (i === q.correctIndex) b.classList.add("correct");
    else if (i === idx) b.classList.add("wrong");
  });
  const fb = $("placeFeedback");
  fb.hidden = false;
  fb.className = "quiz-feedback " + (ok ? "ok" : "bad");
  fb.innerHTML = `<div class="quiz-feedback-title">${ok ? escapeHtml(t("convCorrect")) : escapeHtml(t("convWrong"))}</div><div class="quiz-feedback-text" dir="${isFaText(q.explain) ? "rtl" : "ltr"}">${grammarInlineHtml(q.explain)}</div>`;
  const nxt = $("placeNextBtn");
  nxt.disabled = false;
  nxt.textContent = placement.asked + 1 >= PLACEMENT_TOTAL ? t("seeResult") : t("nextQuestion");
  scrollDownToFeedback(fb, nxt);
}
function placementAdvance() {
  if (!placement) return;
  if (placement.lastOk) placement.bandIdx = Math.min(PLACEMENT_BANDS.length - 1, placement.bandIdx + 1);
  else placement.bandIdx = Math.max(0, placement.bandIdx - 1);
  placement.asked++;
  if (placement.asked >= PLACEMENT_TOTAL) { placementFinish(); return; }
  placementNext();
  const head = document.querySelector("#placePanel .quiz-head") || $("placePanel");
  scrollDownToFeedback(head, null, true);
}
function placementFinish() {
  const pb = placement.perBand;
  let band = null;
  for (let i = PLACEMENT_BANDS.length - 1; i >= 0; i--) {
    const b = PLACEMENT_BANDS[i];
    if (pb[b].asked >= 3 && pb[b].correct >= 2) { band = b; break; }
  }
  if (!band) {
    let bestAsked = -1, bestCorrect = -1;
    PLACEMENT_BANDS.forEach(b => {
      if (pb[b].asked > bestAsked || (pb[b].asked === bestAsked && pb[b].correct >= bestCorrect)) { bestAsked = pb[b].asked; bestCorrect = pb[b].correct; band = b; }
    });
  }
  const level = PLACEMENT_START[band];
  const res = { band: band, level: level, date: fmtDate(new Date()) };
  savePlacement(res);
  const ach = loadAchievements();
  ach.placement = res;
  saveAchievements(ach);
  recordActivity();
  const panel = $("placePanel");
  panel.innerHTML = `
    <div class="quiz-head">
      <div>
        <div class="quiz-title">${escapeHtml(t("convPlacementResult", { band: band.toUpperCase() }))}</div>
        <div class="quiz-sub">${escapeHtml(t("convStartLevel", { n: num(level) }))}</div>
      </div>
    </div>
    <div class="quiz-score"><div class="quiz-score-num">${escapeHtml(band.toUpperCase())}</div></div>
    <div class="quiz-actions">
      <button class="quiz-btn" type="button" id="placeGoBtn">${t("convStartLevel", { n: num(level) })}</button>
      <button class="quiz-close" type="button" id="placeBackBtn">${t("backToWords")}</button>
    </div>`;
  $("placeGoBtn").addEventListener("click", () => { placement = null; switchLevel(level); });
  $("placeBackBtn").addEventListener("click", () => { placement = null; switchLevel(1); });
}

const GRAMMAR_LEVEL_COLORS = { a11: "indigo", a12: "emerald", a21: "sky", a22: "violet", b11: "amber", b12: "rose", b21: "teal", b22: "orange", c11: "cyan", c12: "fuchsia" };
function buildGrammarMenu() {
  const menu = $("grammarMenu");
  if (!menu) return;
  menu.innerHTML = "";
  if (typeof pathCurrentUnit === "function") {
    const cur = pathCurrentUnit();
    if (cur) {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "level-tile level-tile-grammar lesson-entry-tile";
      tile.innerHTML = `<div class="level-num">${num(cur.index + 1)}</div><div class="level-info"><div class="level-title">${icon("book", "tile-icon")}<span class="level-title-text">${escapeHtml(t("lessonCurrentEntry", { a: pathLessonName(cur) }))}</span></div><div class="level-subtitle card-meta">${escapeHtml(t("lessonEntryHint"))}</div></div>`;
      tile.addEventListener("click", () => openLessonSection("grammar"));
      menu.appendChild(tile);
    }
  }
  GRAMMAR.levels.forEach(lv => {
    const colors = LEVEL_COLORS[GRAMMAR_LEVEL_COLORS[lv.id] || "gray"] || LEVEL_COLORS.gray;
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "level-tile level-tile-grammar";
    tile.dataset.grammarMenuProgress = lv.id;
    tile.style.setProperty("--level-accent", colors.solid);
    tile.style.setProperty("--level-accent-soft", colors.soft);
    tile.style.setProperty("--level-accent-deep", colors.deep || colors.solid);
    const p = grammarLevelProgress(lv.id);
    tile.innerHTML = `
      <div class="level-num">${escapeHtml(lv.code)}</div>
      <div class="level-info">
        <div class="level-title">${icon("book", "tile-icon")}<span class="level-title-text">${escapeHtml(settings.lang === "en" ? lv.title_en : lv.title_fa)}</span></div>
        <div class="level-subtitle card-meta">${escapeHtml(t("grammarChapters"))}</div>
        <div class="level-count card-meta">${t("grammarChaptersCount", { n: num(lv.chapters.length) })}</div>
        <div class="level-mastery"><div class="level-mastery-fill" style="width: ${p.pct}%"></div></div>
        <div class="level-mastery-label">${grammarLevelProgressLabel(lv.id)}</div>
      </div>
    `;
    tile.addEventListener("click", () => openGrammarLevel(lv.id));
    menu.appendChild(tile);
  });
  refreshGrammarMenu();
}

function searchIconHtml() {
  return "<svg class=\"search-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"M21 21l-4.3-4.3\"></path></svg>";
}
let searchNormalizeGuard = false;
function normalizeSearchFields() {
  if (searchNormalizeGuard || typeof document === "undefined") return;
  searchNormalizeGuard = true;
  try {
    document.querySelectorAll("input[type=\"search\"], .picker-search, #casesSearch").forEach(input => {
      let wrap = input.parentElement;
      const isWrap = wrap && (wrap.classList.contains("search-wrap") || wrap.classList.contains("cases-search-wrap"));
      if (!isWrap) {
        wrap = document.createElement("div");
        wrap.className = "search-wrap search-field";
        input.parentNode.insertBefore(wrap, input);
        wrap.appendChild(input);
      }
      wrap.classList.add("search-field");
      if (!wrap.classList.contains("cases-search-wrap")) wrap.classList.add("search-wrap");
      if (wrap.hasAttribute("style")) wrap.removeAttribute("style");
      input.classList.add("search-input");
      if (input.hasAttribute("style")) input.removeAttribute("style");
      let iconEl = wrap.querySelector(":scope > .search-icon");
      if (!iconEl) {
        const holder = document.createElement("span");
        holder.innerHTML = searchIconHtml();
        iconEl = holder.firstChild;
        wrap.insertBefore(iconEl, wrap.firstChild);
      } else if (wrap.firstChild !== iconEl) {
        wrap.insertBefore(iconEl, wrap.firstChild);
      }
      if (input.previousElementSibling !== iconEl) wrap.insertBefore(iconEl, input);
    });
  } finally {
    searchNormalizeGuard = false;
  }
}
let searchObserverStarted = false;
function startSearchObserver() {
  if (searchObserverStarted || typeof MutationObserver === "undefined" || !document.body) return;
  searchObserverStarted = true;
  const observer = new MutationObserver(() => { normalizeSearchFields(); normalizeProdRow(); normalizeDialogHeads(); });
  observer.observe(document.body, { childList: true, subtree: true });
}

function normalizeDialogHeads() {
  if (typeof document === "undefined") return;
  document.querySelectorAll(".overlay-panel, .dialog-panel, .path-popup").forEach(panel => {
    let head = panel.querySelector(":scope > .overlay-head, :scope > .dialog-head");
    const looseClose = panel.querySelector(":scope > .overlay-close");
    if (!head && looseClose) {
      head = document.createElement("div");
      head.className = "overlay-head dialog-head dialog-sticky-head dialog-head-close-only";
      panel.insertBefore(head, panel.firstChild);
      head.appendChild(looseClose);
    }
    if (head) {
      if (!head.classList.contains("dialog-head")) head.classList.add("dialog-head");
      if (!head.classList.contains("dialog-sticky-head")) head.classList.add("dialog-sticky-head");
      if (panel.firstElementChild !== head) panel.insertBefore(head, panel.firstChild);
    }
    panel.querySelectorAll(".overlay-close").forEach(btn => {
      if (!btn.classList.contains("dialog-close-sticky")) btn.classList.add("dialog-close-sticky");
      if (btn.getAttribute("aria-label") !== t("close")) btn.setAttribute("aria-label", t("close"));
      if (btn.getAttribute("title") !== t("close")) btn.setAttribute("title", t("close"));
    });
  });
}

function normalizeProdRow() {
  const btn = $("prodOpenBtn");
  if (!btn) return;
  const box = document.querySelector("#practiceWrap .review-box");
  if (box && btn.parentElement !== box) {
    const statsBtn = $("statsOpenBtn");
    if (statsBtn && statsBtn.parentElement === box) box.insertBefore(btn, statsBtn);
    else box.appendChild(btn);
  }
  if (!btn.classList.contains("side-btn") || !btn.classList.contains("side-subrow")) btn.classList.add("side-btn", "side-subrow");
  if (btn.type !== "button") btn.type = "button";
  if (btn.dataset.nav !== "prod") btn.dataset.nav = "prod";
  if (btn.getAttribute("title") !== t("prodPracticeTitle")) btn.setAttribute("title", t("prodPracticeTitle"));
  const labelEl = btn.querySelector(":scope > .side-row-label");
  const iconEl = btn.querySelector(":scope > .icon.nav-icon.side-subicon.side-row-icon svg.icon-anim");
  if (!labelEl || labelEl.textContent !== t("prodPracticeTitle") || !iconEl || btn.children.length !== 2) {
    btn.innerHTML = icon("edit", "nav-icon side-subicon side-row-icon") + "<span class=\"side-row-label\">" + escapeHtml(t("prodPracticeTitle")) + "</span>";
  }
  if (!btn.dataset.prodBound) {
    btn.dataset.prodBound = "1";
    btn.addEventListener("click", () => {
      syncNavCurrent("prod");
      if (typeof PROD_openSection === "function") PROD_openSection();
      else if (window.PROD && typeof window.PROD.open === "function") window.PROD.open();
      closeSidebar();
    });
  }
}
function grammarSublevelSwitcherHtml(currentId) {
  const en = settings.lang === "en";
  return "<div class=\"grammar-sublevel-switcher chips\" role=\"group\" aria-label=\"" + escapeHtml(t("grammarLevelLabel")) + "\">" + GRAMMAR.levels.map(lv => {
    const on = lv.id === currentId;
    return "<button class=\"chip grammar-sublevel-chip" + (on ? " active" : "") + "\" type=\"button\" data-grammar-sublevel=\"" + escapeHtml(lv.id) + "\" aria-pressed=\"" + (on ? "true" : "false") + "\"" + (on ? " aria-current=\"page\"" : "") + " title=\"" + escapeHtml(lv.code + " — " + (en ? lv.title_en : lv.title_fa)) + "\"><bdi dir=\"ltr\" class=\"grammar-sublevel-code\">" + escapeHtml(lv.code) + "</bdi><span class=\"card-meta grammar-sublevel-meta\">" + escapeHtml(t("grammarChaptersCount", { n: num(lv.chapters.length) })) + "</span></button>";
  }).join("") + "</div>";
}
function bindGrammarSublevelSwitcher(scope, currentId) {
  if (!scope) return;
  scope.querySelectorAll("[data-grammar-sublevel]").forEach(b => {
    b.addEventListener("click", () => {
      if (b.dataset.grammarSublevel !== currentId) openGrammarLevel(b.dataset.grammarSublevel);
    });
  });
}

function openGrammarLevel(id) {
  navPush("grammar:" + id, navCurrentRestore());
  resetViewState();
  const lv = GRAMMAR.levels.find(l => l.id === id);
  if (!lv) return;
  activeGrammar = { lv: id, ch: null };
  closeQuiz();
  todayMode = false;
  convMode = false;
  grammarMode = true;
  storyMode = false;
  sentenceMode = false;
  reviewMode = false;
  categoryMode = false;
  const en = settings.lang === "en";
  const assigned = grammarAssignedChapters(GRAMMAR.levels.findIndex(l => l.id === id) + 1);
  activeLevel = { number: 0, title: lv.code + " — " + (en ? lv.title_en : lv.title_fa), subtitle: t("grammarChapters"), color: "gray", words: [] };
  recordLastView("grammar:" + id);
  document.querySelectorAll(".level-tile").forEach(x => x.classList.remove("active"));
  const qb = $("levelQuizBtn");
  if (qb) qb.style.display = "none";
  const toolbar = document.querySelector(".toolbar");
  if (toolbar) toolbar.style.display = "none";
  const tools = $("levelTools");
  if (tools) tools.style.display = "none";
  const empty = $("empty");
  if (empty) empty.style.display = "none";
  const grid = $("grid");
  if (grid) grid.style.display = "";
  grid.innerHTML = `
  <div class="grammar-view">
    <div class="grammar-head">
      <h2 class="grammar-level-title"><bdi dir="ltr" class="grammar-level-code">${escapeHtml(lv.code)}</bdi><span class="grammar-title-sep" aria-hidden="true"> — </span><span class="grammar-level-name">${escapeHtml(en ? lv.title_en : lv.title_fa)}</span></h2>
      <div class="grammar-head-sub card-meta"><span class="card-meta-item grammar-head-chapters"><bdi>${escapeHtml(t("grammarChapters"))}</bdi></span><span class="card-meta-sep" aria-hidden="true">·</span><span class="card-meta-item grammar-head-count"><bdi>${escapeHtml(t("grammarChaptersCount", { n: num(lv.chapters.length) }))}</bdi></span></div>
      ${grammarSublevelSwitcherHtml(lv.id)}
      ${grammarProgressHtml(lv.id)}
    </div>
    <div class="grammar-chapters">
      ${assigned.map((entry, idx) => { const ch = entry.ch; return `
      <button class="grammar-chapter side-subrow" type="button" data-ch="${ch.id}" title="${escapeHtml(en ? ch.title_en : ch.title_fa)}">
        <span class="grammar-chapter-num side-badge">${num(idx + 1)}</span>
        <span class="grammar-chapter-title">${escapeHtml(en ? ch.title_en : ch.title_fa)}</span>
        <span class="grammar-chapter-meta card-meta">${escapeHtml(t("grammarChapterOf", { a: num(idx + 1), b: num(assigned.length) }))}</span>
        ${grammarChapterDone(ch.id) ? `<span class="grammar-chapter-done" aria-hidden="true">${svgIcon("check")}</span>` : ""}
      </button>`; }).join("")}
    </div>
    <button class="quiz-btn" type="button" id="grammarReviewBtn">${icon("quiz", "nav-icon btn-icon")}<span>${t("grammarReviewBtn")}</span></button>
  </div>`;
  bindGrammarSublevelSwitcher(grid, lv.id);
  grid.querySelectorAll(".grammar-chapter").forEach(b => {
    b.addEventListener("click", () => { const found = grammarChapterById(b.dataset.ch); openGrammarChapter(found ? found.lv.id : lv.id, b.dataset.ch); });
  });
  const rb = $("grammarReviewBtn");
  if (rb) rb.addEventListener("click", () => {
    const qs = grammarReviewQuestions(lv.id);
    startQuiz({ id: "grammar-review-" + lv.id, title: t("quizGrammar") + " — " + lv.code, questions: qs });
  });
  syncNavCurrent("grammar:" + lv.id);
  closeSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function grammarBidiSide(s, i, dir) {
  var c;
  while (i >= 0 && i < s.length) {
    c = s.charAt(i);
    if (c === " " || c === "\t" || c === "\n") { i += dir; continue; }
    if (dir < 0 && (c === ")" || c === "]" || c === "-" || c === "»" || c === "”")) { i += dir; continue; }
    if (dir > 0 && (c === "(" || c === "[" || c === "-" || c === "«" || c === "“")) { i += dir; continue; }
    return c;
  }
  return "";
}
function grammarBidiFix(txt) {
  var fa = "[\u0621-\u064A\u066E-\u06D3\u06FA-\u06FC\u06FF\uFB50-\uFDFF\uFE70-\uFEFC\u067E\u0686\u0698\u06A9\u06AF\u06CC\u06BE]";
  var la = "[A-Za-z\u00C0-\u024F]";
  var latRe = new RegExp("[A-Za-z\u00C0-\u024F0-9]");
  txt = txt.replace(new RegExp("(" + fa + ")(" + la + ")", "g"), "$1 = $2");
  txt = txt.replace(new RegExp("(" + la + ")(" + fa + ")", "g"), "$1 = $2");
  txt = txt.replace(/[،؛؟]/g, function (ch, off, s) {
    var l = grammarBidiSide(s, off - 1, -1);
    var r = grammarBidiSide(s, off + 1, 1);
    if (ch === "؟") return latRe.test(l) ? "?" : ch;
    if (latRe.test(l) && latRe.test(r)) return ch === "،" ? "," : ";";
    return ch;
  });
  return txt;
}
function grammarParenClose(txt, i) {
  var open = txt.charAt(i);
  var close = open === "(" ? ")" : open === "«" ? "»" : "]";
  var depth = 0;
  var j = i;
  while (j < txt.length) {
    var c = txt.charAt(j);
    if (c === open) depth++;
    else if (c === close) {
      depth--;
      if (depth === 0) return j;
    }
    j++;
  }
  return -1;
}
function grammarInlineLatin(txt) {
  return txt.split(/([?+\-]?[A-Za-zÄÖÜäöüß0-9]+(?:\([A-Za-zÄÖÜäöüß]+\))?[A-Za-zÄÖÜäöüß0-9]*(?:(?:(?:[ '’\-\/\.])|(?: → )|(?: \/ )|(?: \+ )|(?: = )|(?: — )|(?:, )|(?:; ))[?+\-]?[A-Za-zÄÖÜäöüß0-9]+(?:\([A-Za-zÄÖÜäöüß]+\))?[A-Za-zÄÖÜäöüß0-9]*)*[\.,;:!\?\-']*|[-+?]\([A-Za-zÄÖÜäöüß]+\)[A-Za-zÄÖÜäöüß0-9]*)/g).map(seg => {
    if (/^[?+\-]?[A-Za-zÄÖÜäöüß0-9]/.test(seg) || /^[-+?]\(/.test(seg)) return '<bdi dir="ltr" lang="de" class="bidi-inline grammar-de' + (seg.length > 34 ? " de-block" : "") + '">' + escapeHtml(seg) + '</bdi>';
    return escapeHtml(seg);
  }).join("");
}
function grammarInlineParts(txt) {
  var out = "";
  var i = 0;
  while (i < txt.length) {
    var c = txt.charAt(i);
    if (c === "(" && i > 0 && /[A-Za-zÄÖÜäöüß]/.test(txt.charAt(i - 1))) {
      var closeInline = grammarParenClose(txt, i);
      if (closeInline > i && closeInline + 1 < txt.length && /[A-Za-zÄÖÜäöüß]/.test(txt.charAt(closeInline + 1))) {
        out += '<bdi dir="ltr" lang="de" class="bidi-inline grammar-de">' + escapeHtml(txt.slice(i, closeInline + 1)) + "</bdi>";
        i = closeInline + 1;
        continue;
      }
    }
    if (c === "(" || c === "«" || c === "[") {
      var j = grammarParenClose(txt, i);
      if (j > i) {
        var inner = txt.slice(i + 1, j);
        if (isFaText(inner)) out += '<bdi dir="rtl" lang="fa" class="bidi-inline">' + escapeHtml(c) + grammarInlineParts(inner) + escapeHtml(txt.charAt(j)) + "</bdi>";
        else out += '<bdi dir="ltr" lang="de" class="bidi-inline grammar-de' + (inner.length > 30 ? " de-block" : "") + '">' + escapeHtml(txt.slice(i, j + 1)) + "</bdi>";
        i = j + 1;
        continue;
      }
      out += escapeHtml(c);
      i++;
      continue;
    }
    var k = i;
    while (k < txt.length && txt.charAt(k) !== "(" && txt.charAt(k) !== "«" && txt.charAt(k) !== "[") k++;
    out += grammarInlineLatin(txt.slice(i, k));
    i = k;
  }
  return out;
}
function grammarInlineHtml(txt) {
  return grammarInlineParts(grammarBidiFix(txt));
}
function grammarTableRow(txt) {
  var parts = txt.split(" — ");
  return parts.length === 4 && parts.every(function (p) { var t = p.trim(); return t.length > 0 && t.length <= 60; });
}
function grammarAudioKey(text) {
  var raw = String(text || "").trim();
  var candidates = [raw, raw.replace(/[,;]+$/, ""), raw.replace(/[,;.!?]+$/, "")];
  for (var i = 0; i < candidates.length; i++) {
    if (candidates[i] && audioFileFor(candidates[i])) return candidates[i];
  }
  return "";
}
function grammarAudioHtml(text, cls) {
  var key = grammarAudioKey(text);
  if (!key) return "";
  return '<div class="' + cls + '">' + audioButton(key, undefined, "") + "</div>";
}
function grammarAlphabetLetters(item) {
  var txt = String(item || "").trim();
  if (/^[ÄÖÜß](\s|=)/.test(txt)) return [txt.charAt(0)];
  if (txt.length > 42 || !/^[A-Z]\s/.test(txt)) return [];
  if (!isFaText(txt) && !/^[A-Z]\s[a-z\/]+[,.]?$/.test(txt) && !/(foreign|short|vowel-like|always)/.test(txt)) return [];
  var letters = [];
  var re = /(?:^|,\s)([A-Z])(?=\s)/g;
  var m;
  while ((m = re.exec(txt)) !== null) letters.push(m[1]);
  return letters;
}
function grammarTableHtml(rows) {
  var rowHtml = rows.map(function (r, ri) {
    var cells = r.split(" — ").map(function (p) {
      var cell = p.trim();
      var inner = grammarInlineHtml(cell);
      var cellDir = isFaText(cell) ? "rtl" : "ltr";
      return ri === 0 ? '<th dir="' + cellDir + '">' + inner + "</th>" : '<td dir="' + cellDir + '"><span class="grammar-cell-text">' + inner + "</span>" + grammarAudioHtml(cell, "grammar-cell-audio") + "</td>";
    }).join("");
    return "<tr>" + cells + "</tr>";
  });
  var html = "<thead>" + rowHtml[0] + "</thead><tbody>" + rowHtml.slice(1).join("") + "</tbody>";
  return '<div class="grammar-table-wrap grammar-forms" dir="ltr"><table class="grammar-table">' + html + "</table></div>";
}
function grammarSplitItems(rest, mode) {
  var parts = [];
  var cur = "";
  var i = 0;
  var stack = [];
  while (i < rest.length) {
    var c = rest.charAt(i);
    if (c === "(" || c === "«" || c === "[") { stack.push(c); cur += c; i++; continue; }
    if (c === ")" || c === "»" || c === "]") {
      var want = c === ")" ? "(" : c === "»" ? "«" : "[";
      if (stack.length && stack[stack.length - 1] === want) stack.pop();
      if (mode === "sent" && stack.length === 0 && i > 0) {
        if ((rest.charAt(i - 1) === "." || rest.charAt(i - 1) === "!" || rest.charAt(i - 1) === "؟") && rest.charAt(i + 1) === " " && i + 2 < rest.length) {
          cur += c;
          parts.push([cur, " "]);
          cur = "";
          i += 2;
          continue;
        }
        if (rest.charAt(i + 1) === "." && rest.charAt(i + 2) === " " && i + 3 < rest.length) {
          cur += c + ".";
          parts.push([cur, " "]);
          cur = "";
          i += 3;
          continue;
        }
      }
      cur += c; i++; continue;
    }
    if (stack.length === 0) {
      if (mode === "semi" && (c === "؛" || c === ";") && rest.charAt(i + 1) === " ") { cur += c; parts.push([cur, " "]); cur = ""; i += 2; continue; }
      if (mode === "comma" && c === "،" && rest.charAt(i + 1) === " ") { cur += c; parts.push([cur, " "]); cur = ""; i += 2; continue; }
      if (mode === "commaLat" && c === "," && rest.charAt(i + 1) === " ") { cur += c; parts.push([cur, " "]); cur = ""; i += 2; continue; }
      if (mode === "sub" && (c === "." || c === "?" || c === "!" || c === "؟") && rest.charAt(i + 1) === " ") {
        var sub = rest.slice(i + 2).match(/^[\u0600-\u06FF][\u0600-\u06FF\s]{1,24}:/);
        if (sub && cur.trim() !== "" && i + 2 < rest.length) { cur += c; parts.push([cur, " "]); cur = ""; i += 2; continue; }
      }
      if (mode === "num" && c === "." && rest.charAt(i + 1) === " ") {
        var m = rest.slice(i + 2).match(/^[۰-۹0-9]+\)\s/);
        if (m) { cur += c; parts.push([cur, " "]); cur = ""; i += 2; continue; }
      }
    }
    cur += c; i++;
  }
  parts.push([cur, ""]);
  return parts;
}
function grammarItemsNorm(parts) {
  var pairs = [];
  for (var i = 0; i < parts.length; i++) {
    if (parts[i][0].trim() !== "") pairs.push([parts[i][0], parts[i][1]]);
    else if (pairs.length > 0) pairs[pairs.length - 1][1] += parts[i][1];
  }
  return pairs;
}
function grammarCommaLatOk(pairs) {
  var okStart = ["ich", "du", "er", "sie", "es", "wir", "ihr", "der", "die", "das", "den", "dem", "des", "ein", "eine", "einen", "einem", "einer", "eines", "kein", "keine", "keinen", "keinem", "keiner", "keines"];
  for (var i = 0; i < pairs.length; i++) {
    var t = pairs[i][0].trim();
    if (/[\u0600-\u06FF]/.test(t)) continue;
    if (t.indexOf(" ") < 0) continue;
    if (t.indexOf("→") >= 0) continue;
    if (t.indexOf(":") >= 0) continue;
    if (t.indexOf("(") >= 0) continue;
    var first = t.split(/\s+/)[0].toLowerCase().split("/")[0];
    if (okStart.indexOf(first) >= 0) continue;
    if (/^[0-9۰-۹]/.test(t)) continue;
    if (t.charAt(0) === "-") continue;
    return false;
  }
  return true;
}
function grammarIsGermanForms(txt) {
  if (isFaText(txt) || !/[A-Za-zÄÖÜäöüß]/.test(txt)) return false;
  if (settings.lang !== "en") return true;
  var words = txt.toLowerCase().replace(/[^a-zäöüß ]/g, " ").split(/\s+/).filter(Boolean);
  var germanWords = ["der", "die", "das", "den", "dem", "des", "ein", "eine", "einen", "einem", "einer", "eines", "kein", "keine", "keinen", "keinem", "keiner", "ich", "du", "er", "sie", "es", "wir", "ihr", "und", "ist", "sind", "nicht", "mit", "von", "zu", "im", "am", "als", "auch", "wird", "werden", "haben", "sein", "auf", "für", "nach", "bei", "aus", "um", "vor", "ohne", "gegen", "durch"];
  var englishWords = ["the", "and", "is", "are", "you", "your", "with", "for", "this", "that", "when", "use", "used", "means", "form", "forms", "example", "note", "rule", "article", "noun", "verb", "plural", "singular", "case", "ending", "endings", "word", "words", "sentence", "before", "after", "only", "always", "never", "often", "also", "in", "on", "of", "to", "a", "an"];
  var deScore = /[äöüß]/.test(txt) ? 2 : 0;
  var enScore = 0;
  words.forEach(function (w) {
    if (germanWords.indexOf(w) !== -1) deScore++;
    if (englishWords.indexOf(w) !== -1) enScore++;
  });
  return deScore > enScore;
}
function grammarListItems(rest) {
  var semi = grammarItemsNorm(grammarSplitItems(rest, "semi"));
  if (semi.length >= 3) return semi.map(function (p) { return p[0]; });
  var sent = grammarItemsNorm(grammarSplitItems(rest, "sent"));
  if (sent.length >= 4) return sent.map(function (p) { return p[0]; });
  var comma = grammarItemsNorm(grammarSplitItems(rest, "comma"));
  var commaShort = comma.filter(function (p) { return p[0].trim().length <= 80; }).length;
  var commaLatin = comma.filter(function (p) { return /[A-Za-zÄÖÜäöüß0-9]/.test(p[0]); }).length;
  var commaLong = comma.filter(function (p) { return p[0].trim().length > 80; }).length;
  var commaMax = 0;
  comma.forEach(function (p) { if (p[0].trim().length > commaMax) commaMax = p[0].trim().length; });
  if (comma.length >= 5 && commaLatin >= 3 && (commaShort >= comma.length - 1 || (commaLong <= 2 && commaMax <= 160))) return comma.map(function (p) { return p[0]; });
  var commaLat = grammarItemsNorm(grammarSplitItems(rest, "commaLat"));
  var commaLatShort = commaLat.filter(function (p) { return p[0].trim().length <= 80; }).length;
  var commaLatLatin = commaLat.filter(function (p) { return /[A-Za-zÄÖÜäöüß0-9]/.test(p[0]); }).length;
  if (commaLat.length >= 5 && commaLatShort >= commaLat.length - 1 && commaLatLatin >= 3 && (isFaText(rest) ? grammarCommaLatOk(commaLat) : commaLatShort === commaLat.length)) return commaLat.map(function (p) { return p[0]; });
  var mixed = [];
  grammarItemsNorm(grammarSplitItems(rest, "comma")).forEach(function (piece) {
    grammarItemsNorm(grammarSplitItems(piece[0], "commaLat")).forEach(function (sub2) { mixed.push(sub2[0]); });
  });
  var mixedShort = mixed.filter(function (it) { return it.trim().length <= 90; }).length;
  if (mixed.length >= 6 && mixedShort >= mixed.length - 1) return mixed;
  var sub = grammarItemsNorm(grammarSplitItems(rest, "sub"));
  var subLatin = sub.filter(function (p) { return /[A-Za-zÄÖÜäöüß0-9]/.test(p[0]); }).length;
  if (sub.length >= 3 && subLatin >= 3) return sub.map(function (p) { return p[0]; });
  var numItems = grammarItemsNorm(grammarSplitItems(rest, "num"));
  if (numItems.length >= 3) return numItems.map(function (p) { return p[0]; });
  return null;
}
function grammarIsGermanChunk(txt) {
  var t = String(txt || "").trim();
  if (!t || isFaText(t) || !/[A-Za-zÄÖÜäöüß]/.test(t)) return false;
  if (grammarIsGermanForms(t)) return true;
  if (/[äöüßÄÖÜ]/.test(t)) return true;
  var englishWords = ["the", "and", "is", "are", "you", "your", "with", "for", "this", "that", "when", "use", "used", "means", "form", "forms", "example", "note", "rule", "article", "noun", "verb", "plural", "singular", "case", "ending", "endings", "word", "words", "sentence", "before", "after", "only", "always", "never", "often", "also", "foreign", "long", "short", "vowel", "letter", "letters"];
  var tokens = t.replace(/[^A-Za-zÄÖÜäöüß\- ]/g, " ").split(/\s+/).filter(Boolean);
  if (tokens.some(function (w) { return englishWords.indexOf(w.toLowerCase()) !== -1; })) return false;
  if (t.indexOf(",") !== -1 && tokens.length >= 2) return true;
  if (tokens.some(function (w) { return /-$/.test(w) || /^-/.test(w); })) return true;
  return settings.lang !== "en";
}
function grammarExtractForms(item) {
  var forms = [];
  var main = "";
  var i = 0;
  var txt = String(item || "");
  while (i < txt.length) {
    var c = txt.charAt(i);
    if (c === "(" && i > 0 && /[A-Za-zÄÖÜäöüß]/.test(txt.charAt(i - 1))) {
      var closeInline = grammarParenClose(txt, i);
      if (closeInline > i && closeInline + 1 < txt.length && /[A-Za-zÄÖÜäöüß]/.test(txt.charAt(closeInline + 1))) {
        main += txt.slice(i, closeInline + 1);
        i = closeInline + 1;
        continue;
      }
    }
    if (c === "(" || c === "«" || c === "[") {
      var j = grammarParenClose(txt, i);
      if (j > i) {
        var inner = txt.slice(i + 1, j).trim();
        if (grammarIsGermanChunk(inner)) {
          forms.push(inner);
          i = j + 1;
          continue;
        }
      }
    }
    main += c;
    i++;
  }
  main = main.replace(/\s+([،؛,.!?؟:])/g, "$1").replace(/\s{2,}/g, " ").trim();
  main = main.replace(/([:：])\s*[؛;,،]+\s*/g, "$1 ").replace(/\s*[؛;]+\s*(?=[؛;]|$)/g, "").replace(/^[؛;,،\s]+/, "").replace(/\s{2,}/g, " ").trim();
  if (!main && forms.length) return { main: "", forms: forms };
  var colon = main.match(/^([\s\S]*?:)\s+([^:]+)$/);
  if (colon && isFaText(colon[1]) && grammarIsGermanChunk(colon[2]) && !isFaText(colon[2])) {
    forms.push(colon[2].trim());
    main = colon[1].trim();
  }
  if (main && !isFaText(main) && grammarIsGermanChunk(main)) {
    forms.unshift(main);
    main = "";
  }
  return { main: main, forms: forms };
}
function grammarListenRowHtml(item, forms) {
  var text = String(item || "");
  var re = /[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß ,.!?]*/g;
  var seen = {};
  (forms || []).forEach(function (f) { seen[String(f).trim()] = 1; });
  var keys = [];
  var m;
  while ((m = re.exec(text)) !== null && keys.length < 6) {
    var chunk = m[0].trim().replace(/[,;]+$/, "").trim();
    if (chunk.length < 3 || chunk.split(/\s+/).length > 9) continue;
    var key = grammarAudioKey(chunk);
    if (!key || seen[key]) continue;
    seen[key] = 1;
    keys.push(key);
  }
  if (!keys.length) return "";
  return '<div class="grammar-listen-row"><span class="grammar-listen-label">' + escapeHtml(t("grammarListen")) + "</span>" +
    keys.map(function (k) {
      return '<span class="grammar-form-chip grammar-form-chip-audio" dir="ltr" lang="de"><span class="grammar-chip-text">' + escapeHtml(k) + '</span><span class="grammar-chip-audio">' + audioButton(k, undefined, "") + "</span></span>";
    }).join("") + "</div>";
}
function grammarItemHtml(item) {
  var parts = grammarExtractForms(item);
  var explainDir = /[\u0627-\u064A\u067E\u0686\u0698\u06A9\u06AF\u06CC]/.test(parts.main) ? "rtl" : "ltr";
  var html = "";
  if (parts.main) {
    html += '<p class="grammar-explain-block grammar-explain" dir="' + explainDir + '"' + (explainDir === "ltr" && settings.lang === "en" ? ' lang="en"' : "") + ">" + grammarInlineHtml(parts.main) + "</p>";
  }
  if (parts.forms.length) {
    html += '<p class="grammar-forms-block grammar-forms" dir="ltr" lang="de" aria-label="' + escapeHtml(t("grammarFormsLabel")) + '">' +
      parts.forms.map(function (f) {
        var key = grammarAudioKey(f);
        if (!key) return '<span class="grammar-form-chip" dir="ltr" lang="de">' + grammarInlineHtml(f) + "</span>";
        return '<span class="grammar-form-chip grammar-form-chip-audio" dir="ltr" lang="de"><span class="grammar-chip-text">' + grammarInlineHtml(f) + '</span><span class="grammar-chip-audio">' + audioButton(key, undefined, "") + "</span></span>";
      }).join("") + "</p>";
  }
  html += grammarListenRowHtml(item, parts.forms);
  var letters = grammarAlphabetLetters(item);
  if (letters.length) {
    html += '<div class="grammar-alpha-audio" dir="ltr">' + letters.map(function (letter) {
      return audioFileFor(letter) ? '<span class="grammar-alpha-item"><span class="grammar-alpha-letter" lang="de">' + escapeHtml(letter) + "</span>" + audioButton(letter, undefined, "") + "</span>" : "";
    }).join("") + "</div>";
  }
  return html;
}
function grammarExampleCardsHtml(rest) {
  var cards = [];
  var re = /([^()«»]+?)\s*\(([^()]*)\)/g;
  var m;
  var consumed = 0;
  while ((m = re.exec(rest)) !== null) {
    var de = m[1].trim();
    var tr = m[2].trim();
    if (!de || !tr || isFaText(de) || !/[A-Za-zÄÖÜäöüß]/.test(de)) return null;
    if (settings.lang !== "en" && !isFaText(tr)) return null;
    cards.push({ de: de, tr: tr });
    consumed = re.lastIndex;
  }
  if (!cards.length || rest.slice(consumed).trim() !== "") return null;
  return '<div class="grammar-example-cards">' + cards.map(function (card) {
    var trDir = isFaText(card.tr) ? "rtl" : "ltr";
    return '<div class="grammar-example grammar-example-card">' +
      '<p class="grammar-example-de grammar-forms" dir="ltr" lang="de">' + escapeHtml(card.de) + "</p>" +
      '<p class="grammar-example-tr grammar-explain" dir="' + trDir + '">' + grammarInlineHtml(card.tr) + "</p>" +
      (audioFileFor(card.de) ? '<div class="grammar-example-audio">' + audioButton(card.de, undefined, "") + "</div>" : "") +
      "</div>";
  }).join("") + "</div>";
}
function grammarParaKind(label) {
  if (!label) return "";
  var t = label.trim();
  if (t.indexOf("قاعده") === 0 || t.indexOf("Rule") === 0 || t === "Basic rule") return "grammar-rule";
  if (t.indexOf("مثال") === 0 || t.indexOf("نمونه") === 0 || t.toLowerCase().indexOf("example") >= 0) return "grammar-para-example";
  if (t === "نکته" || t === "هشدار" || t === "Note" || t === "Warning") return "grammar-note";
  if (t.indexOf("اشتباه رایج") === 0 || t.indexOf("Common mistake") === 0) return "grammar-mistake";
  return "";
}
function grammarBlockHtml(txt, index) {
  var m = txt.match(/^([^:؛;.!?؟]{2,40}):\s+(\S[\s\S]*)$/);
  var label = "";
  var rest = txt;
  var kind = "";
  if (m) {
    label = m[1].trim();
    rest = m[2];
    kind = grammarParaKind(label);
  }
  var bodyHtml = "";
  if (kind === "grammar-para-example") bodyHtml = grammarExampleCardsHtml(rest) || "";
  if (!bodyHtml) {
    var items = grammarListItems(rest);
    if (items && items.length >= 3) {
      var shortItems = items.filter(function (it) { return it.trim().length <= 28; }).length;
      var listCls = items.length >= 8 && shortItems >= items.length - 2 ? "grammar-list grammar-item-grid" : "grammar-list";
      bodyHtml = '<ul class="' + listCls + '">' + items.map(function (it) {
        return '<li class="grammar-list-item">' + grammarItemHtml(it.trim()) + "</li>";
      }).join("") + "</ul>";
    } else {
      bodyHtml = '<div class="grammar-block-body">' + grammarItemHtml(rest) + "</div>";
    }
  }
  var headHtml = '<div class="grammar-block-head"><span class="grammar-block-num side-badge" aria-hidden="true">' + num(index + 1) + "</span>" +
    (label ? '<h3 class="grammar-h grammar-block-title" dir="' + (isFaText(label) ? "rtl" : "ltr") + '">' + grammarInlineHtml(label + ":") + "</h3>" : "") + "</div>";
  return '<section class="grammar-block' + (kind ? " " + kind : "") + '">' + headHtml + bodyHtml + "</section>";
}
function grammarBodyBlocks(body) {
  var lines = body.split("\n").filter(function (p) { return p.trim() !== ""; });
  var out = [];
  var i = 0;
  var blockIndex = 0;
  while (i < lines.length) {
    var txt = lines[i].trim();
    if (grammarTableRow(txt)) {
      var rows = [];
      var j = i;
      while (j < lines.length && grammarTableRow(lines[j].trim())) { rows.push(lines[j].trim()); j++; }
      if (rows.length >= 3) {
        out.push('<section class="grammar-block grammar-block-table"><div class="grammar-block-head"><span class="grammar-block-num side-badge" aria-hidden="true">' + num(blockIndex + 1) + "</span></div>" + grammarTableHtml(rows) + "</section>");
        blockIndex++;
        i = j;
        continue;
      }
    }
    if (/:\s*$/.test(txt) && i + 1 < lines.length && grammarTableRow(lines[i + 1].trim())) {
      var tableRows = [];
      var k = i + 1;
      while (k < lines.length && grammarTableRow(lines[k].trim())) { tableRows.push(lines[k].trim()); k++; }
      if (tableRows.length >= 3) {
        out.push('<section class="grammar-block grammar-block-table"><div class="grammar-block-head"><span class="grammar-block-num side-badge" aria-hidden="true">' + num(blockIndex + 1) + '</span><h3 class="grammar-h grammar-block-title" dir="' + (isFaText(txt) ? "rtl" : "ltr") + '">' + grammarInlineHtml(txt) + "</h3></div>" + grammarTableHtml(tableRows) + "</section>");
        blockIndex++;
        i = k;
        continue;
      }
    }
    out.push(grammarBlockHtml(txt, blockIndex));
    blockIndex++;
    i++;
  }
  return out;
}
function grammarBodyHtml(body) {
  return grammarBodyBlocks(body).join("");
}
function openGrammarChapter(lvId, chId) {
  const chapterFromToday = todayMode;
  navPush("grammar-ch:" + lvId + ":" + chId, navCurrentRestore());
  resetViewState();
  recordActivity();
  const lv = GRAMMAR.levels.find(l => l.id === lvId);
  if (!lv) return;
  const ch = lv.chapters.find(c => c.id === chId);
  if (!ch) return;
  activeGrammar = { lv: lvId, ch: chId };
  closeQuiz();
  todayMode = false;
  convMode = false;
  grammarMode = true;
  storyMode = false;
  const en = settings.lang === "en";
  activeLevel = { number: 0, title: en ? ch.title_en : ch.title_fa, subtitle: lv.code + " — " + (en ? lv.title_en : lv.title_fa), color: "gray", words: [] };
  recordLastView("grammar:" + lvId);
  const qb = $("levelQuizBtn");
  if (qb) qb.style.display = "none";
  const toolbar = document.querySelector(".toolbar");
  if (toolbar) toolbar.style.display = "none";
  const tools = $("levelTools");
  if (tools) tools.style.display = "none";
  const empty = $("empty");
  if (empty) empty.style.display = "none";
  const grid = $("grid");
  if (grid) grid.style.display = "";
  const body = en ? ch.body_en : ch.body_fa;
  const chapterIndex = lv.chapters.findIndex(c => c.id === ch.id);
  const examples = ch.examples.map(ex => `
    <article class="grammar-example grammar-example-card">
      <p class="grammar-example-de grammar-forms" dir="ltr" lang="de">${escapeHtml(ex.d)}</p>
      ${en ? `<p class="grammar-example-en grammar-explain" dir="ltr" lang="en">${escapeHtml(ex.e)}</p>` : `<p class="grammar-example-fa grammar-explain" dir="rtl" lang="fa">${grammarInlineHtml(ex.f)}</p>`}
      ${audioFileFor(ex.d) ? `<div class="grammar-example-audio">${audioButton(ex.d, undefined, "")}</div>` : ""}
    </article>`).join("");
  grid.innerHTML = `
  <div class="grammar-view">
    <div class="grammar-head">
      <div class="grammar-head-sub"><span class="grammar-chapter-chip side-badge">${escapeHtml(t("grammarChapterOf", { a: num(chapterIndex + 1), b: num(lv.chapters.length) }))}</span> <span>${escapeHtml(lv.code)} — ${escapeHtml(en ? lv.title_en : lv.title_fa)}</span></div>
      <h2 class="grammar-chapter-heading">${escapeHtml(en ? ch.title_en : ch.title_fa)}</h2>
      ${grammarSublevelSwitcherHtml(lv.id)}
    </div>
    <div class="grammar-body">${grammarBodyHtml(body)}</div>
    <h2 class="grammar-examples-title">${t("grammarExamples")}</h2>
    <div class="grammar-examples">${examples}</div>
    <div class="grammar-actions">
      <button class="quiz-btn" type="button" id="grammarChapterQuizBtn">${icon("quiz", "nav-icon btn-icon")}<span>${t("grammarQuizBtn")}</span></button>
      <button class="quiz-btn" type="button" id="grammarChapterProdBtn">${icon("edit", "nav-icon btn-icon")}<span>${window.PROD ? window.PROD.t("prodChapterCloze") : t("prodPracticeTitle")}</span></button>
      <button class="quiz-close" type="button" id="grammarBackBtn">${t("grammarBack")}</button>
    </div>
  </div>`;
  bindGrammarSublevelSwitcher(grid, lv.id);
  const qb2 = $("grammarChapterQuizBtn");
  if (qb2) qb2.addEventListener("click", () => {
    const qs = grammarQuestionsForChapter(lv.id, ch.id);
    startQuiz({ id: "grammar-" + ch.id, title: t("quizGrammar") + " — " + (en ? ch.title_en : ch.title_fa), questions: qs }, undefined, chapterFromToday);
  });
  const pb = $("grammarChapterProdBtn");
  if (pb) pb.addEventListener("click", () => { if (window.PROD) PROD_openCloze(ch.id); });
  const bk = $("grammarBackBtn");
  if (bk) bk.addEventListener("click", () => { if (chapterFromToday) returnToToday(); else openGrammarLevel(lv.id); });
  syncNavCurrent("grammar:" + lv.id);
  closeSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function buildDailyLifeMenu() {
  const wrap = $("dailyLifeWrap");
  if (!wrap) return;
  ["swearMenu", "catchMenu"].forEach(id => {
    if (!$(id)) {
      const nav = document.createElement("nav");
      nav.className = "cat-menu";
      nav.id = id;
      wrap.appendChild(nav);
    }
  });
  const sm = $("swearMenu");
  if (sm) {
    sm.innerHTML = "";
    const b = document.createElement("button");
    b.type = "button";
    b.className = "cat-menu-btn";
    b.innerHTML = icon("zap") + `<span>${escapeHtml(t("swearSection"))}</span><span class="cat-count">${SWEAR_WORDS.length.toLocaleString(LOCALE())}</span>`;
    b.addEventListener("click", () => showSwear("all"));
    sm.appendChild(b);
  }
  const cm = $("catchMenu");
  if (cm) {
    cm.innerHTML = "";
    const b = document.createElement("button");
    b.type = "button";
    b.className = "cat-menu-btn";
    b.innerHTML = icon("chat") + `<span>${escapeHtml(t("catchSection"))}</span><span class="cat-count">${CATCHPHRASES.length.toLocaleString(LOCALE())}</span>`;
    b.addEventListener("click", () => showCatchphrases("all"));
    cm.appendChild(b);
  }
}
function showSwear(level) {
  navPush("swear:" + level, navCurrentRestore());
  resetViewState();
  closeQuiz();
  todayMode = false;
  convMode = false;
  sentenceMode = true;
  reviewMode = false;
  categoryMode = false;
  grammarMode = false;
  storyMode = false;
  activeCategory = "all";
  query = "";
  $("searchInput").value = "";
  const list = (level === "all" ? SWEAR_WORDS.slice() : SWEAR_WORDS.filter(w => w.level === level)).map(w => Object.assign({}, w, { c: "swear" }));
  activeLevel = { number: 0, title: t("swearSection"), subtitle: t("wordsCount", { n: num(list.length) }), color: "gray", words: list };
  document.querySelectorAll(".level-tile").forEach(x => x.classList.remove("active"));
  const qb = $("levelQuizBtn");
  if (qb) qb.style.display = "none";
  buildChips();
  applyFilters();
  syncNavCurrent("dailylife");
  closeSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function showCatchphrases() {
  navPush("catch", navCurrentRestore());
  syncNavCurrent("dailylife");
  resetViewState();
  closeQuiz();
  todayMode = false;
  convMode = false;
  sentenceMode = true;
  reviewMode = false;
  categoryMode = false;
  grammarMode = false;
  storyMode = false;
  activeCategory = "all";
  query = "";
  $("searchInput").value = "";
  const list = CATCHPHRASES.slice().map(w => Object.assign({}, w, { c: "catchphrase" }));
  activeLevel = { number: 0, title: t("catchSection"), subtitle: t("wordsCount", { n: num(list.length) }), color: "gray", words: list };
  document.querySelectorAll(".level-tile").forEach(x => x.classList.remove("active"));
  const qb = $("levelQuizBtn");
  if (qb) qb.style.display = "none";
  buildChips();
  applyFilters();
  closeSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function openDailyLifePicker() {
  openPicker(t("dailyLife"));
  syncNavCurrent("dailylife");
  const body = $("pickerBody");
  const list = document.createElement("div");
  list.className = "picker-list";
  list.appendChild(pickerOption(t("colloquialSection"), t("wordsCount", { n: num(SENTENCES.length) }), () => openSentencePicker(), "chat"));
  recordLastView("dailylife");
  list.appendChild(pickerOption(t("casualSection"), t("wordsCount", { n: num(CASUAL_SENTENCES.length) }), () => openCasualPicker(), "message"));
  list.appendChild(pickerOption(t("swearSection"), t("wordsCount", { n: num(SWEAR_WORDS.length) }), () => showSwear("all"), "zap"));
  list.appendChild(pickerOption(t("catchSection"), t("wordsCount", { n: num(CATCHPHRASES.length) }), () => showCatchphrases(), "chat"));
  body.appendChild(list);
}

const MENU_STATE_KEY = "de-menu-v1";
function loadMenuState() {
  try {
    const s = JSON.parse(localStorage.getItem(MENU_STATE_KEY) || "{}");
    const merged = { levels: true, grammar: false, cases: false, quizzes: false, review: false, categories: false, practice: false, conversation: false, dailylife: false, ...(s || {}) };
    if (merged.dailylife === false && (s.sentences === true || s.casual === true)) merged.dailylife = true;
    delete merged.sentences; delete merged.casual;
    return merged;
  } catch (e) { return { levels: true, grammar: false, cases: false, quizzes: false, review: false, categories: false, practice: false, conversation: false, dailylife: false }; }
}
function saveMenuState(state) {
  try { localStorage.setItem(MENU_STATE_KEY, JSON.stringify(state)); } catch (e) {}
}
function setSectionOpen(name, open) {
  const st = loadMenuState();
  document.querySelectorAll(".side-section").forEach(sec => {
    const secName = sec.dataset.section;
    const shouldOpen = open && secName === name;
    const head = sec.querySelector(".side-section-head");
    const body = sec.querySelector(".side-section-body");
    if (head) head.setAttribute("aria-expanded", shouldOpen ? "true" : "false");
    if (body) body.hidden = !shouldOpen;
    if (secName) st[secName] = shouldOpen;
  });
  saveMenuState(st);
}
function initSidebarSections() {
  const st = loadMenuState();
  let defaultSection = "today";
  const saved = loadLastView();
  if (saved.indexOf("words:") === 0 || saved === "categories") defaultSection = "levels";
  else if (saved.indexOf("grammar:") === 0) defaultSection = "grammar";
  else if (saved.indexOf("cases") === 0) defaultSection = "cases";
  else if (saved === "review" || saved === "reviewcenter") defaultSection = "today";
  else if (saved === "conv" || saved === "writing" || saved === "flash" || saved === "dict") defaultSection = "practice";
  else if (saved === "dailylife" || saved === "sentences") defaultSection = "dailylife";
  else if (st.levels && !saved) defaultSection = "levels";
  document.querySelectorAll(".side-section").forEach(sec => {
    const name = sec.dataset.section;
    const head = sec.querySelector(".side-section-head");
    if (!head) return;
    if (head.dataset.bound) return;
    head.dataset.bound = "1";
    head.addEventListener("click", () => {
      const now = head.getAttribute("aria-expanded") !== "true";
      setSectionOpen(name, now);
    });
  });
  setSectionOpen(defaultSection, true);
}

function updateReviewCount() {
  const el = $("reviewCount");
  if (el) {
    const n = learned.size;
    el.textContent = n === 0
      ? t("noLearned")
      : t("learnedCount", { n: num(n) });
  }
  const dueEl = $("reviewDueCount");
  if (dueEl) {
    const n = srsDueWords().length;
    dueEl.textContent = n === 0
      ? t("noDueToday")
      : t("dueToday", { n: num(n) });
  }
  updateReviewBadge();
  refreshLevelTiles();
}

function syncCardButtons(d) {
  const on = learned.has(d);
  const fl = flagged.has(d);
  document.querySelectorAll(".card").forEach(card => {
    if (card.dataset.word !== d) return;
    card.classList.toggle("learned", on);
    card.classList.toggle("flagged", fl);
    const kb = card.querySelector(".known-btn");
    if (kb) {
      kb.classList.toggle("active", on);
      kb.setAttribute("aria-pressed", on ? "true" : "false");
    }
    const fb = card.querySelector(".flag-btn");
    if (fb) {
      fb.classList.toggle("active", fl);
      fb.setAttribute("aria-pressed", fl ? "true" : "false");
    }
    const diff = isDifficultWord(d);
    const head = card.querySelector(".card-head");
    let zap = card.querySelector(".diff-icon");
    if (diff && !zap && head) {
      zap = document.createElement("span");
      zap.className = "diff-icon";
      zap.setAttribute("aria-hidden", "true");
      zap.innerHTML = svgIcon("zap");
      const wordEl = head.querySelector(".word");
      if (wordEl) head.insertBefore(zap, wordEl);
      else head.appendChild(zap);
    } else if (!diff && zap) {
      zap.remove();
    }
    let corner = card.querySelector(".learned-corner");
    if (on && !corner) {
      corner = document.createElement("span");
      corner.className = "learned-corner";
      corner.setAttribute("aria-hidden", "true");
      corner.innerHTML = svgIcon("check");
      card.insertBefore(corner, card.firstChild);
    } else if (!on && corner) {
      corner.remove();
    }
  });
}
function markKnownWord(d, opts) {
  const o = opts || {};
  if (flagged.has(d)) {
    flagged.delete(d);
    saveFlagged();
  }
  const wasKnown = learned.has(d);
  if (!wasKnown) {
    learned.add(d);
    saveLearned();
    const dates = loadLearnedDates();
    dates[d] = fmtDate(new Date());
    saveLearnedDates(dates);
    recordActivity();
    if (typeof questCount === "function") {
      questCount("new");
      if (learnedTodayCount() >= (settings.dailyGoal || 10)) questCount("goal");
    }
  }
  if (o.fsrs !== false && !wasKnown) {
    const rec = fsrsStateFor(d);
    if (!rec || (rec.last || 0) < fsrsDay()) fsrsGradeWord(d, 4, 0);
  }
  updateReviewCount();
  syncCardButtons(d);
  if (reviewMode && !quiz) applyFilters();
}
function unmarkKnownWord(d) {
  if (!learned.has(d)) return;
  learned.delete(d);
  saveLearned();
  const dates = loadLearnedDates();
  delete dates[d];
  saveLearnedDates(dates);
  updateReviewCount();
  syncCardButtons(d);
  if (reviewMode && !quiz) applyFilters();
}
function toggleKnown(d) {
  if (learned.has(d)) unmarkKnownWord(d);
  else markKnownWord(d);
}
function toggleFlagReview(d) {
  const wasFlagged = flagged.has(d);
  if (wasFlagged) {
    flagged.delete(d);
  } else {
    flagged.add(d);
    if (learned.has(d)) {
      learned.delete(d);
      saveLearned();
      const dates = loadLearnedDates();
      delete dates[d];
      saveLearnedDates(dates);
    }
  }
  saveFlagged();
  updateReviewCount();
  syncCardButtons(d);
  if (reviewMode && !quiz) applyFilters();
}
function toggleLearned(d, btn) {
  toggleKnown(d);
}


let todayMode = false;
let plant = null;
function loadGemsSafe() {
  try { return loadGems(); } catch (e) { return { balance: 0, freezes: 0, lastFreezeUsed: "", freeFreezeWeek: "", freeFreezeGranted: 0, freeFreezeLeft: 0, freeFreezeGrantedDate: "" }; }
}
function loadXpSafe() {
  try { return loadXp(); } catch (e) { return { total: 0, today: 0, byDay: {}, bestWeek: 0 }; }
}
function bandForLevel(n) {
  if (n <= 2) return "a1";
  if (n <= 4) return "a2";
  if (n <= 6) return "b1";
  if (n <= 8) return "b2";
  return "c1";
}
function nextLesson() {
  const pl = loadPlacement();
  const start = (pl && pl.level) ? pl.level : 1;
  const fromPlacement = !!(pl && pl.level);
  for (let n = start; n <= LEVELS.length; n++) {
    const l = LEVELS.find(x => x.number === n);
    if (l && l.words.some(w => !learned.has(w.d))) return { level: n, fromPlacement: fromPlacement };
  }
  for (let n = 1; n < start; n++) {
    const l = LEVELS.find(x => x.number === n);
    if (l && l.words.some(w => !learned.has(w.d))) return { level: n, fromPlacement: fromPlacement };
  }
  return { level: start, fromPlacement: fromPlacement };
}
function coreOrderedWords(words) {
  const order = (window.CURRICULUM && window.CURRICULUM.wordCoreOrder) || [];
  const thematic = words.filter(w => order.indexOf(w.c) < 0).length;
  const firstSeen = {};
  words.forEach((w, i) => { if (!(w.c in firstSeen)) firstSeen[w.c] = i; });
  const rank = c => {
    const i = order.indexOf(c);
    if (thematic > words.length / 2) return i < 0 ? firstSeen[c] / 10000 : 100 + i;
    return i < 0 ? order.length : i;
  };
  return words.map((w, i) => ({ w: w, i: i })).sort((a, b) => (rank(a.w.c) - rank(b.w.c)) || (a.i - b.i)).map(x => x.w);
}
function nextUnlearnedWord(levelNum) {
  const l = LEVELS.find(x => x.number === levelNum);
  if (!l) return null;
  return coreOrderedWords(l.words).find(w => !learned.has(w.d)) || null;
}
function firstUnfinishedConv(levelNum) {
  const band = bandForLevel(levelNum);
  const done = loadConvDone();
  const inBand = CONVERSATIONS.filter(c => c.level === band);
  const next = inBand.find(c => !done[c.id]);
  if (next) return next;
  const idx = CONV_BANDS.indexOf(band);
  const order = idx >= 0 ? CONV_BANDS.slice(idx + 1).concat(CONV_BANDS.slice(0, idx)) : CONV_BANDS.slice();
  for (let i = 0; i < order.length; i++) {
    const c = CONVERSATIONS.find(x => x.level === order[i] && !done[x.id]);
    if (c) return c;
  }
  return null;
}
function dailyQuestsToday() {
  if (!window.FSRS) return [];
  let qs = window.FSRS.dailyQuests(fmtDate(new Date()));
  try {
    const gs = germanScore();
    const unit = gs.current ? gs.current.unit : null;
    if (unit) qs = qs.map(q => Object.assign({}, q, { levelCode: unit.code, levelNum: unit.index + 1 }));
  } catch (e) {}
  const st = loadQuestState();
  return qs.map(q => {
    const done = st.done.indexOf(q.id) !== -1;
    const prog = st.counts[q.id] || 0;
    return { id: q.id, fa: q.fa, en: q.en, target: q.target, xp: q.xp, gems: q.gems, done: done, prog: Math.min(prog, q.target), levelCode: q.levelCode || "", levelNum: q.levelNum || 0 };
  });
}
const DAY_TAUGHT_KEY = "de-day-taught-v1";
function loadDayTaught() {
  try {
    const o = JSON.parse(localStorage.getItem(DAY_TAUGHT_KEY) || "{}");
    if (o && typeof o === "object" && o.date === fmtDate(new Date()) && Array.isArray(o.items)) return o;
  } catch (e) {}
  return { date: fmtDate(new Date()), level: todayLevel(), items: [] };
}
function saveDayTaught(o) {
  try { localStorage.setItem(DAY_TAUGHT_KEY, JSON.stringify(o)); } catch (e) {}
}
function recordDayTaught(kind, id) {
  if (!kind || !id) return loadDayTaught();
  const o = loadDayTaught();
  const found = o.items.some(it => it.kind === kind && it.id === id);
  if (!found) {
    o.items.push({ kind: kind, id: String(id), level: todayLevel() });
    saveDayTaught(o);
  }
  return o;
}
function dayTaughtCount(kind) {
  const o = loadDayTaught();
  let n = 0;
  o.items.forEach(it => { if (it.kind === kind) n++; });
  return n;
}
function grammarLevelIdForWordLevel(n) {
  const lv = GRAMMAR.levels[n - 1];
  return lv ? lv.id : "";
}
function vocabTrack(n) {
  const l = LEVELS.find(x => x.number === n) || LEVELS[0];
  const total = l.words.length;
  const done = l.words.filter(w => learned.has(w.d)).length;
  return { done: done, total: total, pct: total ? Math.round((done / total) * 100) : 0 };
}
function grammarTrack(n) {
  return grammarLevelProgress(grammarLevelIdForWordLevel(n));
}
function writingTrack(n) {
  const cefr = bandForLevel(n).toUpperCase();
  const tasks = EXAM_writingFor(cefr);
  const store = EXAM_loadStore();
  const done = tasks.filter(tk => { const s = store.writing[tk.id]; return s && typeof s.score === "number"; }).length;
  return { done: done, total: tasks.length, pct: tasks.length ? Math.round((done / tasks.length) * 100) : 0 };
}
function readingTrack(n) {
  const band = bandForLevel(n);
  const cefr = band.toUpperCase();
  const convs = CONVERSATIONS.filter(c => c.level === band);
  const stories = STORIES.filter(s => s.level === cefr);
  const texts = EXAM_readingTexts().filter(tx => tx.level === cefr);
  const doneMap = loadConvDone();
  const ach = loadAchievements();
  const store = EXAM_loadStore();
  let done = 0;
  convs.forEach(c => { if (doneMap[c.id]) done++; });
  stories.forEach(s => { if (ach.storiesDone && ach.storiesDone.indexOf(s.id) !== -1) done++; });
  texts.forEach(tx => { if (typeof store.reading[tx.id] === "number") done++; });
  const total = convs.length + stories.length + texts.length;
  return { done: done, total: total, pct: total ? Math.round((done / total) * 100) : 0 };
}
function levelTracks(n) {
  const v = vocabTrack(n);
  const g = grammarTrack(n);
  const w = writingTrack(n);
  const r = readingTrack(n);
  const allDone = v.total > 0 && v.done >= v.total && g.total > 0 && g.done >= g.total && w.total > 0 && w.done >= w.total && r.total > 0 && r.done >= r.total;
  return { level: n, vocab: v, grammar: g, writing: w, reading: r, allDone: allDone };
}
function todayLevel() {
  const pl = loadPlacement();
  const start = (pl && pl.level) ? pl.level : 1;
  for (let n = start; n <= LEVELS.length; n++) {
    if (!levelTracks(n).allDone) return n;
  }
  return LEVELS.length;
}
function nextTodayGrammar() {
  const micro = nextGrammarMicro();
  return micro ? { lv: micro.lv, ch: micro.ch.id } : null;
}
function nextTodayWriting() {
  const cefr = bandForLevel(todayLevel()).toUpperCase();
  const tasks = EXAM_writingFor(cefr);
  if (!tasks.length) return null;
  const store = EXAM_loadStore();
  const open = tasks.find(tk => { const s = store.writing[tk.id]; return !(s && typeof s.score === "number"); });
  return open || tasks[0];
}
function nextTodayReading() {
  const lvl = todayLevel();
  const conv = firstUnfinishedConv(lvl);
  if (conv) return { kind: "conv", id: conv.id };
  const cefr = bandForLevel(lvl).toUpperCase();
  const ach = loadAchievements();
  const story = STORIES.find(s => s.level === cefr && (!ach.storiesDone || ach.storiesDone.indexOf(s.id) === -1));
  if (story) return { kind: "story", id: story.id };
  const store = EXAM_loadStore();
  const tx = EXAM_readingTexts().find(t => t.level === cefr && typeof store.reading[t.id] !== "number");
  if (tx) return { kind: "text", id: tx.id };
  return null;
}

const MICRO_KEY = "de-micro-v1";
function loadMicro() {
  try {
    const o = JSON.parse(localStorage.getItem(MICRO_KEY) || "{}");
    if (o && typeof o === "object") return { grammar: (o.grammar && typeof o.grammar === "object") ? o.grammar : {} };
  } catch (e) {}
  return { grammar: {} };
}
function saveMicro(o) {
  try { localStorage.setItem(MICRO_KEY, JSON.stringify(o)); } catch (e) {}
}
function grammarChapterBlockCount(ch) {
  return grammarBodyBlocks(ch.body_fa || "").length;
}
function grammarMicroState(lvId, ch) {
  const total = grammarChapterBlockCount(ch);
  if (grammarChapterDone(ch.id)) return { lv: lvId, ch: ch, step: total, total: total, quizPending: false, chapterDone: true };
  const stored = parseInt(loadMicro().grammar[ch.id], 10) || 0;
  const step = Math.max(0, Math.min(total, stored));
  return { lv: lvId, ch: ch, step: step, total: total, quizPending: step >= total, chapterDone: false };
}
function nextGrammarMicro() {
  const doses = curriculumDoseList();
  for (let i = 0; i < doses.length; i++) {
    if (doseDone(doses[i])) continue;
    const found = grammarChapterById(doses[i].chapter);
    if (!found) continue;
    const st = grammarMicroState(found.lv.id, found.ch);
    st.dose = doses[i];
    return st;
  }
  const lastDose = doses[doses.length - 1];
  const last = lastDose ? grammarChapterById(lastDose.chapter) : null;
  if (!last) return null;
  const st = grammarMicroState(last.lv.id, last.ch);
  st.dose = lastDose;
  return st;
}
function grammarMicroProgress(levelNum) {
  const doses = curriculumDoseList().filter(d => d.sublevel === levelNum);
  const total = doses.length;
  const done = doses.filter(d => doseDone(d)).length;
  return { done: done, total: total, pct: total ? Math.round((done / total) * 100) : 0 };
}
function microQuestionFor(st) {
  const qs = grammarQuestionsForChapter(st.lv, st.ch.id);
  if (!qs.length) return null;
  return qs[st.step % qs.length];
}
function microQuestionHtml(st, q) {
  if (!q) return "";
  const en = settings.lang === "en";
  return "<section class=\"today-section micro-question\" id=\"microQuestion\">" +
    "<h3 class=\"today-section-title\">" + escapeHtml(t("microQuestion")) + "</h3>" +
    "<p class=\"grammar-explain-block grammar-explain micro-question-prompt\" dir=\"" + (en ? "ltr" : "rtl") + "\">" + escapeHtml(q.prompt) + "</p>" +
    "<div class=\"quiz-options micro-options\">" +
    q.options.map((opt, i) => "<button class=\"quiz-option micro-option\" type=\"button\" data-micro-opt=\"" + i + "\" dir=\"" + q.optionsDir + "\"><span class=\"quiz-option-num\">" + escapeHtml(num(i + 1)) + "</span><span>" + escapeHtml(opt) + "</span></button>").join("") +
    "</div><div class=\"micro-feedback\" id=\"microFeedback\" aria-live=\"polite\" hidden></div></section>";
}
let grammarDoseSession = null;
function openGrammarMicro(doseId) {
  let st = nextGrammarMicro();
  if (doseId) {
    const dose = curriculumDoseList().find(d => d.id === doseId);
    const found = dose ? grammarChapterById(dose.chapter) : null;
    if (found) {
      st = grammarMicroState(found.lv.id, found.ch);
      st.dose = dose;
    }
  }
  if (!st) { openToday(); return; }
  const dose = st.dose || null;
  let session = null;
  if (dose && st.total > 0) {
    const startStep = Math.floor(st.total * (dose.dose - 1) / dose.doses);
    const endStep = Math.max(startStep + 1, Math.ceil(st.total * dose.dose / dose.doses));
    if (!grammarDoseSession || grammarDoseSession.doseId !== dose.id || grammarDoseSession.finished) {
      grammarDoseSession = { doseId: dose.id, chapter: st.ch.id, startStep: startStep, endStep: endStep, step: startStep, answered: 0, correct: 0, totalQ: endStep - startStep, needCorrect: Math.max(1, Math.ceil((endStep - startStep) * 0.6)), finished: false, passed: false };
    }
    session = grammarDoseSession;
    st.step = Math.min(session.step, st.total - 1);
    st.quizPending = false;
    st.chapterDone = false;
  }
  const en = settings.lang === "en";
  const ch = st.ch;
  navPush("grammar-micro:" + st.lv + ":" + ch.id, navCurrentRestore());
  resetViewState();
  closeQuiz();
  todayMode = true;
  grammarMode = true;
  convMode = false;
  storyMode = false;
  activeGrammar = { lv: st.lv, ch: ch.id };
  recordLastView("today");
  const qb = $("levelQuizBtn");
  if (qb) qb.style.display = "none";
  const toolbar = document.querySelector(".toolbar");
  if (toolbar) toolbar.style.display = "none";
  const tools = $("levelTools");
  if (tools) tools.style.display = "none";
  const empty = $("empty");
  if (empty) empty.style.display = "none";
  const grid = $("grid");
  if (grid) grid.style.display = "";
  const title = en ? ch.title_en : ch.title_fa;
  const microQ = st.quizPending ? null : microQuestionFor(st);
  const stepLabel = st.quizPending
    ? t("microGrammarQuizSub", { a: title })
    : t("microGrammarSub", { a: title, b: num(st.step + 1), c: num(st.total) });
  let bodyHtml = "";
  if (st.quizPending) {
    bodyHtml = "<div class=\"grammar-block grammar-mistake\"><div class=\"grammar-block-body\"><p class=\"grammar-explain-block grammar-explain\">" + escapeHtml(stepLabel) + "</p></div></div>";
  } else {
    const blocks = grammarBodyBlocks(en ? ch.body_en : ch.body_fa);
    bodyHtml = blocks[Math.min(st.step, blocks.length - 1)] || "";
  }
  grid.innerHTML = "<div class=\"grammar-view micro-view\">" +
    "<div class=\"grammar-head\"><div class=\"grammar-head-sub\"><span class=\"grammar-chapter-chip side-badge\">" + escapeHtml(t("microStepOf", { a: num(Math.min(st.step + 1, st.total + 1)), b: num(st.total + 1) })) + "</span> <span>" + escapeHtml(t("homeMicroNote")) + "</span></div>" +
    "<h2 class=\"grammar-chapter-heading\">" + escapeHtml(title) + "</h2>" +
    "<div class=\"today-stat-line\">" + escapeHtml(stepLabel) + "</div>" +
    (session ? "<div class=\"today-stat-line micro-criteria\">" + escapeHtml(t("microCriteria", { a: num(session.totalQ), b: num(session.needCorrect) })) + "</div>" +
    "<div class=\"today-stat-line micro-progress-line\">" + escapeHtml(t("microProgressLine", { a: num(Math.min(session.answered + 1, session.totalQ)), b: num(session.totalQ), c: num(session.correct), d: num(session.needCorrect) })) + "</div>" : "") +
    "</div>" +
    "<div class=\"grammar-body micro-body\">" + bodyHtml + "</div>" +
    (st.quizPending ? "" : microQuestionHtml(st, microQ)) +
    "<div class=\"grammar-actions micro-actions\">" +
    (st.quizPending
      ? "<button class=\"quiz-btn\" type=\"button\" id=\"microQuizBtn\">" + icon("quiz", "nav-icon btn-icon") + "<span>" + escapeHtml(t("microQuizStart")) + "</span></button>"
      : "<button class=\"quiz-btn\" type=\"button\" id=\"microDoneBtn\" disabled>" + escapeHtml(t("microAnswerFirst")) + "</button>") +
    "<button class=\"quiz-close\" type=\"button\" id=\"microFullBtn\">" + escapeHtml(t("microFullChapter")) + "</button>" +
    "<button class=\"quiz-close\" type=\"button\" id=\"microBackBtn\">" + escapeHtml(t("microBackToday")) + "</button>" +
    "</div></div>";
  const countEl = $("count");
  if (countEl) countEl.textContent = t("homeStepGrammar");
  const doneBtn = $("microDoneBtn");
  if (doneBtn) doneBtn.addEventListener("click", () => {
    if (session) {
      session.step++;
      if (session.step < session.endStep) { openGrammarMicro(session.doseId); return; }
      session.finished = true;
      session.passed = session.correct >= session.needCorrect;
      if (session.passed) {
        const micro = loadMicro();
        micro.grammar[ch.id] = Math.max(parseInt(micro.grammar[ch.id], 10) || 0, Math.min(st.total, session.endStep));
        saveMicro(micro);
        recordDayTaught("grammar", ch.id);
        playFeedback("complete");
      } else {
        playFeedback("wrong");
      }
      grid.innerHTML = "<div class=\"grammar-view micro-view\"><div class=\"grammar-head\">" +
        "<h2 class=\"grammar-chapter-heading\">" + escapeHtml(t(session.passed ? "microPassTitle" : "microFailTitle")) + "</h2>" +
        "<div class=\"today-stat-line\">" + escapeHtml(t(session.passed ? "microPassBody" : "microFailBody", { a: num(session.totalQ), b: num(session.correct), c: num(session.needCorrect) })) + "</div></div>" +
        "<div class=\"grammar-actions micro-actions\">" +
        (session.passed ? "" : "<button class=\"quiz-btn\" type=\"button\" id=\"microRetryBtn\">" + escapeHtml(t("microRetry")) + "</button>") +
        "<button class=\"quiz-btn\" type=\"button\" id=\"microHomeBtn\">" + escapeHtml(t("microBackHome")) + "</button>" +
        "<button class=\"quiz-close\" type=\"button\" id=\"microFullBtn2\">" + escapeHtml(t("microFullChapter")) + "</button>" +
        "</div></div>";
      const retryBtn = $("microRetryBtn");
      if (retryBtn) retryBtn.addEventListener("click", () => { grammarDoseSession = null; openGrammarMicro(session.doseId); });
      const homeBtn = $("microHomeBtn");
      if (homeBtn) homeBtn.addEventListener("click", () => { grammarDoseSession = null; openHome(); });
      const fullBtn2 = $("microFullBtn2");
      if (fullBtn2) fullBtn2.addEventListener("click", () => openGrammarChapter(st.lv, ch.id));
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const micro = loadMicro();
    micro.grammar[ch.id] = Math.min(st.total, st.step + 1);
    saveMicro(micro);
    recordDayTaught("grammar", ch.id);
    openHome();
  });
  if (!st.quizPending) {
    const q = microQ;
    if (q) {
      grid.querySelectorAll("[data-micro-opt]").forEach(btn => {
        btn.addEventListener("click", () => {
          const chosen = parseInt(btn.dataset.microOpt, 10);
          const correct = chosen === q.correctIndex;
          if (session && !btn.dataset.microCounted) {
            grid.querySelectorAll("[data-micro-opt]").forEach(b => { b.dataset.microCounted = "1"; });
            session.answered++;
            if (correct) session.correct++;
            if (typeof pathRecordParts === "function" && typeof pathUnitsAll === "function") {
              const partUnit = pathUnitsAll().find(u => u.dose && u.dose.id === session.doseId);
              if (partUnit) pathRecordParts("u" + partUnit.index + "-1", session.answered, session.totalQ);
            }
            const pl = grid.querySelector(".micro-progress-line");
            if (pl) pl.textContent = t("microProgressLine", { a: num(Math.min(session.answered, session.totalQ)), b: num(session.totalQ), c: num(session.correct), d: num(session.needCorrect) });
          }
          playFeedback(correct ? "correct" : "wrong");
          grid.querySelectorAll("[data-micro-opt]").forEach((b, i) => {
            b.disabled = true;
            if (i === q.correctIndex) b.classList.add("correct");
            else if (i === chosen) b.classList.add("wrong");
          });
          const explain = en ? (q.explain_en || q.explain) : (q.explain_fa || q.explain);
          const fb = $("microFeedback");
          if (fb) {
            fb.hidden = false;
            fb.className = "micro-feedback " + (correct ? "correct" : "wrong");
            fb.innerHTML = "<div class=\"grammar-explain-block grammar-explain\" dir=\"" + (en ? "ltr" : "rtl") + "\"><strong>" +
              escapeHtml(t(correct ? "microCorrectWhy" : "microWrongWhy")) + "</strong> " +
              (correct ? "" : escapeHtml(q.options[q.correctIndex]) + " — ") +
              grammarInlineHtml(explain || "") + "</div>";
          }
          if (correct) {
            if (typeof awardAction === "function") awardAction("quizCorrect");
          } else {
            recordMistake({ source: "grammar-micro", skill: "grammar", key: ch.id, prompt: q.prompt, chosen: q.options[chosen], correct: q.options[q.correctIndex], explanationFa: q.explain_fa || "", explanationEn: q.explain_en || "", audioKey: q.word && q.word.d ? q.word.d : "" });
          }
          if (doneBtn) { doneBtn.disabled = false; doneBtn.textContent = t("microDoneNext"); }
          scrollDownToFeedback(fb, doneBtn);
        });
      });
    } else if (doneBtn) {
      doneBtn.disabled = false;
      doneBtn.textContent = t("microDoneNext");
    }
  }
  const quizBtn = $("microQuizBtn");
  if (quizBtn) quizBtn.addEventListener("click", () => {
    recordDayTaught("grammar", ch.id);
    const qs = grammarQuestionsForChapter(st.lv, ch.id);
    startQuiz({ id: "grammar-" + ch.id, title: t("quizGrammar") + " — " + title, questions: qs }, undefined, true);
  });
  const fullBtn = $("microFullBtn");
  if (fullBtn) fullBtn.addEventListener("click", () => openGrammarChapter(st.lv, ch.id));
  const backBtn = $("microBackBtn");
  if (backBtn) backBtn.addEventListener("click", () => openToday());
  syncNavCurrent("today");
  closeSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function openTodaySkill(kind) {
  const lvl = todayLevel();
  if (kind === "vocab") {
    if (srsDueWords().length > 0) { startDueQuiz(); return; }
    const words = plantWordsForLevel(lvl);
    if (words.length) { openPlanting(lvl); return; }
    renderToday();
    return;
  }
  if (kind === "grammar") {
    openGrammarMicro();
    return;
  }
  if (kind === "speaking") {
    recordDayTaught("speaking", "speak");
    if (typeof EXAM_openSpeakTopic === "function") EXAM_openSpeakTopic(lvl);
    else if (typeof EXAM_openSpeakTrainer === "function") EXAM_openSpeakTrainer();
    return;
  }
  if (kind === "listening") {
    recordDayTaught("listening", "dict");
    openDictation(lvl);
    return;
  }
  if (kind === "writing") {
    const task = nextTodayWriting();
    if (!task) return;
    EXAM_openWritingTask(task.id, true);
    return;
  }
  if (kind === "reading") {
    const r = nextTodayReading();
    if (!r) return;
    if (r.kind === "conv") { showConversation(r.id); return; }
    if (r.kind === "story") { recordDayTaught("reading", "story:" + r.id); showStory(r.id); return; }
    recordDayTaught("reading", "text:" + r.id);
    EXAM_openReadingText(r.id, true);
    return;
  }
}
function dayExamQuestionWord(d, f, e) {
  return { d: d || "", a: "", f: f || "", e: e || "", t: "", i: "", fp: "" };
}
function buildDayExamQuestions() {
  const taught = loadDayTaught();
  const byKind = { vocab: [], grammar: [], writing: [], reading: [] };
  taught.items.forEach(it => { if (byKind[it.kind]) byKind[it.kind].push(it.id); });
  const pools = [];
  if (byKind.vocab.length) {
    const allWords = LEVELS.reduce((a, l) => a.concat(l.words), []);
    const levelObj = LEVELS.find(l => l.number === todayLevel()) || LEVELS[0];
    const levelWords = levelObj.words;
    const qs = [];
    byKind.vocab.forEach((d, idx) => {
      const w = allWords.find(x => x.d === d);
      if (!w) return;
      const de2fa = idx % 2 === 0;
      let prompt = "";
      let options = [];
      let correctIndex = 0;
      if (de2fa) {
        const ds = pickDistractors(levelWords, w, x => x.f, 3, true);
        if (ds.length < 3) return;
        options = shuffle([w].concat(ds)).map(x => x.f);
        correctIndex = options.indexOf(w.f);
        prompt = wordDisplay(w);
      } else {
        const ds = pickDistractors(levelWords, w, x => x.d, 3, true);
        if (ds.length < 3) return;
        options = shuffle([w].concat(ds)).map(x => wordDisplay(x));
        correctIndex = options.indexOf(wordDisplay(w));
        prompt = w.f;
      }
      qs.push({ kind: de2fa ? "de2fa" : "fa2de", prompt: prompt, options: options, correctIndex: correctIndex, word: w, chosen: null, daySource: "vocab:" + w.d });
      if (w.senses) senseQuestionsFor(w, levelWords).forEach(sq => { sq.daySource = "vocab:" + w.d; qs.push(sq); });
    });
    if (qs.length) pools.push(qs);
  }
  byKind.grammar.forEach(chId => {
    const lv = GRAMMAR.levels.find(l => l.chapters.some(c => c.id === chId));
    if (!lv) return;
    const qs = grammarQuestionsForChapter(lv.id, chId).map(q => { q.daySource = "grammar:" + chId; return q; });
    if (qs.length) pools.push(qs.slice(0, 5));
  });
  byKind.writing.forEach(taskId => {
    const task = (typeof WRITING_TASKS !== "undefined") ? WRITING_TASKS.find(t => t.id === taskId) : null;
    if (!task || !task.phrases || task.phrases.length < 4) return;
    const qs = [];
    task.phrases.forEach(ph => {
      const others = shuffle(task.phrases.filter(x => x !== ph)).slice(0, 3);
      if (others.length < 3) return;
      const options = shuffle([ph].concat(others)).map(x => x.d);
      qs.push({ kind: "fa2de", prompt: ph.f, options: options, correctIndex: options.indexOf(ph.d), word: dayExamQuestionWord(ph.d, ph.f, ph.e), chosen: null, daySource: "writing:" + task.id });
    });
    if (qs.length) pools.push(qs.slice(0, 3));
  });
  byKind.reading.forEach(rid => {
    if (rid.indexOf("conv:") === 0) {
      const conv = CONVERSATIONS.find(c => c.id === rid.slice(5));
      if (!conv) return;
      const steps = EXAM_choiceStepsFor(conv.level.toUpperCase());
      const mine = steps.filter(s => s.convId === conv.id);
      const qs = mine.map(s => {
        const order = shuffle(s.step.options.map((o, i) => i));
        const opts = order.map(i => s.step.options[i].d);
        const origCorrectIdx = s.step.options.findIndex(o => o.correct);
        const correctIdx = order.indexOf(origCorrectIdx < 0 ? 0 : origCorrectIdx);
        const correct = s.step.options[origCorrectIdx < 0 ? 0 : origCorrectIdx];
        const ctx = s.ctxLines.map(l => l.d).join(" ");
        return { kind: "story", prompt: ctx || convLessonText(conv), promptDir: "ltr", sub: convTitle(conv) + " — " + t("convChoose"), options: opts, optionsDir: "ltr", correctIndex: correctIdx < 0 ? 0 : correctIdx, explain_fa: s.step.explain_fa, explain_en: s.step.explain_en, word: dayExamQuestionWord(correct.d, correct.f, correct.e), promptAudio: false, chosen: null, daySource: "reading:" + rid };
      });
      if (qs.length) pools.push(qs.slice(0, 3));
    } else if (rid.indexOf("story:") === 0) {
      const story = STORIES.find(s => s.id === rid.slice(6));
      if (!story || !story.questions) return;
      const qs = story.questions.map(q => { const qq = storyQuestion(q, story); qq.daySource = "reading:" + rid; return qq; });
      if (qs.length) pools.push(qs.slice(0, 3));
    } else if (rid.indexOf("text:") === 0) {
      const tx = EXAM_readingTexts().find(t => t.id === rid.slice(5));
      if (!tx || !tx.questions) return;
      const en = settings.lang === "en";
      const qs = tx.questions.map(q => {
        const opts = (en ? (q.oe || q.o) : q.o).slice();
        return { kind: "story", prompt: q.q, promptDir: "ltr", sub: EXAM_locText(tx), options: opts, optionsDir: "ltr", correctIndex: q.a, explain_fa: q.explain_fa, explain_en: q.explain_en, word: dayExamQuestionWord(q.o[q.a], "", ""), promptAudio: false, chosen: null, daySource: "reading:" + rid };
      });
      if (qs.length) pools.push(qs.slice(0, 3));
    }
  });
  const out = [];
  let round = 0;
  while (out.length < 20) {
    let added = false;
    pools.forEach(pool => {
      if (out.length >= 20) return;
      if (pool[round]) { out.push(pool[round]); added = true; }
    });
    if (!added) break;
    round++;
  }
  return shuffle(out);
}
function startDayExam() {
  const qs = buildDayExamQuestions();
  if (!qs.length) return;
  startQuiz({ id: "today-exam", title: t("todayExam"), questions: qs }, undefined, true);
}
const PLAN_DONE_KEY = "de-plan-done-v1";
let convFromToday = false;
function loadPlanDone() {
  try {
    const o = JSON.parse(localStorage.getItem(PLAN_DONE_KEY) || "{}");
    if (o && typeof o === "object" && o.date === fmtDate(new Date())) return o;
  } catch (e) {}
  return { date: fmtDate(new Date()), quiz: false, conv: false };
}
function savePlanDone(o) {
  try { localStorage.setItem(PLAN_DONE_KEY, JSON.stringify(o)); } catch (e) {}
}
function markPlanDone(kind) {
  const st = loadPlanDone();
  if (kind === "quiz") st.quiz = true;
  if (kind === "conv") st.conv = true;
  savePlanDone(st);
  return st;
}
const EXAM_STR = {
  fa: {
    STR_EXAM_exam: "آزمون آزمایشی",
    STR_EXAM_examSub: "آزمون شبیه‌سازی‌شده رسمی با زمان و نمره",
    STR_EXAM_examPickerTitle: "انتخاب آزمون",
    STR_EXAM_testDaf: "آزمون TestDaF",
    STR_EXAM_mock: "آزمون آزمایشی",
    STR_EXAM_mockA: "آزمون ۱",
    STR_EXAM_mockB: "آزمون ۲",
    STR_EXAM_completionTitle: "وضعیت سطح",
    STR_EXAM_levelWord: "سطح",
    STR_EXAM_level: "سطح",
    STR_EXAM_start: "شروع آزمون",
    STR_EXAM_lesen: "خواندن",
    STR_EXAM_horen: "شنیدن",
    STR_EXAM_schreiben: "نوشتن",
    STR_EXAM_sprechen: "گفتن",
    STR_EXAM_minutes: "دقیقه",
    STR_EXAM_questions: "سؤال",
    STR_EXAM_pass: "قبول",
    STR_EXAM_fail: "مردود",
    STR_EXAM_score: "نمره",
    STR_EXAM_total: "مجموع",
    STR_EXAM_grade: "رتبه",
    STR_EXAM_sehrGut: "عالی",
    STR_EXAM_gut: "خوب",
    STR_EXAM_befriedigend: "رضایت‌بخش",
    STR_EXAM_ausreichend: "کافی",
    STR_EXAM_notPassed: "قبول نشد",
    STR_EXAM_nextModule: "ماژول بعدی",
    STR_EXAM_finish: "پایان آزمون",
    STR_EXAM_result: "نتیجه آزمون",
    STR_EXAM_timeUp: "وقت تمام شد",
    STR_EXAM_timeLeft: "زمان باقی‌مانده",
    STR_EXAM_playedOnce: "یک بار پخش شد",
    STR_EXAM_noAudioYet: "صدای این متن هنوز ساخته نشده است؛ می‌توانی متن را بخوانی.",
    STR_EXAM_showScript: "نمایش متن",
    STR_EXAM_listenOnce: "فقط یک بار پخش می‌شود — اول سؤال‌ها را بخوان، بعد گوش کن.",
    STR_EXAM_selfAssess: "خودارزیابی",
    STR_EXAM_selfNote: "نوشتن و گفتن را مصحح انسانی نمره نمی‌دهد؛ خودت با چک‌لیست و پاسخ نمونه نمره بده.",
    STR_EXAM_autoCheck: "بررسی خودکار (راهنما، نه نمره)",
    STR_EXAM_autoShort: "متن کوتاه است: {a} از {b} کلمه هدف.",
    STR_EXAM_autoOkLen: "تعداد کلمه‌ها مناسب است: {a} از {b}.",
    STR_EXAM_autoLong: "متن کمی بلند است: {a} از {b} کلمه هدف.",
    STR_EXAM_autoGreet: "سلام دارد.",
    STR_EXAM_autoGreetMiss: "سلام ندارد؛ با «Hallo» یا «Liebe ...» شروع کن.",
    STR_EXAM_autoFarewell: "خداحافظی دارد.",
    STR_EXAM_autoFarewellMiss: "خداحافظی ندارد؛ با «Viele Grüße» تمام کن.",
    STR_EXAM_autoSentences: "{a} جمله.",
    STR_EXAM_autoSentencesFew: "فقط {a} جمله؛ برای این تکلیف جمله‌های بیشتری بنویس.",
    STR_EXAM_estimate: "تخمین",
    STR_EXAM_estimateNote: "این عدد یک تخمین است، نه تضمین قبولی. تنها مرجع واقعی، آزمون نمونه رسمی زمان‌دار است.",
    STR_EXAM_ready: "آماده آزمون",
    STR_EXAM_nearly: "نزدیک به آمادگی",
    STR_EXAM_notYet: "هنوز آماده نیست",
    STR_EXAM_missing: "چه چیزی کم است",
    STR_EXAM_cando: "می‌توانم…",
    STR_EXAM_skills: "تسلط به‌ازای هر مهارت",
    STR_EXAM_words: "واژه",
    STR_EXAM_grammar: "گرامر",
    STR_EXAM_stories: "داستان",
    STR_EXAM_convs: "مکالمه",
    STR_EXAM_reading: "خواندن",
    STR_EXAM_writing: "نوشتن",
    STR_EXAM_listening: "شنیدن",
    STR_EXAM_speaking: "گفتن",
    STR_EXAM_notStarted: "شروع نشده",
    STR_EXAM_best: "بهترین نمره",
    STR_EXAM_tdn: "TDN",
    STR_EXAM_tdnTarget: "بیشتر دانشگاه‌ها در هر چهار بخش TDN 4 می‌خواهند.",
    STR_EXAM_tdnBelow: "زیر TDN 3",
    STR_EXAM_complete: "پایان سطح",
    STR_EXAM_completeSub: "بعد از اتمام این سطح در چه وضعیتی هستی؟",
    STR_EXAM_readBank: "بانک خواندن",
    STR_EXAM_writeShop: "کارگاه نوشتن",
    STR_EXAM_writeGuideTitle: "راهنمای کارگاه",
    STR_EXAM_writeGuide1: "موضوع را بخوان و نکته‌های محتوایی را انتخاب کن.",
    STR_EXAM_writeGuide2: "متن را به آلمانی بنویس؛ از بانک عبارت‌ها کمک بگیر.",
    STR_EXAM_writeGuide3: "اول بنویس، بعد با پاسخ نمونه و جدول نمره خودت را بسنج.",
    STR_EXAM_listenBank: "بانک شنیدن",
    STR_EXAM_speakTrainer: "مربی گفتن",
    STR_EXAM_sprach: "تمرین Sprachbausteine",
    STR_EXAM_sprachSub: "جای خالی گرامر و واژه — مثل telc",
    STR_EXAM_round: "دور",
    STR_EXAM_startRound: "شروع دور",
    STR_EXAM_gapFill: "جای خالی",
    STR_EXAM_mcq: "چندگزینه‌ای",
    STR_EXAM_trueFalse: "درست / غلط",
    STR_EXAM_matching: "تطبیق",
    STR_EXAM_authorMatch: "تطبیق با نویسنده",
    STR_EXAM_wordCount: "تعداد کلمه",
    STR_EXAM_targetWords: "هدف",
    STR_EXAM_model: "پاسخ نمونه",
    STR_EXAM_showModel: "نمایش پاسخ نمونه",
    STR_EXAM_hideModel: "پنهان کردن پاسخ نمونه",
    STR_EXAM_phrases: "بانک عبارت‌ها",
    STR_EXAM_insertPhrase: "برای درج، روی عبارت بزن",
    STR_EXAM_leitpunkte: "نکته‌های محتوایی",
    STR_EXAM_rubric: "معیار نمره‌دهی",
    STR_EXAM_submit: "ثبت و نمره‌دهی",
    STR_EXAM_saved: "ذخیره شد",
    STR_EXAM_speakMin: "دست‌کم یک دقیقه حرف زدم",
    STR_EXAM_speakPoints: "همه نکته‌ها را پوشش دادم",
    STR_EXAM_speakConnectors: "از رابط‌ها استفاده کردم",
    STR_EXAM_recordHint: "صدایت را با گوشی ضبط کن و با مدل مقایسه کن؛ برنامه صدا را نمره نمی‌دهد.",
    STR_EXAM_timer: "زمان‌سنج",
    STR_EXAM_min1: "۱ دقیقه",
    STR_EXAM_min2: "۲ دقیقه",
    STR_EXAM_min5: "۵ دقیقه",
    STR_EXAM_intro: "مقدمه",
    STR_EXAM_mainPart: "بخش اصلی",
    STR_EXAM_conclusion: "نتیجه‌گیری",
    STR_EXAM_topic: "موضوع",
    STR_EXAM_practice: "تمرین",
    STR_EXAM_back: "بازگشت",
    STR_EXAM_tryAgain: "تلاش دوباره",
    STR_EXAM_wordsLeft: "واژه یاد نگرفته‌ای",
    STR_EXAM_grammarLeft: "آزمون گرامر این سطح مانده",
    STR_EXAM_storiesLeft: "داستان نخوانده‌ای",
    STR_EXAM_convsLeft: "مکالمه کامل نکرده‌ای",
    STR_EXAM_readingLeft: "متن خواندن مانده",
    STR_EXAM_writingLeft: "تکلیف نوشتن مانده",
    STR_EXAM_listeningLeft: "تمرین شنیدن مانده",
    STR_EXAM_speakingLeft: "تمرین گفتن مانده",
    STR_EXAM_yourText: "متن تو",
    STR_EXAM_typeHere: "اینجا بنویس…",
    STR_EXAM_scoreOutOf: "از ۱۰۰",
    STR_EXAM_correct: "درست",
    STR_EXAM_wrong: "غلط",
    STR_EXAM_next: "بعدی",
    STR_EXAM_review: "مرور پاسخ‌ها",
    STR_EXAM_showAnswers: "نمایش پاسخ‌ها",
    STR_EXAM_hideAnswers: "پنهان کردن پاسخ‌ها",
    STR_EXAM_noData: "هنوز داده‌ای نیست",
    STR_EXAM_chooseLevel: "سطح را انتخاب کن",
    STR_EXAM_chooseTask: "تکلیف را انتخاب کن",
    STR_EXAM_chooseText: "متن را انتخاب کن",
    STR_EXAM_chooseTopic: "موضوع را انتخاب کن",
    STR_EXAM_summary: "خلاصه",
    STR_EXAM_showSummary: "نمایش خلاصه",
    STR_EXAM_hideSummary: "پنهان کردن خلاصه",
    STR_EXAM_questionOf: "سؤال",
    STR_EXAM_of: "از",
    STR_EXAM_module: "ماژول",
    STR_EXAM_explanation: "توضیح",
    STR_EXAM_timerStop: "توقف زمان‌سنج",
    STR_EXAM_moduleIntro: "در این ماژول",
    STR_EXAM_schreibenNote: "هر تکلیف را بنویس، بعد با روبریک به خودت نمره بده.",
    STR_EXAM_sprechenNote: "گفتن را نمی‌شود آفلاین نمره داد؛ این تمرین برای ساخت مهارت است.",
    STR_EXAM_tdnNote: "TDN 3 یعنی B2، TDN 4 یعنی B2 بالا تا C1، TDN 5 یعنی C1 قوی.",
    STR_EXAM_listeningNote: "در آزمون واقعی صدا فقط یک یا دو بار پخش می‌شود.",
    STR_EXAM_sprachDone: "دور کامل شد",
    STR_EXAM_candoDone: "انجام شد",
    STR_EXAM_candoAuto: "خودکار",
    STR_EXAM_continue: "ادامه",
    STR_EXAM_quit: "خروج از آزمون",
    STR_EXAM_play: "پخش",
    STR_EXAM_playSlow: "پخش آهسته",
    STR_EXAM_text: "متن",
    STR_EXAM_paragraph: "پاراگراف",
    STR_EXAM_levelComplete: "وضعیت پایان سطح",
    STR_EXAM_examDone: "آزمون کامل شد",
    STR_EXAM_moduleDone: "ماژول کامل شد",
    STR_EXAM_writeFirst: "اول بنویس، بعد نمره بده",
    STR_EXAM_rubricTask: "تکمیل تکلیف",
    STR_EXAM_rubricCoherence: "انسجام",
    STR_EXAM_rubricVocab: "واژگان",
    STR_EXAM_rubricGrammar: "ساختار دستوری",
    STR_EXAM_announce: "اطلاعیه",
    STR_EXAM_interview: "مصاحبه",
    STR_EXAM_lecture: "سخنرانی",
    STR_EXAM_dialogue: "دیالوگ",
    STR_EXAM_announcement: "اطلاعیه",
    STR_EXAM_news: "خبر",
    STR_EXAM_sessions: "جلسه تمرین",
    STR_EXAM_speakSelfNote: "خودارزیابی گفتن همیشه خودارزیابی است و نمره واقعی ندارد."
  },
  en: {
    STR_EXAM_exam: "Mock exam",
    STR_EXAM_examSub: "Official-style mock exam with timer and score",
    STR_EXAM_examPickerTitle: "Choose an exam",
    STR_EXAM_testDaf: "TestDaF exam",
    STR_EXAM_mock: "Mock exam",
    STR_EXAM_mockA: "Exam 1",
    STR_EXAM_mockB: "Exam 2",
    STR_EXAM_completionTitle: "Level status",
    STR_EXAM_levelWord: "Level",
    STR_EXAM_level: "Level",
    STR_EXAM_start: "Start exam",
    STR_EXAM_lesen: "Reading",
    STR_EXAM_horen: "Listening",
    STR_EXAM_schreiben: "Writing",
    STR_EXAM_sprechen: "Speaking",
    STR_EXAM_minutes: "minutes",
    STR_EXAM_questions: "questions",
    STR_EXAM_pass: "Pass",
    STR_EXAM_fail: "Fail",
    STR_EXAM_score: "Score",
    STR_EXAM_total: "Total",
    STR_EXAM_grade: "Grade",
    STR_EXAM_sehrGut: "Very good",
    STR_EXAM_gut: "Good",
    STR_EXAM_befriedigend: "Satisfactory",
    STR_EXAM_ausreichend: "Sufficient",
    STR_EXAM_notPassed: "Not passed",
    STR_EXAM_nextModule: "Next module",
    STR_EXAM_finish: "Finish exam",
    STR_EXAM_result: "Exam result",
    STR_EXAM_timeUp: "Time is up",
    STR_EXAM_timeLeft: "Time left",
    STR_EXAM_playedOnce: "Played once",
    STR_EXAM_noAudioYet: "Audio for this text is not built yet; you can read the text.",
    STR_EXAM_showScript: "Show script",
    STR_EXAM_listenOnce: "It plays only once — read the questions first, then listen.",
    STR_EXAM_selfAssess: "Self-assessment",
    STR_EXAM_selfNote: "No human examiner scores writing and speaking; score yourself with the checklist and the model answer.",
    STR_EXAM_autoCheck: "Automatic check (hints, not a score)",
    STR_EXAM_autoShort: "Text is short: {a} of {b} target words.",
    STR_EXAM_autoOkLen: "Word count is on target: {a} of {b}.",
    STR_EXAM_autoLong: "Text is a bit long: {a} of {b} target words.",
    STR_EXAM_autoGreet: "Has a greeting.",
    STR_EXAM_autoGreetMiss: "No greeting; start with “Hallo” or “Liebe ...”.",
    STR_EXAM_autoFarewell: "Has a farewell.",
    STR_EXAM_autoFarewellMiss: "No farewell; end with “Viele Grüße”.",
    STR_EXAM_autoSentences: "{a} sentences.",
    STR_EXAM_autoSentencesFew: "Only {a} sentences; write more sentences for this task.",
    STR_EXAM_estimate: "Estimate",
    STR_EXAM_estimateNote: "This number is an estimate, not a guarantee of passing. The only real reference is a timed official sample exam.",
    STR_EXAM_ready: "Ready for the exam",
    STR_EXAM_nearly: "Nearly ready",
    STR_EXAM_notYet: "Not ready yet",
    STR_EXAM_missing: "What is missing",
    STR_EXAM_cando: "I can…",
    STR_EXAM_skills: "Mastery per skill",
    STR_EXAM_words: "Words",
    STR_EXAM_grammar: "Grammar",
    STR_EXAM_stories: "Stories",
    STR_EXAM_convs: "Conversations",
    STR_EXAM_reading: "Reading",
    STR_EXAM_writing: "Writing",
    STR_EXAM_listening: "Listening",
    STR_EXAM_speaking: "Speaking",
    STR_EXAM_notStarted: "Not started",
    STR_EXAM_best: "Best score",
    STR_EXAM_tdn: "TDN",
    STR_EXAM_tdnTarget: "Most universities want TDN 4 in all four parts.",
    STR_EXAM_tdnBelow: "Below TDN 3",
    STR_EXAM_complete: "Level completion",
    STR_EXAM_completeSub: "Where do you stand after finishing this level?",
    STR_EXAM_readBank: "Reading bank",
    STR_EXAM_writeShop: "Writing workshop",
    STR_EXAM_writeGuideTitle: "Workshop guide",
    STR_EXAM_writeGuide1: "Read the topic and pick the content points to cover.",
    STR_EXAM_writeGuide2: "Write the text in German; use the phrase bank for help.",
    STR_EXAM_writeGuide3: "Write first, then compare with the model answer and score yourself.",
    STR_EXAM_listenBank: "Listening bank",
    STR_EXAM_speakTrainer: "Speaking trainer",
    STR_EXAM_sprach: "Sprachbausteine practice",
    STR_EXAM_sprachSub: "Grammar and vocabulary gap-fill — like telc",
    STR_EXAM_round: "Round",
    STR_EXAM_startRound: "Start round",
    STR_EXAM_gapFill: "Gap-fill",
    STR_EXAM_mcq: "Multiple choice",
    STR_EXAM_trueFalse: "True / False",
    STR_EXAM_matching: "Matching",
    STR_EXAM_authorMatch: "Author matching",
    STR_EXAM_wordCount: "Word count",
    STR_EXAM_targetWords: "Target",
    STR_EXAM_model: "Model answer",
    STR_EXAM_showModel: "Show model answer",
    STR_EXAM_hideModel: "Hide model answer",
    STR_EXAM_phrases: "Phrase bank",
    STR_EXAM_insertPhrase: "Tap a phrase to insert it",
    STR_EXAM_leitpunkte: "Content points",
    STR_EXAM_rubric: "Scoring criteria",
    STR_EXAM_submit: "Submit and score",
    STR_EXAM_saved: "Saved",
    STR_EXAM_speakMin: "I spoke for at least one minute",
    STR_EXAM_speakPoints: "I covered all the points",
    STR_EXAM_speakConnectors: "I used connectors",
    STR_EXAM_recordHint: "Record yourself with your phone and compare with the model; the app does not score your voice.",
    STR_EXAM_timer: "Timer",
    STR_EXAM_min1: "1 minute",
    STR_EXAM_min2: "2 minutes",
    STR_EXAM_min5: "5 minutes",
    STR_EXAM_intro: "Introduction",
    STR_EXAM_mainPart: "Main part",
    STR_EXAM_conclusion: "Conclusion",
    STR_EXAM_topic: "Topic",
    STR_EXAM_practice: "Practice",
    STR_EXAM_back: "Back",
    STR_EXAM_tryAgain: "Try again",
    STR_EXAM_wordsLeft: "words not learned yet",
    STR_EXAM_grammarLeft: "grammar quizzes of this level left",
    STR_EXAM_storiesLeft: "stories not read yet",
    STR_EXAM_convsLeft: "conversations not finished yet",
    STR_EXAM_readingLeft: "reading texts left",
    STR_EXAM_writingLeft: "writing tasks left",
    STR_EXAM_listeningLeft: "listening exercises left",
    STR_EXAM_speakingLeft: "speaking exercises left",
    STR_EXAM_yourText: "Your text",
    STR_EXAM_typeHere: "Write here…",
    STR_EXAM_scoreOutOf: "out of 100",
    STR_EXAM_correct: "Correct",
    STR_EXAM_wrong: "Wrong",
    STR_EXAM_next: "Next",
    STR_EXAM_review: "Review answers",
    STR_EXAM_showAnswers: "Show answers",
    STR_EXAM_hideAnswers: "Hide answers",
    STR_EXAM_noData: "No data yet",
    STR_EXAM_chooseLevel: "Choose a level",
    STR_EXAM_chooseTask: "Choose a task",
    STR_EXAM_chooseText: "Choose a text",
    STR_EXAM_chooseTopic: "Choose a topic",
    STR_EXAM_summary: "Summary",
    STR_EXAM_showSummary: "Show summary",
    STR_EXAM_hideSummary: "Hide summary",
    STR_EXAM_questionOf: "Question",
    STR_EXAM_of: "of",
    STR_EXAM_module: "Module",
    STR_EXAM_explanation: "Explanation",
    STR_EXAM_timerStop: "Stop timer",
    STR_EXAM_moduleIntro: "In this module",
    STR_EXAM_schreibenNote: "Write each task, then score yourself with the rubric.",
    STR_EXAM_sprechenNote: "Speaking cannot be scored offline; this practice builds the skill.",
    STR_EXAM_tdnNote: "TDN 3 means B2, TDN 4 means upper B2 to C1, TDN 5 means strong C1.",
    STR_EXAM_listeningNote: "In the real exam the audio plays only once or twice.",
    STR_EXAM_sprachDone: "Round finished",
    STR_EXAM_candoDone: "Done",
    STR_EXAM_candoAuto: "Automatic",
    STR_EXAM_continue: "Continue",
    STR_EXAM_quit: "Quit exam",
    STR_EXAM_play: "Play",
    STR_EXAM_playSlow: "Play slowly",
    STR_EXAM_text: "Text",
    STR_EXAM_paragraph: "Paragraph",
    STR_EXAM_levelComplete: "Level completion status",
    STR_EXAM_examDone: "Exam finished",
    STR_EXAM_moduleDone: "Module finished",
    STR_EXAM_writeFirst: "Write first, then score yourself",
    STR_EXAM_rubricTask: "Task completion",
    STR_EXAM_rubricCoherence: "Coherence",
    STR_EXAM_rubricVocab: "Vocabulary",
    STR_EXAM_rubricGrammar: "Grammar structures",
    STR_EXAM_announce: "Announcement",
    STR_EXAM_interview: "Interview",
    STR_EXAM_lecture: "Lecture",
    STR_EXAM_dialogue: "Dialogue",
    STR_EXAM_announcement: "Announcement",
    STR_EXAM_news: "News report",
    STR_EXAM_sessions: "practice sessions",
    STR_EXAM_speakSelfNote: "Speaking self-assessment is always self-assessment and is not a real score."
  }
};
function EXAM_t(k, vars) {
  const lang = (typeof settings !== "undefined" && settings && settings.lang === "en") ? "en" : "fa";
  let s = (EXAM_STR[lang] && EXAM_STR[lang][k]) || (EXAM_STR.fa && EXAM_STR.fa[k]) || k;
  if (lang !== "en" && typeof isoLatinRuns === "function") s = isoLatinRuns(s);
  if (vars) {
    Object.keys(vars).forEach(key => { s = s.split("{" + key + "}").join(String(vars[key])); });
  }
  return s;
}
function EXAM_listenTypeLabel(type) {
  const key = "STR_EXAM_" + String(type || "");
  const lang = (typeof settings !== "undefined" && settings && settings.lang === "en") ? "en" : "fa";
  if ((EXAM_STR[lang] && EXAM_STR[lang][key]) || (EXAM_STR.fa && EXAM_STR.fa[key])) return EXAM_t(key);
  return EXAM_t("STR_EXAM_listening");
}
function EXAM_num(n) {
  if (typeof num === "function") return num(n);
  return String(n);
}
function EXAM_el(id) {
  if (typeof $ === "function") return $(id);
  if (typeof document !== "undefined") return document.getElementById(id);
  return null;
}
function EXAM_wordCount(s) {
  const t = String(s || "").replace(/\s+/g, " ").trim();
  return t ? t.split(" ").length : 0;
}
function EXAM_cefrOf(n) {
  const x = parseInt(n, 10) || 1;
  if (x <= 2) return "A1";
  if (x <= 4) return "A2";
  if (x <= 6) return "B1";
  if (x <= 8) return "B2";
  return "C1";
}
const EXAM_TIMES = {
  lesen: { A1: 25, A2: 30, B1: 65, B2: 65, C1: 65 },
  horen: { A1: 20, A2: 30, B1: 40, B2: 40, C1: 40 },
  schreiben: { A1: 20, A2: 30, B1: 60, B2: 75, C1: 75 },
  sprechen: { A1: 15, A2: 15, B1: 15, B2: 15, C1: 20 }
};
const EXAM_QCOUNTS = { A1: 15, A2: 20, B1: 30, B2: 30, C1: 30 };
const EXAM_GRAMMAR_IDS = { 1: ["a11"], 2: ["a12"], 3: ["a21"], 4: ["a22"], 5: ["b11"], 6: ["b12"], 7: ["b21"], 8: ["b22"], 9: ["c11"], 10: ["c12"] };
const EXAM_MODULE_ORDER = ["lesen", "horen", "schreiben", "sprechen"];
const EXAM_MODULE_KEYS = { lesen: "STR_EXAM_lesen", horen: "STR_EXAM_horen", schreiben: "STR_EXAM_schreiben", sprechen: "STR_EXAM_sprechen" };
const EXAM_STORE_KEY = "de-exam-v1";
const EXAM_SPEAK_TOPICS = [
  { level: 1, de: "Meine Familie", fa: "خانواده من", en: "My family" },
  { level: 2, de: "Mein Tagesablauf", fa: "برنامه روزانه من", en: "My daily routine" },
  { level: 3, de: "Mein letzter Urlaub", fa: "آخرین سفر من", en: "My last holiday" },
  { level: 4, de: "Meine Stadt", fa: "شهر من", en: "My town" },
  { level: 5, de: "Homeoffice — Vor- und Nachteile", fa: "کار در خانه — مزایا و معایب", en: "Working from home — advantages and disadvantages" },
  { level: 6, de: "Soziale Medien — Chance oder Gefahr?", fa: "شبکه‌های اجتماعی — فرصت یا خطر؟", en: "Social media — opportunity or danger?" },
  { level: 7, de: "Sollte man Autos aus der Innenstadt verbannen?", fa: "آیا باید خودروها را از مرکز شهر بیرون کرد؟", en: "Should cars be banned from the city centre?" },
  { level: 8, de: "Künstliche Intelligenz in der Schule", fa: "هوش مصنوعی در مدرسه", en: "Artificial intelligence at school" },
  { level: 9, de: "Die Vier-Tage-Woche — ein Modell für die Zukunft?", fa: "هفته کاری چهارروزه — مدلی برای آینده؟", en: "The four-day week — a model for the future?" },
  { level: 10, de: "Demokratie im digitalen Zeitalter", fa: "دموکراسی در عصر دیجیتال", en: "Democracy in the digital age" }
];
const EXAM_SPEAK_HINTS = {
  intro: [
    { de: "Heute möchte ich über … sprechen.", fa: "امروز می‌خواهم درباره … صحبت کنم.", en: "Today I would like to talk about …" },
    { de: "Mein Thema ist …", fa: "موضوع من … است.", en: "My topic is …" },
    { de: "Zuerst möchte ich … vorstellen.", fa: "اول می‌خواهم … را معرفی کنم.", en: "First I would like to present …" }
  ],
  main: [
    { de: "Einerseits …, andererseits …", fa: "از یک طرف …، از طرف دیگر …", en: "On the one hand …, on the other hand …" },
    { de: "Ein weiterer Punkt ist …", fa: "نکته دیگر … است.", en: "Another point is …" },
    { de: "Zum Beispiel …", fa: "برای مثال …", en: "For example …" }
  ],
  end: [
    { de: "Zusammenfassend kann man sagen, dass …", fa: "در مجموع می‌توان گفت که …", en: "In summary, one can say that …" },
    { de: "Meiner Meinung nach …", fa: "به نظر من …", en: "In my opinion …" },
    { de: "Vielen Dank für Ihre Aufmerksamkeit.", fa: "از توجه شما سپاسگزارم.", en: "Thank you for your attention." }
  ]
};
const EXAM_TDAF_SPEAK = [
  { id: "td-sp1", de: "Informationen einholen", fa: "گرفتن اطلاعات", en: "Asking for information", prompt_de: "Sie möchten an Ihrer Universität einen Sprachkurs besuchen. Rufen Sie im Sprachenzentrum an und fragen Sie nach Kurszeiten, Kosten und Anmeldung.", prompt_fa: "می‌خواهید در دانشگاه خود در یک دوره زبان شرکت کنید. با مرکز زبان تماس بگیرید و درباره زمان کلاس‌ها، هزینه و ثبت‌نام سؤال کنید.", prompt_en: "You would like to take a language course at your university. Call the language centre and ask about course times, costs and registration." },
  { id: "td-sp2", de: "Ein Schaubild beschreiben", fa: "توصیف نمودار", en: "Describing a chart", prompt_de: "Beschreiben Sie ein Schaubild zum Thema „Studierende und Nebenjobs“: Wie viele Studierende arbeiten neben dem Studium, und in welchen Bereichen?", prompt_fa: "نموداری درباره «دانشجویان و کار پاره‌وقت» را توصیف کنید: چند دانشجو کنار تحصیل کار می‌کنند و در چه زمینه‌هایی؟", prompt_en: "Describe a chart on “Students and part-time jobs”: how many students work alongside their studies, and in which areas?" },
  { id: "td-sp3", de: "Etwas zusammenfassen", fa: "خلاصه کردن", en: "Summarising something", prompt_de: "Fassen Sie einen kurzen Text über das Auslandsstudium zusammen: Welche Vorteile und welche Probleme werden genannt?", prompt_fa: "یک متن کوتاه درباره تحصیل در خارج را خلاصه کنید: چه مزایا و چه مشکلاتی گفته شده است؟", prompt_en: "Summarise a short text about studying abroad: which advantages and which problems are mentioned?" },
  { id: "td-sp4", de: "Meinung äußern und begründen", fa: "ابراز نظر و دلیل آوردن", en: "Expressing and justifying an opinion", prompt_de: "Sollten Vorlesungen an der Universität aufgezeichnet werden? Äußern Sie Ihre Meinung und begründen Sie sie.", prompt_fa: "آیا سخنرانی‌های دانشگاه باید ضبط شوند؟ نظر خود را بگویید و دلیل بیاورید.", prompt_en: "Should university lectures be recorded? Express your opinion and justify it." },
  { id: "td-sp5", de: "Stellung nehmen", fa: "موضع‌گیری", en: "Taking a position", prompt_de: "Studiengebühren: Sind Sie dafür oder dagegen? Nehmen Sie Stellung und nennen Sie Argumente.", prompt_fa: "شهریه دانشگاه: موافق هستید یا مخالف؟ موضع بگیرید و استدلال بیاورید.", prompt_en: "Tuition fees: are you for or against them? Take a position and give arguments." },
  { id: "td-sp6", de: "Einen Rat geben", fa: "مشاوره دادن", en: "Giving advice", prompt_de: "Ein neuer Student sucht eine Wohnung in Ihrer Stadt. Geben Sie ihm einen Rat: Wo soll er suchen, worauf soll er achten?", prompt_fa: "یک دانشجوی تازه‌وارد در شهر شما دنبال خانه می‌گردد. به او مشاوره بدهید: کجا جستجو کند و به چه چیزی دقت کند؟", prompt_en: "A new student is looking for a flat in your town. Advise them: where should they look, and what should they watch out for?" },
  { id: "td-sp7", de: "Möglichkeiten abwägen und eine Hypothese aufstellen", fa: "سنجش گزینه‌ها و فرضیه‌سازی", en: "Weighing options and hypothesising", prompt_de: "Vergleichen Sie zwei Studienmodelle — Vollzeitstudium und Teilzeitstudium — und stellen Sie eine Hypothese auf: Wie wird das Studium in zehn Jahren aussehen?", prompt_fa: "دو مدل تحصیل — تمام‌وقت و پاره‌وقت — را مقایسه کنید و یک فرضیه بسازید: تحصیل در ده سال آینده چگونه خواهد بود؟", prompt_en: "Compare two study models — full-time and part-time study — and put forward a hypothesis: what will studying look like in ten years?" }
];
const EXAM_CANDO = {
  A1: [
    { fa: "می‌توانم خودم و دیگران را معرفی کنم و درباره جزئیات شخصی سؤال بپرسم و پاسخ دهم.", en: "I can introduce myself and others and ask and answer questions about personal details.", auto: "conv:cv01" },
    { fa: "عبارات آشنا و روزمره و جمله‌های بسیار پایه را می‌فهمم و به کار می‌برم.", en: "I can understand and use familiar everyday expressions and very basic phrases.", auto: null },
    { fa: "می‌توانم یک فرم ساده را پر کنم و یک پیام کوتاه بنویسم.", en: "I can fill in a simple form and write a short message.", auto: "writing:w-a1-message" },
    { fa: "اگر طرف مقابلم آهسته و واضح حرف بزند، به‌صورت ساده با او تعامل می‌کنم.", en: "I can interact in a simple way if the other person speaks slowly and clearly.", auto: "conv:cv02" },
    { fa: "می‌توانم اعداد، ساعت و قیمت‌ها را بفهمم و بگویم.", en: "I can understand and say numbers, times and prices.", auto: null }
  ],
  A2: [
    { fa: "جمله‌ها و عبارات پرکاربرد درباره خانواده، خرید، محل زندگی و شغل را می‌فهمم.", en: "I can understand sentences and frequently used expressions about family, shopping, where I live and work.", auto: null },
    { fa: "در تکلیف‌های ساده و روزمره درباره موضوعات آشنا ارتباط برقرار می‌کنم.", en: "I can communicate in simple and routine tasks about familiar topics.", auto: "conv:cv09" },
    { fa: "می‌توانم پیشینه و محیط اطرافم و نیازهای فوری خودم را با جملات ساده توصیف کنم.", en: "I can describe my background, immediate environment and urgent needs in simple sentences.", auto: null },
    { fa: "می‌توانم یک ایمیل کوتاه و یک پیام متنی بنویسم.", en: "I can write a short email and a text message.", auto: "writing:w-a2-email" },
    { fa: "می‌توانم درباره خودم حرف بزنم و با کسی برای انجام کاری برنامه‌ریزی کنم.", en: "I can talk about myself and make plans with someone.", auto: "conv:cv10" }
  ],
  B1: [
    { fa: "نکته‌های اصلی متن‌های استاندارد و واضح درباره کار، مدرسه و اوقات فراغت را می‌فهمم.", en: "I can understand the main points of clear standard input on work, school and leisure.", auto: null },
    { fa: "با بیشتر موقعیت‌های سفر در کشور آلمانی‌زبان کنار می‌آیم.", en: "I can deal with most situations while travelling in a German-speaking country.", auto: "conv:cv19" },
    { fa: "می‌توانم متن پیوسته ساده درباره موضوعات آشنا بنویسم و نظر و برنامه‌ام را با دلیل توضیح دهم.", en: "I can write simple connected text on familiar topics and explain opinions and plans with reasons.", auto: "writing:w-b1-email" },
    { fa: "می‌توانم تجربه‌ها، رؤیاها و آرزوهایم را توصیف کنم.", en: "I can describe experiences, dreams and ambitions.", auto: null },
    { fa: "می‌توانم یک ارائه کوتاه بدهم و درباره آن بحث کنم.", en: "I can give a short presentation and discuss it.", auto: "speak:5" }
  ],
  B2: [
    { fa: "ایده‌های اصلی متن‌های پیچیده درباره موضوعات عینی و انتزاعی را می‌فهمم.", en: "I can understand the main ideas of complex text on concrete and abstract topics.", auto: null },
    { fa: "با روانی و خودجوشی کافی حرف می‌زنم که گفتگو با بومی‌زبان بدون فشار پیش برود.", en: "I can interact with fluency and spontaneity so that conversation with native speakers flows naturally.", auto: "conv:cv27" },
    { fa: "می‌توانم متن واضح و مفصل بنویسم و مزایا و معایب گزینه‌ها را با دلیل توضیح دهم.", en: "I can write clear, detailed text and explain the advantages and disadvantages of options with reasons.", auto: "writing:w-b2-forum" },
    { fa: "می‌توانم در یک بحث موضع بگیرم و از آن دفاع کنم.", en: "I can take a position in a discussion and defend it.", auto: "speak:7" },
    { fa: "می‌توانم مقاله و متن تخصصی رشته خودم را بخوانم و بفهمم.", en: "I can read and understand articles and specialist texts in my own field.", auto: null }
  ],
  C1: [
    { fa: "طیف وسیعی از متن‌های بلند و دشوار را می‌فهمم و معنای ضمنی را تشخیص می‌دهم.", en: "I can understand a wide range of demanding, longer texts and recognise implicit meaning.", auto: null },
    { fa: "روان و خودجوش و بدون جستجوی محسوس برای عبارت‌ها حرف می‌زنم.", en: "I can express myself fluently and spontaneously without much obvious searching for expressions.", auto: "conv:cv33" },
    { fa: "می‌توانم متن واضح، خوش‌ساخت و مفصل درباره موضوعات پیچیده بنویسم.", en: "I can write clear, well-structured, detailed text on complex subjects.", auto: "writing:w-c1-forum" },
    { fa: "زبان را به‌صورت انعطاف‌پذیر و مؤثر برای مقاصد اجتماعی، آکادمیک و حرفه‌ای به کار می‌برم.", en: "I can use language flexibly and effectively for social, academic and professional purposes.", auto: null },
    { fa: "می‌توانم یک سخنرانی چنددقیقه‌ای بدهم و در بحث‌های بحث‌برانگیز شرکت کنم.", en: "I can give a talk of several minutes and take part in controversial discussions.", auto: "speak:9" }
  ]
};
const EXAM_LISTEN = [
  {
    id: "li-a1-dialog", level: "A1", type: "dialogue",
    title_fa: "در نانوایی", title_en: "At the bakery",
    script: "Guten Morgen! Was darf es sein?\nGuten Morgen! Ich hätte gern zwei Brötchen und ein Brot, bitte.\nGerne. Sonst noch etwas?\nNein, danke. Was kostet das?\nDas macht vier Euro fünfzig.\nHier, bitte. Fünf Euro.\nDanke. Und fünfzig Cent zurück. Einen schönen Tag noch!\nDanke, Ihnen auch! Oh, und noch ein Stück Kuchen, bitte. Welchen Kuchen haben Sie heute?\nWir haben Apfelkuchen und Schokokuchen.\nDann nehme ich ein Stück Apfelkuchen.\nGerne. Das sind dann sechs Euro.\nHier, bitte. Stimmt so.\nVielen Dank! Auf Wiedersehen!",
    questions: [
      { q: "Was kauft die Kundin zuerst?", qe: "What does the customer buy first?", o: ["Zwei Brötchen und ein Brot", "Nur einen Kuchen", "Drei Brötchen und Milch", "Ein Brot und Kaffee"], oe: ["Two rolls and a loaf of bread", "Only a piece of cake", "Three rolls and milk", "Bread and coffee"], a: 0, explain_fa: "مشتری اول می‌گوید: «Ich hätte gern zwei Brötchen und ein Brot, bitte.» یعنی دو نان رول و یک نان می‌خواهد؛ کیک را بعداً و جداگانه اضافه می‌کند، پس گزینهٔ درست همان خرید اول است.", explain_en: "The customer first says: \"Ich hätte gern zwei Brötchen und ein Brot, bitte.\" That is, two rolls and one loaf of bread; she only adds the cake later, so the correct answer is her first purchase." },
      { q: "Wie viel kostet alles am Anfang?", qe: "How much does everything cost at first?", o: ["Vier Euro fünfzig", "Sechs Euro", "Fünf Euro", "Drei Euro fünfzig"], oe: ["Four euros fifty", "Six euros", "Five euros", "Three euros fifty"], a: 0, explain_fa: "فروشنده بعد از خرید اول می‌گوید: «Das macht vier Euro fünfzig.» پس قیمت اولیه چهار یورو و پنجاه سنت است؛ شش یورو قیمت نهایی بعد از اضافه‌شدن کیک است.", explain_en: "After the first purchase the seller says: \"Das macht vier Euro fünfzig.\" So the first total is four euros fifty; six euros is only the final total after the cake is added." },
      { q: "Welchen Kuchen nimmt die Kundin?", qe: "Which cake does the customer take?", o: ["Apfelkuchen", "Schokokuchen", "Erdbeerkuchen", "Keinen Kuchen"], oe: ["Apple cake", "Chocolate cake", "Strawberry cake", "No cake"], a: 0, explain_fa: "فروشنده می‌گوید: «Wir haben Apfelkuchen und Schokokuchen.» و مشتری جواب می‌دهد: «Dann nehme ich ein Stück Apfelkuchen.» پس او کیک سیب را انتخاب می‌کند، نه کیک شکلاتی را.", explain_en: "The seller says: \"Wir haben Apfelkuchen und Schokokuchen.\" and the customer replies: \"Dann nehme ich ein Stück Apfelkuchen.\" So she chooses the apple cake, not the chocolate cake." }
    ]
  },
  {
    id: "li-a2-dialog", level: "A2", type: "dialogue",
    title_fa: "سفر آخر هفته به هامبورگ", title_en: "Weekend trip to Hamburg",
    script: "Lena, hast du am Wochenende schon etwas vor?\nNein, noch nichts. Warum fragst du?\nIch möchte nach Hamburg fahren. Kommst du mit?\nGern! Wie fahren wir? Mit dem Zug oder mit dem Auto?\nMit dem Zug. Die Fahrt dauert nur zwei Stunden.\nGut. Und wo schlafen wir?\nIch kenne ein kleines Hotel in der Nähe vom Hafen. Es ist nicht teuer.\nSuper! Was machen wir in Hamburg?\nWir können den Hafen besuchen und am Abend in ein Restaurant gehen.\nKlingt gut. Wann fahren wir los?\nAm Samstag um acht Uhr. Passt das?\nJa, perfekt. Ich freue mich schon!",
    questions: [
      { q: "Wohin möchten die beiden fahren?", qe: "Where do the two of them want to go?", o: ["Nach Hamburg", "Nach Berlin", "Nach München", "Nach Köln"], oe: ["To Hamburg", "To Berlin", "To Munich", "To Cologne"], a: 0, explain_fa: "در گفت‌وگو آمده است: «Ich möchte nach Hamburg fahren.» پس مقصد هامبورگ است؛ برلین، مونیخ و کلن در متن اصلاً ذکر نشده‌اند.", explain_en: "The dialogue says: \"Ich möchte nach Hamburg fahren.\" So the destination is Hamburg; Berlin, Munich and Cologne are never mentioned in the text." },
      { q: "Wie fahren sie?", qe: "How are they travelling?", o: ["Mit dem Zug", "Mit dem Auto", "Mit dem Bus", "Mit dem Fahrrad"], oe: ["By train", "By car", "By bus", "By bike"], a: 0, explain_fa: "وقتی لنا می‌پرسد با قطار یا ماشین، جواب این است: «Mit dem Zug.» پس آن‌ها با قطار سفر می‌کنند، نه با ماشین یا اتوبوس.", explain_en: "When Lena asks whether by train or by car, the answer is: \"Mit dem Zug.\" So they travel by train, not by car or bus." },
      { q: "Wann fahren sie los?", qe: "When do they leave?", o: ["Am Samstag um acht Uhr", "Am Sonntag um neun Uhr", "Am Freitag um sieben Uhr", "Am Samstag um zehn Uhr"], oe: ["On Saturday at eight o'clock", "On Sunday at nine o'clock", "On Friday at seven o'clock", "On Saturday at ten o'clock"], a: 0, explain_fa: "در پایان گفت‌وگو گفته می‌شود: «Am Samstag um acht Uhr.» پس حرکت روز شنبه ساعت هشت است؛ یکشنبه و جمعه و ساعت ده در متن نیامده‌اند.", explain_en: "At the end of the dialogue it says: \"Am Samstag um acht Uhr.\" So they leave on Saturday at eight o'clock; Sunday, Friday and ten o'clock do not appear in the text." }
    ]
  },
  {
    id: "li-a2-announce", level: "A2", type: "announcement",
    title_fa: "اطلاعیه ایستگاه قطار", title_en: "Train station announcement",
    script: "Sehr geehrte Fahrgäste, bitte beachten Sie: Der Zug nach München, Abfahrt 14 Uhr 20, hat heute zehn Minuten Verspätung. Er fährt nicht von Gleis 5, sondern von Gleis 7 ab. Bitte gehen Sie zum Gleis 7. Der Zug nach Berlin fährt pünktlich um 14 Uhr 30 von Gleis 3 ab. Wir bitten um Ihr Verständnis. Vielen Dank. Die Fahrgäste nach München können auch den nächsten Zug um 15 Uhr 20 nehmen. Er fährt von Gleis 5 ab. Bitte achten Sie auf die Ansagen. Wir wünschen Ihnen eine gute Reise.",
    questions: [
      { q: "Wohin fährt der Zug mit Verspätung?", qe: "Where is the delayed train going?", o: ["Nach München", "Nach Berlin", "Nach Hamburg", "Nach Köln"], oe: ["To Munich", "To Berlin", "To Hamburg", "To Cologne"], a: 0, explain_fa: "اطلاعیه می‌گوید: «Der Zug nach München, Abfahrt 14 Uhr 20, hat heute zehn Minuten Verspätung.» پس قطارِ با تأخیر به مونیخ می‌رود؛ قطار برلین به‌موقع حرکت می‌کند.", explain_en: "The announcement says: \"Der Zug nach München, Abfahrt 14 Uhr 20, hat heute zehn Minuten Verspätung.\" So the delayed train goes to Munich; the Berlin train runs on time." },
      { q: "Von welchem Gleis fährt der Zug nach München ab?", qe: "From which platform does the train to Munich leave?", o: ["Von Gleis 7", "Von Gleis 5", "Von Gleis 3", "Von Gleis 9"], oe: ["From platform 7", "From platform 5", "From platform 3", "From platform 9"], a: 0, explain_fa: "اطلاعیه تأکید می‌کند: «Er fährt nicht von Gleis 5, sondern von Gleis 7 ab.» پس سکوی قطار مونیخ ۷ است؛ سکوی ۵ مربوط به قطار بعدی مونیخ است.", explain_en: "The announcement stresses: \"Er fährt nicht von Gleis 5, sondern von Gleis 7 ab.\" So the Munich train leaves from platform 7; platform 5 belongs to the next Munich train." },
      { q: "Wann fährt der Zug nach Berlin ab?", qe: "When does the train to Berlin leave?", o: ["Um 14 Uhr 30", "Um 14 Uhr 20", "Um 15 Uhr 20", "Um 14 Uhr 10"], oe: ["At 2:30 p.m.", "At 2:20 p.m.", "At 3:20 p.m.", "At 2:10 p.m."], a: 0, explain_fa: "در اطلاعیه آمده است: «Der Zug nach Berlin fährt pünktlich um 14 Uhr 30 von Gleis 3 ab.» پس قطار برلین ساعت ۱۴:۳۰ حرکت می‌کند؛ ۱۴:۲۰ زمان حرکت قطار مونیخ است.", explain_en: "The announcement says: \"Der Zug nach Berlin fährt pünktlich um 14 Uhr 30 von Gleis 3 ab.\" So the Berlin train leaves at 2:30 p.m.; 2:20 p.m. is the Munich train's departure time." }
    ]
  },
  {
    id: "li-a2-interview", level: "A2", type: "interview",
    title_fa: "مصاحبه با یک زبان‌آموز", title_en: "Interview with a language learner",
    script: "Hallo, Anna! Du lernst seit einem Jahr Deutsch. Warum lernst du Deutsch?\nHallo! Ich möchte in Deutschland studieren. Deshalb lerne ich Deutsch.\nWie lernst du? Gehst du in einen Kurs?\nJa, ich gehe zweimal pro Woche in einen Kurs. Und zu Hause lerne ich mit einer App und höre deutsche Podcasts.\nWas ist für dich schwierig?\nDie Grammatik ist schwierig, besonders die Artikel. Aber das Sprechen macht mir Spaß.\nWas ist dein Ziel?\nIch möchte die B1-Prüfung bestehen und dann an einer Universität in Berlin studieren.\nWie oft sprichst du Deutsch?\nJeden Tag ein bisschen. Mit meiner Tandempartnerin spreche ich einmal pro Woche.",
    questions: [
      { q: "Warum lernt Anna Deutsch?", qe: "Why is Anna learning German?", o: ["Sie möchte in Deutschland studieren", "Sie möchte in Deutschland arbeiten", "Sie möchte nach Österreich reisen", "Sie möchte Deutschlehrerin werden"], oe: ["She wants to study in Germany", "She wants to work in Germany", "She wants to travel to Austria", "She wants to become a German teacher"], a: 0, explain_fa: "آنا می‌گوید: «Ich möchte in Deutschland studieren. Deshalb lerne ich Deutsch.» پس دلیل او تحصیل در آلمان است، نه کار یا سفر.", explain_en: "Anna says: \"Ich möchte in Deutschland studieren. Deshalb lerne ich Deutsch.\" So her reason is studying in Germany, not working or travelling." },
      { q: "Was findet Anna schwierig?", qe: "What does Anna find difficult?", o: ["Die Grammatik, besonders die Artikel", "Die Aussprache", "Das Schreiben", "Das Hören"], oe: ["Grammar, especially the articles", "Pronunciation", "Writing", "Listening"], a: 0, explain_fa: "آنا می‌گوید: «Die Grammatik ist schwierig, besonders die Artikel.» پس دستور زبان، به‌ویژه حرف تعریف‌ها، برایش سخت است؛ تلفظ یا نوشتن را سخت نمی‌داند.", explain_en: "Anna says: \"Die Grammatik ist schwierig, besonders die Artikel.\" So grammar, especially the articles, is difficult for her; she does not describe pronunciation or writing as difficult." },
      { q: "Was möchte Anna machen?", qe: "What does Anna want to do?", o: ["Die B1-Prüfung bestehen", "Die A2-Prüfung bestehen", "Die C1-Prüfung bestehen", "Einen Deutschkurs geben"], oe: ["Pass the B1 exam", "Pass the A2 exam", "Pass the C1 exam", "Teach a German course"], a: 0, explain_fa: "وقتی از هدفش پرسیده می‌شود، آنا می‌گوید: «Ich möchte die B1-Prüfung bestehen und dann an einer Universität in Berlin studieren.» پس هدف او قبولی در آزمون B1 است، نه A2 یا C1.", explain_en: "When asked about her goal, Anna says: \"Ich möchte die B1-Prüfung bestehen und dann an einer Universität in Berlin studieren.\" So her goal is to pass the B1 exam, not the A2 or C1 exam." }
    ]
  },
  {
    id: "li-b1-announce", level: "B1", type: "announcement",
    title_fa: "اطلاعیه مرکز محله: دوره آلمانی", title_en: "Community centre announcement: German course",
    script: "Liebe Besucherinnen und Besucher, wir haben eine gute Nachricht für Sie: Ab nächstem Monat gibt es in unserem Stadtteilzentrum einen neuen Deutschkurs am Abend. Der Kurs findet jeden Dienstag und Donnerstag von 18 bis 20 Uhr statt. Er ist für alle, die schon ein bisschen Deutsch sprechen und besser werden möchten. Die Anmeldung ist ab heute möglich. Sie können sich direkt hier an der Information anmelden oder uns anrufen. Der Kurs kostet wenig, und für Menschen mit wenig Geld ist er kostenlos. Am ersten Abend gibt es Kaffee und Kuchen, und Sie können die Lehrerin kennenlernen. Wir freuen uns auf Sie!",
    questions: [
      { q: "Wann findet der neue Deutschkurs statt?", qe: "When does the new German course take place?", o: ["Dienstag und Donnerstag von 18 bis 20 Uhr", "Montag und Mittwoch von 17 bis 19 Uhr", "Jeden Tag von 9 bis 11 Uhr", "Nur am Samstag"], oe: ["Tuesday and Thursday from 6 to 8 p.m.", "Monday and Wednesday from 5 to 7 p.m.", "Every day from 9 to 11 a.m.", "Only on Saturdays"], a: 0, explain_fa: "اطلاعیه می‌گوید: «Der Kurs findet jeden Dienstag und Donnerstag von 18 bis 20 Uhr statt.» پس کلاس سه‌شنبه و پنجشنبه از ساعت ۱۸ تا ۲۰ برگزار می‌شود.", explain_en: "The announcement says: \"Der Kurs findet jeden Dienstag und Donnerstag von 18 bis 20 Uhr statt.\" So the course takes place on Tuesdays and Thursdays from 6 to 8 p.m." },
      { q: "Für wen ist der Kurs?", qe: "Who is the course for?", o: ["Für alle, die schon ein bisschen Deutsch sprechen", "Nur für Anfänger ohne Vorkenntnisse", "Nur für Kinder", "Nur für Lehrer"], oe: ["For everyone who already speaks a little German", "Only for beginners with no prior knowledge", "Only for children", "Only for teachers"], a: 0, explain_fa: "در متن آمده است: «Er ist für alle, die schon ein bisschen Deutsch sprechen und besser werden möchten.» پس دوره برای کسانی است که کمی آلمانی بلدند، نه برای مبتدیان بدون هیچ دانشی.", explain_en: "The text says: \"Er ist für alle, die schon ein bisschen Deutsch sprechen und besser werden möchten.\" So the course is for people who already speak a little German, not for complete beginners." },
      { q: "Was gibt es am ersten Abend?", qe: "What is there on the first evening?", o: ["Kaffee und Kuchen", "Ein Konzert", "Eine Prüfung", "Ein Film"], oe: ["Coffee and cake", "A concert", "An exam", "A film"], a: 0, explain_fa: "اطلاعیه می‌گوید: «Am ersten Abend gibt es Kaffee und Kuchen, und Sie können die Lehrerin kennenlernen.» پس در شب اول قهوه و کیک هست، نه کنسرت یا آزمون.", explain_en: "The announcement says: \"Am ersten Abend gibt es Kaffee und Kuchen, und Sie können die Lehrerin kennenlernen.\" So there is coffee and cake on the first evening, not a concert or an exam." }
    ]
  },
  {
    id: "li-b1-interview", level: "B1", type: "interview",
    title_fa: "مصاحبه با یک پرستار", title_en: "Interview with a nurse",
    script: "Frau Demir, Sie arbeiten als Krankenschwester in einem Krankenhaus in Köln. Seit wann arbeiten Sie dort?\nSeit drei Jahren. Vorher habe ich in einem kleinen Krankenhaus auf dem Land gearbeitet.\nWas gefällt Ihnen an Ihrem Beruf?\nIch helfe Menschen gern. Es ist schön, wenn ein Patient nach einer schweren Zeit wieder gesund wird.\nWas ist schwierig in Ihrem Beruf?\nDie Arbeitszeiten sind manchmal anstrengend. Wir arbeiten auch nachts und am Wochenende. Aber das Team ist gut, und wir helfen uns gegenseitig.\nWas würden Sie jungen Menschen raten, die Krankenschwester werden möchten?\nMan muss geduldig sein und gut mit Menschen umgehen können. Und man sollte keine Angst vor Verantwortung haben.",
    questions: [
      { q: "Seit wann arbeitet Frau Demir in Köln?", qe: "How long has Ms Demir worked in Cologne?", o: ["Seit drei Jahren", "Seit fünf Jahren", "Seit einem Jahr", "Seit zehn Jahren"], oe: ["For three years", "For five years", "For one year", "For ten years"], a: 0, explain_fa: "خانم دمیر می‌گوید: «Seit drei Jahren.» پس سه سال است که در کلن کار می‌کند؛ پیش از آن در بیمارستانی در روستا کار می‌کرده است.", explain_en: "Ms Demir says: \"Seit drei Jahren.\" So she has worked in Cologne for three years; before that she worked in a small hospital in the countryside." },
      { q: "Was ist schwierig in ihrem Beruf?", qe: "What is difficult about her job?", o: ["Die Arbeitszeiten, auch nachts und am Wochenende", "Die Patienten", "Das Krankenhaus", "Die Kollegen"], oe: ["The working hours, including nights and weekends", "The patients", "The hospital", "The colleagues"], a: 0, explain_fa: "او می‌گوید: «Die Arbeitszeiten sind manchmal anstrengend. Wir arbeiten auch nachts und am Wochenende.» پس ساعات کاری، از جمله شب‌ها و آخر هفته، دشوار است؛ بیماران یا همکاران را مشکل نمی‌داند.", explain_en: "She says: \"Die Arbeitszeiten sind manchmal anstrengend. Wir arbeiten auch nachts und am Wochenende.\" So the working hours, including nights and weekends, are the difficult part; she does not describe the patients or colleagues as the problem." },
      { q: "Was rät Frau Demir jungen Menschen?", qe: "What does Ms Demir advise young people?", o: ["Geduldig sein und gut mit Menschen umgehen können", "Schnell arbeiten", "Nur tagsüber arbeiten", "Keine Verantwortung übernehmen"], oe: ["Be patient and deal well with people", "Work fast", "Only work during the day", "Take no responsibility"], a: 0, explain_fa: "توصیهٔ او این است: «Man muss geduldig sein und gut mit Menschen umgehen können.» پس باید صبور بود و با مردم خوب برخورد کرد؛ «سریع کار کردن» یا «مسئولیت نپذیرفتن» برعکسِ توصیهٔ اوست.", explain_en: "Her advice is: \"Man muss geduldig sein und gut mit Menschen umgehen können.\" So you have to be patient and deal well with people; working fast or taking no responsibility is the opposite of her advice." }
    ]
  },
  {
    id: "li-b2-interview", level: "B2", type: "interview",
    title_fa: "مصاحبه با یک معلم درباره یادگیری دیجیتال", title_en: "Interview with a teacher about digital learning",
    script: "Herr Weber, Sie unterrichten seit zwanzig Jahren an einem Gymnasium. Wie hat sich der Unterricht durch digitale Medien verändert?\nDie Veränderung ist groß. Früher haben wir fast nur mit dem Buch gearbeitet. Heute nutzen wir Tablets, Lernplattformen und Videos. Das kann den Unterricht lebendiger machen, aber es ersetzt den Lehrer nicht.\nWelche Vorteile sehen Sie?\nSchülerinnen und Schüler können in ihrem eigenen Tempo lernen. Und wir Lehrer können Aufgaben besser anpassen. Außerdem finden die Jugendlichen digitale Medien motivierend.\nUnd welche Nachteile gibt es?\nManche Schüler lassen sich leicht ablenken. Und nicht alle haben zu Hause gute Geräte oder schnelles Internet. Das ist ein Problem, das wir ernst nehmen müssen.\nWas wünschen Sie sich für die Zukunft?\nIch wünsche mir, dass wir digitale Werkzeuge sinnvoll nutzen — als Ergänzung, nicht als Ersatz für guten Unterricht.",
    questions: [
      { q: "Was hat sich im Unterricht verändert?", qe: "What has changed in lessons?", o: ["Man nutzt heute Tablets, Lernplattformen und Videos", "Man arbeitet nur noch mit dem Buch", "Es gibt keine Hausaufgaben mehr", "Der Unterricht dauert länger"], oe: ["Today people use tablets, learning platforms and videos", "People only work with the book", "There is no homework any more", "Lessons last longer"], a: 0, explain_fa: "آقای وبر می‌گوید: «Heute nutzen wir Tablets, Lernplattformen und Videos.» در حالی که «Früher haben wir fast nur mit dem Buch gearbeitet.» پس امروز از تبلت، سکوی آموزشی و ویدیو استفاده می‌شود، نه فقط کتاب.", explain_en: "Mr Weber says: \"Heute nutzen wir Tablets, Lernplattformen und Videos.\" while \"Früher haben wir fast nur mit dem Buch gearbeitet.\" So today tablets, learning platforms and videos are used, not just the book." },
      { q: "Welchen Vorteil nennt Herr Weber?", qe: "Which advantage does Mr Weber mention?", o: ["Schüler können in ihrem eigenen Tempo lernen", "Schüler müssen weniger lernen", "Lehrer haben weniger Arbeit", "Es gibt keine Prüfungen mehr"], oe: ["Pupils can learn at their own pace", "Pupils have to learn less", "Teachers have less work", "There are no exams any more"], a: 0, explain_fa: "او می‌گوید: «Schülerinnen und Schüler können in ihrem eigenen Tempo lernen.» پس مزیت این است که دانش‌آموزان با سرعت خودشان یاد می‌گیرند؛ او نمی‌گوید که باید کمتر یاد بگیرند یا معلم کار کمتری دارد.", explain_en: "He says: \"Schülerinnen und Schüler können in ihrem eigenen Tempo lernen.\" So the advantage is that pupils can learn at their own pace; he does not say that they have to learn less or that teachers have less work." },
      { q: "Welches Problem nennt Herr Weber?", qe: "Which problem does Mr Weber mention?", o: ["Nicht alle Schüler haben gute Geräte oder schnelles Internet", "Die Tablets sind zu teuer für die Schule", "Die Lehrer können keine Computer benutzen", "Die Schüler mögen keine Videos"], oe: ["Not all pupils have good devices or fast internet", "The tablets are too expensive for the school", "The teachers cannot use computers", "The pupils do not like videos"], a: 0, explain_fa: "او هشدار می‌دهد: «Und nicht alle haben zu Hause gute Geräte oder schnelles Internet.» پس مشکل این است که همهٔ دانش‌آموزان دستگاه خوب یا اینترنت سریع ندارند؛ او نمی‌گوید تبلت‌ها گران‌اند یا دانش‌آموزان ویدیو دوست ندارند.", explain_en: "He warns: \"Und nicht alle haben zu Hause gute Geräte oder schnelles Internet.\" So the problem is that not all pupils have good devices or fast internet at home; he does not say the tablets are too expensive or that pupils dislike videos." }
    ]
  },
  {
    id: "li-b2-lecture", level: "B2", type: "lecture",
    title_fa: "سخنرانی کوتاه: پلاستیک در زندگی روزمره", title_en: "Short lecture: plastic in everyday life",
    script: "Guten Tag, liebe Zuhörerinnen und Zuhörer. Heute sprechen wir über ein Thema, das uns alle betrifft: Plastik im Alltag. Plastik ist praktisch und billig, aber es verursacht große Probleme. Ein großer Teil des Plastikmülls landet in der Natur und in den Meeren. Dort braucht er sehr lange, bis er zerfällt. Tiere verwechseln Plastikteile oft mit Nahrung, und das kann für sie tödlich sein. Was können wir tun? Zuerst sollten wir weniger Plastik kaufen. Eine Tasche aus Stoff statt einer Plastiktüte ist ein kleiner Schritt, aber ein wichtiger. Zweitens sollten wir Plastik richtig trennen, damit es recycelt werden kann. Und drittens: Produkte, die man mehrmals benutzen kann, sind besser als Wegwerfprodukte. In Deutschland gibt es ein Pfandsystem für Flaschen, das hilft, Plastik wiederzuverwenden. Jeder kleine Schritt zählt. Vielen Dank für Ihre Aufmerksamkeit.",
    questions: [
      { q: "Wohin landet ein großer Teil des Plastikmülls?", qe: "Where does a large part of the plastic waste end up?", o: ["In der Natur und in den Meeren", "In der Papiertonne", "In den Geschäften", "In den Schulen"], oe: ["In nature and in the seas", "In the paper bin", "In the shops", "In the schools"], a: 0, explain_fa: "در سخنرانی آمده است: «Ein großer Teil des Plastikmülls landet in der Natur und in den Meeren.» پس بخش بزرگی از زبالهٔ پلاستیکی به طبیعت و دریاها می‌رسد.", explain_en: "The lecture says: \"Ein großer Teil des Plastikmülls landet in der Natur und in den Meeren.\" So a large part of the plastic waste ends up in nature and in the seas." },
      { q: "Was sollten wir zuerst tun?", qe: "What should we do first?", o: ["Weniger Plastik kaufen", "Mehr Plastik kaufen", "Plastik verbrennen", "Plastik im Garten vergraben"], oe: ["Buy less plastic", "Buy more plastic", "Burn plastic", "Bury plastic in the garden"], a: 0, explain_fa: "سخنران می‌گوید: «Zuerst sollten wir weniger Plastik kaufen.» پس اولین کار خرید کمترِ پلاستیک است، نه خرید بیشتر یا سوزاندن آن.", explain_en: "The speaker says: \"Zuerst sollten wir weniger Plastik kaufen.\" So the first thing to do is to buy less plastic, not more of it or to burn it." },
      { q: "Was ist besser als Wegwerfprodukte?", qe: "What is better than disposable products?", o: ["Produkte, die man mehrmals benutzen kann", "Produkte aus Plastik", "Produkte ohne Verpackung aus Papier", "Produkte aus dem Internet"], oe: ["Products you can use several times", "Products made of plastic", "Products without paper packaging", "Products from the internet"], a: 0, explain_fa: "در متن آمده است: «Produkte, die man mehrmals benutzen kann, sind besser als Wegwerfprodukte.» پس محصولاتی که چند بار قابل‌استفاده‌اند بهتر از محصولات یک‌بارمصرف‌اند.", explain_en: "The text says: \"Produkte, die man mehrmals benutzen kann, sind besser als Wegwerfprodukte.\" So products you can use several times are better than disposable products." }
    ]
  },
  {
    id: "li-c1-lecture", level: "C1", type: "lecture",
    title_fa: "سخنرانی: هوش مصنوعی و دنیای کار", title_en: "Lecture: artificial intelligence and the world of work",
    script: "Meine Damen und Herren, künstliche Intelligenz verändert die Arbeitswelt in einem Tempo, das noch vor wenigen Jahren kaum jemand für möglich gehalten hätte. Dabei geht es nicht nur um einfache Routinearbeit. Auch Berufe, die lange als sicher galten, stehen heute vor großen Veränderungen. Die entscheidende Frage ist nicht, ob KI Arbeitsplätze verändert, sondern wie wir mit dieser Veränderung umgehen. Studien zeigen, dass viele Tätigkeiten nicht verschwinden, sondern sich wandeln. Neue Aufgaben entstehen, und andere verlieren an Bedeutung. Für Arbeitnehmerinnen und Arbeitnehmer bedeutet das vor allem eines: Lebenslanges Lernen wird wichtiger. Wer bereit ist, sich weiterzubilden, hat gute Chancen. Wer sich dagegen wehrt, läuft Gefahr, den Anschluss zu verlieren. Die Politik steht vor der Aufgabe, diesen Wandel sozial gerecht zu gestalten. Dazu gehören Weiterbildung, faire Arbeitsbedingungen und ein soziales Netz, das niemanden allein lässt. Nur wenn Technik und Gesellschaft zusammen gedacht werden, kann dieser Wandel gelingen. Vielen Dank.",
    questions: [
      { q: "Was ist laut dem Vortrag die entscheidende Frage?", qe: "According to the lecture, what is the decisive question?", o: ["Wie wir mit der Veränderung durch KI umgehen", "Ob KI Arbeitsplätze schafft", "Wie teuer KI ist", "Wer KI erfunden hat"], oe: ["How we deal with the change brought by AI", "Whether AI creates jobs", "How expensive AI is", "Who invented AI"], a: 0, explain_fa: "سخنران می‌گوید: «Die entscheidende Frage ist nicht, ob KI Arbeitsplätze verändert, sondern wie wir mit dieser Veränderung umgehen.» پس پرسش اصلی نحوهٔ برخورد ما با این تغییر است، نه اینکه آیا هوش مصنوعی شغل‌ها را تغییر می‌دهد یا نه.", explain_en: "The speaker says: \"Die entscheidende Frage ist nicht, ob KI Arbeitsplätze verändert, sondern wie wir mit dieser Veränderung umgehen.\" So the decisive question is how we deal with this change, not whether AI changes jobs." },
      { q: "Was wird für Arbeitnehmerinnen und Arbeitnehmer wichtiger?", qe: "What becomes more important for employees?", o: ["Lebenslanges Lernen", "Längere Arbeitszeiten", "Weniger Urlaub", "Mehr Überstunden"], oe: ["Lifelong learning", "Longer working hours", "Less holiday", "More overtime"], a: 0, explain_fa: "در سخنرانی آمده است: «Für Arbeitnehmerinnen und Arbeitnehmer bedeutet das vor allem eines: Lebenslanges Lernen wird wichtiger.» پس یادگیری مادام‌العمر مهم‌تر می‌شود، نه ساعات کاری بیشتر یا مرخصی کمتر.", explain_en: "The lecture says: \"Für Arbeitnehmerinnen und Arbeitnehmer bedeutet das vor allem eines: Lebenslanges Lernen wird wichtiger.\" So lifelong learning becomes more important, not longer working hours or less holiday." },
      { q: "Was gehört laut dem Vortrag zu den Aufgaben der Politik?", qe: "According to the lecture, what is one of the tasks of politics?", o: ["Den Wandel sozial gerecht gestalten", "KI zu verbieten", "Alle Berufe zu schützen", "Die Arbeitszeit zu verkürzen"], oe: ["To shape the change in a socially fair way", "To ban AI", "To protect all jobs", "To shorten working hours"], a: 0, explain_fa: "سخنران می‌گوید: «Die Politik steht vor der Aufgabe, diesen Wandel sozial gerecht zu gestalten.» پس وظیفهٔ سیاست این است که تغییر را عادلانه و اجتماعی سامان دهد؛ او از ممنوعیت هوش مصنوعی یا حفاظت از همهٔ شغل‌ها حرفی نمی‌زند.", explain_en: "The speaker says: \"Die Politik steht vor der Aufgabe, diesen Wandel sozial gerecht zu gestalten.\" So politics must shape the change in a socially fair way; he does not speak of banning AI or protecting all jobs." }
    ]
  },
  {
    id: "li-c1-news", level: "C1", type: "news",
    title_fa: "خبر رادیویی: دوچرخه اشتراکی در شهر", title_en: "Radio news: bike sharing in the city",
    script: "Guten Abend, hier sind die Nachrichten. In vielen deutschen Städten wird das Fahrrad immer wichtiger. Ein Beispiel dafür ist das neue Fahrradverleihsystem, das seit diesem Monat in mehreren Stadtteilen angeboten wird. Bürgerinnen und Bürger können ein Fahrrad an einer Station ausleihen und an einer anderen Station wieder abgeben. Die ersten dreißig Minuten sind kostenlos, danach kostet jede weitere Stunde einen kleinen Betrag. Die Stadt hofft, dass dadurch weniger Menschen mit dem Auto in die Innenstadt fahren. Kritiker sagen, dass die Fahrradwege noch nicht gut genug ausgebaut sind. Die Stadtverwaltung verspricht, in den nächsten Jahren mehr sichere Radwege zu bauen. Auch die Polizei weist darauf hin, dass Fahrräder gut abgeschlossen werden sollten, damit sie nicht gestohlen werden. Das System soll im nächsten Jahr auf weitere Stadtteile ausgeweitet werden. Fahrradfahren ist gesund und schont die Umwelt.",
    questions: [
      { q: "Wie lange kann man ein Fahrrad kostenlos ausleihen?", qe: "How long can you borrow a bike for free?", o: ["Die ersten dreißig Minuten", "Die erste Stunde", "Den ganzen Tag", "Eine Woche"], oe: ["The first thirty minutes", "The first hour", "The whole day", "A week"], a: 0, explain_fa: "در خبر آمده است: «Die ersten dreißig Minuten sind kostenlos, danach kostet jede weitere Stunde einen kleinen Betrag.» پس سی دقیقهٔ اول رایگان است، نه یک ساعت یا یک روز کامل.", explain_en: "The news says: \"Die ersten dreißig Minuten sind kostenlos, danach kostet jede weitere Stunde einen kleinen Betrag.\" So the first thirty minutes are free, not the first hour or the whole day." },
      { q: "Was hofft die Stadt?", qe: "What does the city hope?", o: ["Dass weniger Menschen mit dem Auto in die Innenstadt fahren", "Dass mehr Menschen Autos kaufen", "Dass alle Fahrräder verkauft werden", "Dass die Straßen breiter werden"], oe: ["That fewer people drive into the city centre by car", "That more people buy cars", "That all bikes are sold", "That the streets become wider"], a: 0, explain_fa: "در خبر آمده است: «Die Stadt hofft, dass dadurch weniger Menschen mit dem Auto in die Innenstadt fahren.» پس شهر امیدوار است با این سیستم، افراد کمتری با ماشین به مرکز شهر بروند.", explain_en: "The news says: \"Die Stadt hofft, dass dadurch weniger Menschen mit dem Auto in die Innenstadt fahren.\" So the city hopes that fewer people will drive into the city centre by car." },
      { q: "Was sagen die Kritiker?", qe: "What do the critics say?", o: ["Die Fahrradwege sind noch nicht gut genug ausgebaut", "Das System ist zu teuer", "Es gibt zu viele Fahrräder", "Die Stationen sind zu weit weg"], oe: ["The cycle paths are not yet well enough developed", "The system is too expensive", "There are too many bikes", "The stations are too far away"], a: 0, explain_fa: "منتقدان می‌گویند: «Kritiker sagen, dass die Fahrradwege noch nicht gut genug ausgebaut sind.» پس انتقاد آن‌ها به مسیرهای دوچرخه است که هنوز به‌خوبی ساخته نشده‌اند، نه به قیمت سیستم.", explain_en: "The critics say: \"Kritiker sagen, dass die Fahrradwege noch nicht gut genug ausgebaut sind.\" So their criticism concerns the cycle paths, which are not yet well enough developed, not the price of the system." }
    ]
  }
];
function EXAM_loadStore() {
  const empty = { exams: {}, reading: {}, writing: {}, listening: {}, speaking: {}, cando: {}, sprach: { best: 0, rounds: 0 } };
  try {
    const o = JSON.parse(localStorage.getItem(EXAM_STORE_KEY) || "{}");
    if (!o || typeof o !== "object") return empty;
    empty.exams = o.exams || {};
    empty.reading = o.reading || {};
    empty.writing = o.writing || {};
    empty.listening = o.listening || {};
    empty.speaking = o.speaking || {};
    empty.cando = o.cando || {};
    empty.sprach = o.sprach || { best: 0, rounds: 0 };
    return empty;
  } catch (e) { return empty; }
}
function EXAM_saveStore(s) {
  try { localStorage.setItem(EXAM_STORE_KEY, JSON.stringify(s)); } catch (e) {}
}
function EXAM_readingTexts() {
  const out = [];
  if (typeof READING_LOW !== "undefined" && Array.isArray(READING_LOW)) out.push.apply(out, READING_LOW);
  if (typeof READING_HIGH !== "undefined" && Array.isArray(READING_HIGH)) out.push.apply(out, READING_HIGH);
  return out;
}
function EXAM_storiesFor(cefr) {
  if (typeof STORIES === "undefined" || !Array.isArray(STORIES)) return [];
  return STORIES.filter(s => s.level === cefr);
}
function EXAM_convsFor(cefr) {
  if (typeof CONVERSATIONS === "undefined" || !Array.isArray(CONVERSATIONS)) return [];
  return CONVERSATIONS.filter(c => String(c.level || "").toUpperCase() === cefr);
}
function EXAM_writingFor(cefr) {
  if (typeof WRITING_TASKS === "undefined" || !Array.isArray(WRITING_TASKS)) return [];
  return WRITING_TASKS.filter(w => w.level === cefr);
}
function EXAM_choiceStepsFor(cefr) {
  const out = [];
  EXAM_convsFor(cefr).forEach(c => {
    c.steps.forEach((st, idx) => {
      if (!st.choice) return;
      const ctxLines = [];
      for (let j = Math.max(0, idx - 2); j < idx; j++) ctxLines.push(c.steps[j]);
      out.push({ convId: c.id, convTitle: c, ctxLines: ctxLines, step: st, stepIdx: idx });
    });
  });
  return out;
}
function EXAM_locText(item) {
  const en = (typeof settings !== "undefined" && settings && settings.lang === "en");
  return item ? (en ? (item.title_en || item.title_fa) : (item.title_fa || item.title_en)) : "";
}
function EXAM_locPrompt(item) {
  const en = (typeof settings !== "undefined" && settings && settings.lang === "en");
  return item ? (en ? (item.prompt_en || item.prompt_fa) : (item.prompt_fa || item.prompt_en)) : "";
}
function EXAM_readingQ(q, text) {
  const en = (typeof settings !== "undefined" && settings && settings.lang === "en");
  const order = shuffle(q.o.map((_, i) => i));
  return {
    kind: "reading",
    textId: text.id,
    textTitle: EXAM_locText(text),
    textParas: text.paragraphs.slice(),
    prompt: en ? (q.qe || q.q) : q.q,
    promptDe: q.q,
    options: order.map(i => (en ? (q.oe || q.o) : q.o)[i]),
    optionsDe: order.map(i => q.o[i]),
    correctIndex: order.indexOf(q.a),
    explain: q.o[q.a],
    explain_fa: q.explain_fa,
    explain_en: q.explain_en
  };
}
function EXAM_storyQ(q, story) {
  const en = (typeof settings !== "undefined" && settings && settings.lang === "en");
  const order = shuffle(q.o.map((_, i) => i));
  return {
    kind: "reading",
    textId: "story-" + story.id,
    textTitle: EXAM_locText(story),
    textParas: story.lines.map(l => l.d),
    prompt: en ? (q.qe || q.q) : q.q,
    promptDe: q.q,
    options: order.map(i => (en ? (q.oe || q.o) : q.o)[i]),
    optionsDe: order.map(i => q.o[i]),
    correctIndex: order.indexOf(q.a),
    explain: q.o[q.a],
    explain_fa: q.explain_fa,
    explain_en: q.explain_en
  };
}
function EXAM_listenQ(line, story, idx, pool) {
  const en = (typeof settings !== "undefined" && settings && settings.lang === "en");
  const locText = l => en ? (l.e || l.f || l.d) : (l.f || l.e || l.d);
  const correct = locText(line);
  const distract = [];
  pool.forEach(l => {
    if (distract.length >= 3) return;
    const v = locText(l);
    if (v && v !== correct && distract.indexOf(v) === -1) distract.push(v);
  });
  if (distract.length < 3) return null;
  const opts = [correct, distract[0], distract[1], distract[2]];
  const pos = idx % 4;
  const rotated = [];
  for (let i = 0; i < 4; i++) rotated.push(opts[(i + pos) % 4]);
  const correctIndex = rotated.indexOf(correct);
  return {
    kind: "listen",
    audioText: line.d,
    speaker: line.sp || null,
    sub: EXAM_locText(story),
    prompt: EXAM_t("STR_EXAM_listenOnce"),
    options: rotated,
    correctIndex: correctIndex,
    explain: line.d,
    explain_fa: "جمله‌ای که شنیدی این بود: «" + line.d + "» — یعنی «" + (line.f || line.e || line.d) + "».",
    explain_en: "The line you heard was: \"" + line.d + "\" — \"" + (line.e || line.f || line.d) + "\"."
  };
}
function EXAM_buildMock(level, variant) {
  const cefr = EXAM_cefrOf(level);
  const target = EXAM_QCOUNTS[cefr];
  const texts = EXAM_readingTexts().filter(r => r.level === cefr);
  const stories = EXAM_storiesFor(cefr);
  const v = variant === 2 ? 2 : 1;
  const textSlice = v === 1 ? texts.slice(0, 3) : texts.slice(3, 6);
  const lesen = [];
  textSlice.forEach(tx => tx.questions.forEach(q => lesen.push(EXAM_readingQ(q, tx))));
  const startIdx = v === 1 ? 0 : Math.floor(stories.length / 2);
  let si = 0;
  while (lesen.length < target && si < stories.length * 3) {
    const st = stories[(startIdx + si) % stories.length];
    const q = st.questions[Math.floor(si / stories.length) % st.questions.length];
    if (!lesen.some(x => x.textId === "story-" + st.id && x.promptDe === q.q)) lesen.push(EXAM_storyQ(q, st));
    si++;
  }
  const horen = [];
  const allLines = [];
  stories.forEach(st => st.lines.forEach(l => allLines.push(l)));
  let li = 0;
  let guard = 0;
  while (horen.length < target && guard < stories.length * 12) {
    guard++;
    const st = stories[(startIdx + li) % stories.length];
    const line = st.lines[Math.floor(li / stories.length) % st.lines.length];
    const q = EXAM_listenQ(line, st, horen.length, allLines);
    if (q && !horen.some(x => x.audioText === q.audioText)) horen.push(q);
    li++;
  }
  const schreiben = EXAM_writingFor(cefr).map(w => ({ taskId: w.id }));
  const choices = EXAM_choiceStepsFor(cefr);
  const choiceSlice = v === 1 ? choices.slice(0, 3) : choices.slice(3, 6);
  const topic = EXAM_SPEAK_TOPICS[level - 1];
  const sprechen = choiceSlice.map(c => ({ kind: "speakChoice", convId: c.convId, convTitle: EXAM_locText(c.convTitle), ctxLines: c.ctxLines, step: c.step }));
  sprechen.push({ kind: "speakTalk", topic: topic });
  return {
    id: "ex-l" + level + "-m" + v,
    kind: "goethe",
    level: level,
    cefr: cefr,
    variant: v,
    modules: {
      lesen: { items: lesen.slice(0, target), minutes: EXAM_TIMES.lesen[cefr] },
      horen: { items: horen.slice(0, target), minutes: EXAM_TIMES.horen[cefr] },
      schreiben: { items: schreiben, minutes: EXAM_TIMES.schreiben[cefr] },
      sprechen: { items: sprechen, minutes: EXAM_TIMES.sprechen[cefr] }
    }
  };
}
function EXAM_buildTestDaf() {
  const b2Texts = EXAM_readingTexts().filter(r => r.level === "B2").slice(0, 1);
  const c1Texts = EXAM_readingTexts().filter(r => r.level === "C1").slice(0, 2);
  const lesen = [];
  b2Texts.concat(c1Texts).forEach(tx => tx.questions.forEach(q => lesen.push(EXAM_readingQ(q, tx))));
  const stories = EXAM_storiesFor("B2").concat(EXAM_storiesFor("C1"));
  let si = 0;
  while (lesen.length < 30 && si < stories.length * 3) {
    const st = stories[si % stories.length];
    const q = st.questions[Math.floor(si / stories.length) % st.questions.length];
    if (!lesen.some(x => x.textId === "story-" + st.id && x.promptDe === q.q)) lesen.push(EXAM_storyQ(q, st));
    si++;
  }
  const horen = [];
  EXAM_LISTEN.slice(6, 9).forEach(li => {
    li.questions.forEach(q => {
      const order = shuffle(q.o.map((_, i) => i));
      horen.push({ kind: "listenItem", listenId: li.id, audioText: li.script, sub: EXAM_locText(li), prompt: q.q, promptEn: q.qe, options: order.map(i => q.o[i]), optionsEn: order.map(i => q.oe[i]), correctIndex: order.indexOf(q.a), explain: q.o[q.a], explain_fa: q.explain_fa, explain_en: q.explain_en });
    });
  });
  const allLines = [];
  stories.forEach(st => st.lines.forEach(l => allLines.push(l)));
  let li = 0;
  let guard = 0;
  while (horen.length < 25 && stories.length > 0 && guard < 400) {
    guard++;
    const st = stories[li % stories.length];
    const line = st.lines[Math.floor(li / stories.length) % st.lines.length];
    const q = EXAM_listenQ(line, st, horen.length, allLines);
    if (q && !horen.some(x => x.audioText === q.audioText)) horen.push(q);
    li++;
  }
  const schreiben = [];
  if (typeof WRITING_TASKS !== "undefined" && Array.isArray(WRITING_TASKS)) {
    WRITING_TASKS.filter(w => w.level === "TestDaF").forEach(w => schreiben.push({ taskId: w.id }));
  }
  const sprechen = EXAM_TDAF_SPEAK.map(sp => ({ kind: "speakTalk", topic: { level: 0, de: sp.de, fa: sp.fa, en: sp.en }, tdaf: sp }));
  return {
    id: "ex-tdaf",
    kind: "testdaf",
    level: 0,
    cefr: "B2-C1",
    variant: 1,
    modules: {
      lesen: { items: lesen.slice(0, 30), minutes: 60 },
      horen: { items: horen.slice(0, 25), minutes: 40 },
      schreiben: { items: schreiben, minutes: 60 },
      sprechen: { items: sprechen, minutes: 35 }
    }
  };
}
function EXAM_grade(pct) {
  if (pct >= 90) return EXAM_t("STR_EXAM_sehrGut");
  if (pct >= 80) return EXAM_t("STR_EXAM_gut");
  if (pct >= 70) return EXAM_t("STR_EXAM_befriedigend");
  if (pct >= 60) return EXAM_t("STR_EXAM_ausreichend");
  return EXAM_t("STR_EXAM_notPassed");
}
function EXAM_tdn(pct) {
  if (pct >= 80) return 5;
  if (pct >= 65) return 4;
  if (pct >= 45) return 3;
  return 0;
}
function EXAM_tokensOf(s) {
  return String(s || "").replace(/[.,!?;:„“"()\[\]—–-]/g, " ").split(/\s+/).filter(w => w.length > 0);
}
function EXAM_buildSprachItems() {
  const items = [];
  if (typeof GRAMMAR === "undefined" || !GRAMMAR.levels) return items;
  GRAMMAR.levels.forEach(lv => {
    lv.chapters.forEach(ch => {
      const chapterWords = [];
      ch.examples.forEach(ex => {
        EXAM_tokensOf(ex.d).forEach(w => { if (chapterWords.indexOf(w) === -1) chapterWords.push(w); });
      });
      ch.examples.forEach((ex, exIdx) => {
        const toks = EXAM_tokensOf(ex.d);
        if (toks.length < 4) return;
        let blankIdx = -1;
        let bestLen = 0;
        for (let i = 1; i < toks.length - 1; i++) {
          const w = toks[i];
          if (w.length >= 4 && w.length > bestLen && (/[A-Za-zÄÖÜäöüß]/).test(w)) { bestLen = w.length; blankIdx = i; }
        }
        if (blankIdx === -1) return;
        const correct = toks[blankIdx];
        const distract = [];
        chapterWords.forEach(w => {
          if (distract.length >= 3) return;
          if (w.toLowerCase() === correct.toLowerCase()) return;
          if (Math.abs(w.length - correct.length) > 3) return;
          if (distract.indexOf(w) === -1) distract.push(w);
        });
        if (distract.length < 3) return;
        const opts = [correct, distract[0], distract[1], distract[2]];
        const pos = (exIdx + items.length) % 4;
        const rotated = [];
        for (let i = 0; i < 4; i++) rotated.push(opts[(i + pos) % 4]);
        const shown = toks.slice();
        shown[blankIdx] = "___";
        items.push({
          id: "sp-" + ch.id + "-" + exIdx,
          chapter: ch.id,
          level: lv.id,
          sentence: shown.join(" "),
          full: ex.d,
          meaning: ex.f,
          options: rotated,
          correctIndex: rotated.indexOf(correct),
          explain_fa: ex.explain_fa,
          explain_en: ex.explain_en
        });
      });
    });
  });
  return items;
}
function EXAM_candoAuto(autoKey, store) {
  if (!autoKey) return false;
  const parts = autoKey.split(":");
  const kind = parts[0];
  const id = parts[1];
  if (kind === "conv") {
    try {
      const cd = JSON.parse(localStorage.getItem("de-conv-done-v1") || "{}");
      return !!cd[id];
    } catch (e) { return false; }
  }
  if (kind === "writing") return !!(store.writing && store.writing[id]);
  if (kind === "speak") return !!(store.speaking && store.speaking["speak-" + id]);
  return false;
}
function EXAM_completionFor(n) {
  const level = (typeof LEVELS !== "undefined") ? LEVELS.find(l => l.number === n) : null;
  const cefr = EXAM_cefrOf(n);
  const ach = (typeof loadAchievements === "function") ? loadAchievements() : { storiesDone: [] };
  const store = EXAM_loadStore();
  const words = levelKnownCount(n).pct;
  const wordsTotal = level ? level.words.length : 0;
  const wordsLearned = level ? level.words.filter(w => (typeof learned !== "undefined" && learned.has(w.d))).length : 0;
  const gids = EXAM_GRAMMAR_IDS[n] || [];
  const stats = (typeof loadQuizStats === "function") ? loadQuizStats() : {};
  let gSum = 0;
  let gN = 0;
  let gTried = 0;
  gids.forEach(gid => {
    let tried = false;
    ["grammar-review-" + gid, "grammar-" + gid].forEach(k => {
      const st = stats[k];
      if (st && st.attempts > 0 && st.total > 0) { gSum += Math.round((st.best / st.total) * 100); gN++; tried = true; }
    });
    if (tried) gTried++;
  });
  const grammar = gN ? Math.round(gSum / gN) : 0;
  const stories = EXAM_storiesFor(cefr);
  const storiesDone = stories.filter(s => (ach.storiesDone || []).indexOf(s.id) !== -1).length;
  const storiesPct = stories.length ? Math.round((storiesDone / stories.length) * 100) : 0;
  const convs = EXAM_convsFor(cefr);
  let convDone = 0;
  try {
    const cd = JSON.parse(localStorage.getItem("de-conv-done-v1") || "{}");
    convs.forEach(c => { if (cd[c.id]) convDone++; });
  } catch (e) {}
  const convPct = convs.length ? Math.round((convDone / convs.length) * 100) : 0;
  const texts = EXAM_readingTexts().filter(r => r.level === cefr);
  let rSum = 0;
  let rN = 0;
  texts.forEach(tx => { const sc = store.reading[tx.id]; if (typeof sc === "number") { rSum += sc; rN++; } });
  const reading = rN ? Math.round(rSum / rN) : 0;
  const tasks = EXAM_writingFor(cefr);
  let wSum = 0;
  let wN = 0;
  tasks.forEach(tk => { const w = store.writing[tk.id]; if (w && typeof w.score === "number") { wSum += w.score; wN++; } });
  const writing = wN ? Math.round(wSum / wN) : 0;
  const listenItems = EXAM_LISTEN.filter(li => li.level === cefr);
  let lSum = 0;
  let lN = 0;
  listenItems.forEach(li => { const sc = store.listening[li.id]; if (typeof sc === "number") { lSum += sc; lN++; } });
  const listening = lN ? Math.round(lSum / lN) : 0;
  const topics = EXAM_SPEAK_TOPICS.filter(tp => EXAM_cefrOf(tp.level) === cefr);
  let sSum = 0;
  let sN = 0;
  topics.forEach(tp => { const sp = store.speaking["speak-" + tp.level]; if (sp && typeof sp.best === "number") { sSum += sp.best; sN++; } });
  const speaking = sN ? Math.round(sSum / sN) : 0;
  const skills = { words: words, grammar: grammar, stories: storiesPct, conversations: convPct, reading: reading, writing: writing, listening: listening, speaking: speaking };
  const overall = Math.round((words + grammar + storiesPct + convPct + reading + writing + listening + speaking) / 8);
  const readiness = overall >= 80 ? "ready" : (overall >= 60 ? "nearly" : "notyet");
  const missing = [];
  if (words < 80) missing.push({ key: "STR_EXAM_wordsLeft", n: wordsTotal - wordsLearned });
  if (grammar < 80) missing.push({ key: "STR_EXAM_grammarLeft", n: (gids.length - gTried) * 4 });
  if (storiesPct < 80) missing.push({ key: "STR_EXAM_storiesLeft", n: stories.length - storiesDone });
  if (convPct < 80) missing.push({ key: "STR_EXAM_convsLeft", n: convs.length - convDone });
  if (reading < 80) missing.push({ key: "STR_EXAM_readingLeft", n: texts.length - rN });
  if (writing < 80) missing.push({ key: "STR_EXAM_writingLeft", n: tasks.length - wN });
  if (listening < 80) missing.push({ key: "STR_EXAM_listeningLeft", n: listenItems.length - lN });
  if (speaking < 80) missing.push({ key: "STR_EXAM_speakingLeft", n: topics.length - sN });
  return { level: n, cefr: cefr, skills: skills, overall: overall, readiness: readiness, missing: missing, counts: { wordsTotal: wordsTotal, wordsLearned: wordsLearned, storiesTotal: stories.length, storiesDone: storiesDone, convsTotal: convs.length, convDone: convDone, textsTotal: texts.length, textsDone: rN, tasksTotal: tasks.length, tasksDone: wN, listenTotal: listenItems.length, listenDone: lN, topicsTotal: topics.length, topicsDone: sN } };
}
let EXAM_run = null;
let EXAM_timerId = null;
let EXAM_speakTimerId = null;
function EXAM_stopSpeakTimer() {
  if (EXAM_speakTimerId) { clearInterval(EXAM_speakTimerId); EXAM_speakTimerId = null; }
}
let EXAM_timeLeft = 0;
function EXAM_tickTimerDom(left) {
  const el = (typeof document !== "undefined") ? document.querySelector("[data-exam-timer]") : null;
  if (el) el.textContent = EXAM_t("STR_EXAM_timeLeft") + ": " + EXAM_fmtTime(left);
}
function EXAM_stopTimer() {
  if (EXAM_timerId) { clearInterval(EXAM_timerId); EXAM_timerId = null; }
}
function EXAM_startTimer(seconds, tickFn, endFn) {
  EXAM_stopTimer();
  let left = Math.max(0, parseInt(seconds, 10) || 0);
  if (typeof tickFn === "function") tickFn(left);
  EXAM_timerId = setInterval(() => {
    left--;
    if (left <= 0) {
      EXAM_stopTimer();
      if (typeof tickFn === "function") tickFn(0);
      if (typeof endFn === "function") endFn();
    } else if (typeof tickFn === "function") tickFn(left);
  }, 1000);
}
function EXAM_fmtTime(s) {
  const m = Math.floor(s / 60);
  const r = s % 60;
  return (m < 10 ? "0" + m : "" + m) + ":" + (r < 10 ? "0" + r : "" + r);
}
function EXAM_resetModes() {
  homeMode = false;
  reviewCenterMode = false;
  try { if (typeof todayMode !== "undefined") todayMode = false; } catch (e) {}
  try { if (typeof convMode !== "undefined") convMode = false; } catch (e) {}
  try { if (typeof reviewMode !== "undefined") reviewMode = false; } catch (e) {}
  try { if (typeof categoryMode !== "undefined") categoryMode = false; } catch (e) {}
  try { if (typeof sentenceMode !== "undefined") sentenceMode = false; } catch (e) {}
  try { if (typeof grammarMode !== "undefined") grammarMode = false; } catch (e) {}
  try { if (typeof storyMode !== "undefined") storyMode = false; } catch (e) {}
}
function EXAM_setView(titleKey, subKey) {
  if (speed) {
    if (speed.timer) clearInterval(speed.timer);
    if (speed.qTimer) clearTimeout(speed.qTimer);
  }
  speed = null;
  if (!EXAM_run) EXAM_stopTimer();
  EXAM_stopSpeakTimer();
  EXAM_resetModes();
  if (typeof closeQuiz === "function") closeQuiz();
  const grid = EXAM_el("grid");
  if (grid) grid.innerHTML = "";
  const empty = EXAM_el("empty");
  if (empty) empty.style.display = "none";
  const tools = EXAM_el("levelTools");
  if (tools) tools.style.display = "none";
  const qb = EXAM_el("levelQuizBtn");
  if (qb) qb.style.display = "none";
  const cnt = EXAM_el("count");
  if (cnt) cnt.textContent = "";
  if (typeof closeSidebar === "function") closeSidebar();
  if (typeof window !== "undefined" && window.scrollTo) window.scrollTo(0, 0);
  return grid;
}
function EXAM_mkBtn(label, cls, onClick, iconName) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = cls || "quiz-btn";
  if (iconName && typeof icon === "function") b.innerHTML = icon(iconName, "nav-icon btn-icon") + "<span>" + EXAM_esc(label) + "</span>";
  else b.textContent = label;
  if (onClick) b.addEventListener("click", onClick);
  return b;
}
function EXAM_mkDiv(cls, html) {
  const d = document.createElement("div");
  d.className = cls;
  if (html) d.innerHTML = html;
  return d;
}
function EXAM_esc(s) {
  if (typeof escapeHtml === "function") return escapeHtml(s);
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function EXAM_playBtn(text, label) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "quiz-btn";
  b.textContent = label || EXAM_t("STR_EXAM_play");
  b.addEventListener("click", () => {
    if (typeof playAudioFile === "function") playAudioFile(text, b, null, 1, null, null);
  });
  return b;
}
function EXAM_hasAudio(text) {
  if (typeof audioFileFor === "function") {
    const r = audioFileFor(text, 1);
    return !!(r && r.file);
  }
  return false;
}
function EXAM_explainFor(q) {
  if (!q) return "";
  const en = (typeof settings !== "undefined" && settings && settings.lang === "en");
  if (en && q.explain_en) return q.explain_en;
  if (!en && q.explain_fa) return q.explain_fa;
  if (q.explain_en || q.explain_fa) return en ? (q.explain_en || q.explain_fa) : (q.explain_fa || q.explain_en);
  return "";
}
function EXAM_startExam(exam) {
  navPush("exam", function () { EXAM_openExamPicker(); });
  EXAM_run = { exam: exam, moduleIdx: 0, scores: {}, answers: {}, done: false };
  EXAM_runModuleIntro(0);
}
function EXAM_runModuleIntro(idx) {
  EXAM_stopTimer();
  const exam = EXAM_run.exam;
  const mod = EXAM_MODULE_ORDER[idx];
  const modDef = exam.modules[mod];
  const grid = EXAM_setView("STR_EXAM_exam", "STR_EXAM_moduleIntro");
  if (!grid) return;
  const wrap = EXAM_mkDiv("today-wrap", "");
  const count = modDef.items.length;
  wrap.innerHTML =
    "<div class=\"today-section\"><div class=\"today-section-title\">" + EXAM_esc(EXAM_t(EXAM_MODULE_KEYS[mod])) + "</div>" +
    "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_module")) + " " + EXAM_num(idx + 1) + " " + EXAM_esc(EXAM_t("STR_EXAM_of")) + " " + EXAM_num(EXAM_MODULE_ORDER.length) + "</div>" +
    "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_questions")) + ": " + EXAM_num(count) + "</div>" +
    "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_timeLeft")) + ": " + EXAM_num(modDef.minutes) + " " + EXAM_esc(EXAM_t("STR_EXAM_minutes")) + "</div>" +
    "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_pass")) + ": 60%</div>" +
    (mod === "schreiben" ? "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_schreibenNote")) + "</div>" : "") +
    (mod === "sprechen" ? "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_sprechenNote")) + "</div>" : "") +
    "</div>";
  const startBtn = EXAM_mkBtn(EXAM_t("STR_EXAM_start"), "quiz-btn", () => EXAM_beginModule(idx), "quiz");
  wrap.appendChild(startBtn);
  const quitBtn = EXAM_mkBtn(EXAM_t("STR_EXAM_quit"), "quiz-btn", () => { EXAM_run = null; EXAM_openExamPicker(); });
  wrap.appendChild(quitBtn);
  grid.appendChild(wrap);
}
function EXAM_beginModule(idx) {
  const exam = EXAM_run.exam;
  const mod = EXAM_MODULE_ORDER[idx];
  EXAM_run.moduleIdx = idx;
  EXAM_run.mod = mod;
  EXAM_run.qIdx = 0;
  EXAM_run.modAnswers = [];
  EXAM_run.modScores = [];
  const modDef = exam.modules[mod];
  EXAM_startTimer(modDef.minutes * 60, left => { EXAM_timeLeft = left; EXAM_tickTimerDom(left); }, () => EXAM_finishModule(true));
  EXAM_timeLeft = modDef.minutes * 60;
  if (mod === "lesen" || mod === "horen") EXAM_renderReceptive();
  else if (mod === "schreiben") EXAM_renderWritingItem();
  else EXAM_renderSpeakItem();
}
function EXAM_timerLine() {
  const d = EXAM_mkDiv("today-stat-line", "");
  const tick = left => { d.textContent = EXAM_t("STR_EXAM_timeLeft") + ": " + EXAM_fmtTime(left); };
  return { el: d, tick: tick };
}
function EXAM_renderReceptive() {
  const exam = EXAM_run.exam;
  const mod = EXAM_run.mod;
  const items = exam.modules[mod].items;
  const idx = EXAM_run.qIdx;
  const grid = EXAM_setView("STR_EXAM_exam", EXAM_MODULE_KEYS[mod]);
  if (!grid) return;
  if (idx >= items.length) { EXAM_finishModule(false); return; }
  const q = items[idx];
  const wrap = EXAM_mkDiv("today-wrap", "");
  const head = EXAM_mkDiv("today-section", "");
  head.innerHTML =
    "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_questionOf")) + " " + EXAM_num(idx + 1) + " " + EXAM_esc(EXAM_t("STR_EXAM_of")) + " " + EXAM_num(items.length) + " — " + EXAM_esc(EXAM_t(EXAM_MODULE_KEYS[mod])) + "</div>" +
    "<div class=\"today-stat-line\" data-exam-timer></div>" +
    "<div class=\"level-mastery\"><div class=\"level-mastery-fill\" style=\"width: " + Math.round((idx / items.length) * 100) + "%\"></div></div>";
  wrap.appendChild(head);
  const timerEl = head.querySelector("[data-exam-timer]");
  if (timerEl) timerEl.textContent = EXAM_t("STR_EXAM_timeLeft") + ": " + EXAM_fmtTime(EXAM_timeLeft);
  if (q.kind === "reading") {
    const prev = idx > 0 ? items[idx - 1] : null;
    if (!prev || prev.textId !== q.textId) {
      const textBox = EXAM_mkDiv("today-section", "");
      let paras = "";
      q.textParas.forEach(p => { paras += "<p class=\"grammar-p\" dir=\"ltr\">" + EXAM_esc(p) + "</p>"; });
      textBox.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(q.textTitle) + "</div>" + paras;
      wrap.appendChild(textBox);
    }
    const qBox = EXAM_mkDiv("today-section", "");
    qBox.innerHTML = "<p class=\"grammar-p\" dir=\"ltr\">" + EXAM_esc(q.promptDe) + "</p>";
    wrap.appendChild(qBox);
  } else if (q.kind === "listen") {
    const qBox = EXAM_mkDiv("today-section", "");
    qBox.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(q.sub || "") + "</div><p class=\"grammar-p\">" + EXAM_esc(EXAM_t("STR_EXAM_listenOnce")) + "</p>";
    const playRow = EXAM_mkDiv("today-section", "");
    const played = !!q._examPlayed;
    const playBtn = EXAM_mkBtn(EXAM_t("STR_EXAM_play"), "quiz-btn", () => {
      if (playBtn.disabled || q._examPlayed) return;
      let started = false;
      if (typeof playAudioFile === "function") {
        started = playAudioFile(q.audioText, playBtn, () => { playBtn.disabled = false; }, 1, null, () => { playBtn.disabled = true; playBtn.textContent = EXAM_t("STR_EXAM_playedOnce"); });
      }
      if (started) {
        q._examPlayed = true;
        playBtn.disabled = true;
        playBtn.textContent = EXAM_t("STR_EXAM_playedOnce");
      }
    });
    if (played) { playBtn.disabled = true; playBtn.textContent = EXAM_t("STR_EXAM_playedOnce"); }
    if (!EXAM_hasAudio(q.audioText)) {
      const note = EXAM_mkDiv("today-stat-line", EXAM_esc(EXAM_t("STR_EXAM_noAudioYet")));
      playRow.appendChild(note);
    }
    playRow.appendChild(playBtn);
    qBox.appendChild(playRow);
    wrap.appendChild(qBox);
  } else if (q.kind === "listenItem") {
    const qBox = EXAM_mkDiv("today-section", "");
    qBox.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(q.sub || "") + "</div><p class=\"grammar-p\">" + EXAM_esc(EXAM_t("STR_EXAM_listenOnce")) + "</p>";
    const playRow = EXAM_mkDiv("today-section", "");
    const playBtn = EXAM_mkBtn(EXAM_t("STR_EXAM_play"), "quiz-btn", () => {
      if (playBtn.disabled || q._examPlayed) return;
      let started = false;
      if (typeof playAudioFile === "function") {
        started = playAudioFile(q.audioText, playBtn, () => { playBtn.disabled = false; }, 1, null, () => { playBtn.disabled = true; playBtn.textContent = EXAM_t("STR_EXAM_playedOnce"); });
      }
      if (started) {
        q._examPlayed = true;
        playBtn.disabled = true;
        playBtn.textContent = EXAM_t("STR_EXAM_playedOnce");
      }
    });
    if (!EXAM_hasAudio(q.audioText)) {
      const note = EXAM_mkDiv("today-stat-line", EXAM_esc(EXAM_t("STR_EXAM_noAudioYet")));
      playRow.appendChild(note);
    }
    playRow.appendChild(playBtn);
    qBox.appendChild(playRow);
    wrap.appendChild(qBox);
  }
  const optsBox = EXAM_mkDiv("today-section", "");
  const en = (typeof settings !== "undefined" && settings && settings.lang === "en");
  const opts = en && q.optionsEn ? q.optionsEn : q.options;
  const promptText = en && q.promptEn ? q.promptEn : (q.prompt || "");
  const promptEl = EXAM_mkDiv("today-section-title", EXAM_esc(promptText));
  if ((q.kind === "reading" || q.kind === "listenItem") && !(q.kind === "reading" && promptText === q.promptDe)) optsBox.appendChild(promptEl);
  opts.forEach((opt, oi) => {
    const b = EXAM_mkBtn(opt, "quiz-btn", () => EXAM_answerReceptive(oi));
    b.style.display = "block";
    b.style.marginTop = "8px";
    b.style.textAlign = "start";
    optsBox.appendChild(b);
  });
  wrap.appendChild(optsBox);
  const quitBtn = EXAM_mkBtn(EXAM_t("STR_EXAM_quit"), "quiz-btn", () => { EXAM_run = null; EXAM_openExamPicker(); });
  wrap.appendChild(quitBtn);
  grid.appendChild(wrap);
}
function EXAM_answerReceptive(chosenIdx) {
  const exam = EXAM_run.exam;
  const mod = EXAM_run.mod;
  const items = exam.modules[mod].items;
  const q = items[EXAM_run.qIdx];
  const correct = chosenIdx === q.correctIndex;
  if (!correct) {
    const enOpts = (typeof settings !== "undefined" && settings && settings.lang === "en" && q.optionsEn) ? q.optionsEn : q.options;
    recordMistake({ source: "exam", skill: mod === "horen" ? "listening" : "reading", key: q.textId || q.listenId || q.audioText || q.prompt || q.promptDe || "", prompt: q.prompt || q.promptDe || q.sub || "", chosen: enOpts[chosenIdx], correct: enOpts[q.correctIndex], explanationFa: q.explain_fa || q.explain || "", explanationEn: q.explain_en || q.explain || "", audioKey: q.audioText || "" });
  }
  EXAM_run.modAnswers.push({ idx: EXAM_run.qIdx, chosen: chosenIdx, correct: correct, audioText: q.audioText || null, played: !!q._examPlayed });
  if (typeof playFeedback === "function") playFeedback(correct ? "correct" : "wrong");
  if (typeof recordActivity === "function") recordActivity();
  const grid = EXAM_el("grid");
  if (!grid) return;
  grid.innerHTML = "";
  const wrap = EXAM_mkDiv("today-wrap", "");
  const en = (typeof settings !== "undefined" && settings && settings.lang === "en");
  const opts = en && q.optionsEn ? q.optionsEn : q.options;
  const correctText = opts[q.correctIndex];
  const exText = EXAM_explainFor(q);
  const legacyText = (!exText && q.explain && q.explain !== correctText) ? q.explain : "";
  wrap.innerHTML =
    "<div class=\"today-section\"><div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_questionOf")) + " " + EXAM_num(EXAM_run.qIdx + 1) + " " + EXAM_esc(EXAM_t("STR_EXAM_of")) + " " + EXAM_num(items.length) + " — " + EXAM_esc(EXAM_t(EXAM_MODULE_KEYS[mod])) + "</div>" +
    "<div class=\"today-stat-line\" data-exam-timer>" + EXAM_esc(EXAM_t("STR_EXAM_timeLeft")) + ": " + EXAM_fmtTime(EXAM_timeLeft) + "</div>" +
    "<div class=\"today-section-title\">" + EXAM_esc(correct ? EXAM_t("STR_EXAM_correct") : EXAM_t("STR_EXAM_wrong")) + "</div>" +
    "<p class=\"grammar-p\">" + EXAM_esc(EXAM_t("STR_EXAM_correct")) + ": " + EXAM_esc(correctText) + "</p>" +
    (exText ? "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_explanation")) + "</div><p class=\"grammar-p\">" + EXAM_esc(exText) + "</p>" : "") +
    (legacyText ? "<p class=\"grammar-p\" dir=\"ltr\">" + EXAM_esc(legacyText) + "</p>" : "") +
    "</div>";
  const nextBtn = EXAM_mkBtn(EXAM_t("STR_EXAM_next"), "quiz-btn", () => {
    EXAM_run.qIdx++;
    EXAM_renderReceptive();
  });
  wrap.appendChild(nextBtn);
  grid.appendChild(wrap);
  if (typeof scrollDownToFeedback === "function") scrollDownToFeedback(wrap.firstChild || wrap, nextBtn, true);
}
function EXAM_renderWritingItem() {
  const exam = EXAM_run.exam;
  const items = exam.modules.schreiben.items;
  const idx = EXAM_run.qIdx;
  const grid = EXAM_setView("STR_EXAM_exam", "STR_EXAM_schreiben");
  if (!grid) return;
  if (idx >= items.length) { EXAM_finishModule(false); return; }
  const task = EXAM_writingFor(exam.cefr === "B2-C1" ? "TestDaF" : exam.cefr).find(w => w.id === items[idx].taskId) ||
    (typeof WRITING_TASKS !== "undefined" ? WRITING_TASKS.find(w => w.id === items[idx].taskId) : null);
  if (!task) { EXAM_run.qIdx++; EXAM_renderWritingItem(); return; }
  const wrap = EXAM_mkDiv("today-wrap", "");
  const head = EXAM_mkDiv("today-section", "");
  head.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_questionOf")) + " " + EXAM_num(idx + 1) + " " + EXAM_esc(EXAM_t("STR_EXAM_of")) + " " + EXAM_num(items.length) + " — " + EXAM_esc(EXAM_t("STR_EXAM_schreiben")) + "</div><div class=\"today-stat-line\" data-exam-timer>" + EXAM_esc(EXAM_t("STR_EXAM_timeLeft")) + ": " + EXAM_fmtTime(EXAM_timeLeft) + "</div><div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_schreibenNote")) + "</div>";
  wrap.appendChild(head);
  grid.appendChild(wrap);
  EXAM_renderWritingTask(task, wrap, (score, data) => {
    EXAM_run.modScores.push(score);
    EXAM_run.modAnswers.push({ idx: idx, score: score, taskId: task.id });
    EXAM_run.qIdx++;
    EXAM_renderWritingItem();
  }, null);
  const quitBtn = EXAM_mkBtn(EXAM_t("STR_EXAM_quit"), "quiz-btn", () => { EXAM_run = null; EXAM_openExamPicker(); });
  wrap.appendChild(quitBtn);
}
function EXAM_renderSpeakItem() {
  const exam = EXAM_run.exam;
  const items = exam.modules.sprechen.items;
  const idx = EXAM_run.qIdx;
  const grid = EXAM_setView("STR_EXAM_exam", "STR_EXAM_sprechen");
  if (!grid) return;
  if (idx >= items.length) { EXAM_finishModule(false); return; }
  const item = items[idx];
  const wrap = EXAM_mkDiv("today-wrap", "");
  const head = EXAM_mkDiv("today-section", "");
  head.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_questionOf")) + " " + EXAM_num(idx + 1) + " " + EXAM_esc(EXAM_t("STR_EXAM_of")) + " " + EXAM_num(items.length) + " — " + EXAM_esc(EXAM_t("STR_EXAM_sprechen")) + "</div><div class=\"today-stat-line\" data-exam-timer>" + EXAM_esc(EXAM_t("STR_EXAM_timeLeft")) + ": " + EXAM_fmtTime(EXAM_timeLeft) + "</div><div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_sprechenNote")) + "</div>";
  wrap.appendChild(head);
  grid.appendChild(wrap);
  if (item.kind === "speakChoice") {
    const box = EXAM_mkDiv("today-section", "");
    let ctx = "";
    item.ctxLines.forEach(l => { ctx += "<p class=\"grammar-p\" dir=\"ltr\">" + EXAM_esc(l.d) + "</p><p class=\"grammar-p\">" + EXAM_esc(l.f || "") + "</p>"; });
    box.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(item.convTitle || "") + "</div>" + ctx;
    wrap.appendChild(box);
    const optsBox = EXAM_mkDiv("today-section", "");
    if (!item.optionOrder) item.optionOrder = shuffle(item.step.options.map((o, i) => i));
    item.optionOrder.forEach(oi => {
      const opt = item.step.options[oi];
      const b = EXAM_mkBtn(opt.d, "quiz-btn", () => {
        if (b.disabled) return;
        optsBox.querySelectorAll(".quiz-btn").forEach(x => { x.disabled = true; });
        const correct = !!opt.correct;
        if (!correct) {
          const right = item.step.options.find(o => o.correct);
          recordMistake({ source: "exam", skill: "speaking", key: item.convId + ":" + idx, prompt: item.convTitle || "", chosen: opt.d, correct: right ? right.d : "", explanationFa: item.step.explain_fa || (right ? right.f : ""), explanationEn: item.step.explain_en || (right ? right.e : ""), audioKey: right ? right.d : "" });
        }
        if (typeof playFeedback === "function") playFeedback(correct ? "correct" : "wrong");
        EXAM_run.modScores.push(correct ? 100 : 0);
        EXAM_run.modAnswers.push({ idx: idx, score: correct ? 100 : 0 });
        const fb = EXAM_mkDiv("today-section", "");
        const rightOpt = item.step.options.find(o => o.correct);
        const exText = EXAM_explainFor(item.step);
        fb.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(correct ? EXAM_t("STR_EXAM_correct") : EXAM_t("STR_EXAM_wrong")) + "</div>" +
          (correct ? "" : "<p class=\"grammar-p\" dir=\"ltr\">" + EXAM_esc(rightOpt ? rightOpt.d : "") + "</p>") +
          (exText ? "<p class=\"grammar-p\">" + EXAM_esc(exText) + "</p>" : "");
        wrap.appendChild(fb);
        const nextBtn = EXAM_mkBtn(EXAM_t("STR_EXAM_next"), "quiz-btn", () => { EXAM_run.qIdx++; EXAM_renderSpeakItem(); });
        wrap.appendChild(nextBtn);
      });
      b.style.display = "block";
      b.style.marginTop = "8px";
      b.style.textAlign = "start";
      optsBox.appendChild(b);
    });
    wrap.appendChild(optsBox);
  } else {
    EXAM_renderSpeakTalk(item, wrap, score => {
      EXAM_run.modScores.push(score);
      EXAM_run.modAnswers.push({ idx: idx, score: score });
      EXAM_run.qIdx++;
      EXAM_renderSpeakItem();
    });
  }
  const quitBtn = EXAM_mkBtn(EXAM_t("STR_EXAM_quit"), "quiz-btn", () => { EXAM_run = null; EXAM_openExamPicker(); });
  wrap.appendChild(quitBtn);
}
function EXAM_finishModule(timedOut) {
  EXAM_stopTimer();
  const exam = EXAM_run.exam;
  const mod = EXAM_run.mod;
  const items = exam.modules[mod].items;
  let score = 0;
  if (mod === "lesen" || mod === "horen") {
    const correct = EXAM_run.modAnswers.filter(a => a.correct).length;
    score = items.length ? Math.round((correct / items.length) * 100) : 0;
  } else {
    score = EXAM_run.modScores.length ? Math.round(EXAM_run.modScores.reduce((a, b) => a + b, 0) / EXAM_run.modScores.length) : 0;
  }
  EXAM_run.scores[mod] = score;
  EXAM_run.answers[mod] = EXAM_run.modAnswers.slice();
  const grid = EXAM_setView("STR_EXAM_exam", "STR_EXAM_moduleDone");
  if (!grid) return;
  const wrap = EXAM_mkDiv("today-wrap", "");
  wrap.innerHTML =
    "<div class=\"today-section\"><div class=\"today-section-title\">" + EXAM_esc(EXAM_t(EXAM_MODULE_KEYS[mod])) + "</div>" +
    "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_score")) + ": " + EXAM_num(score) + " " + EXAM_esc(EXAM_t("STR_EXAM_scoreOutOf")) + "</div>" +
    "<div class=\"today-stat-line\">" + EXAM_esc(score >= 60 ? EXAM_t("STR_EXAM_pass") : EXAM_t("STR_EXAM_fail")) + "</div>" +
    (timedOut ? "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_timeUp")) + "</div>" : "") +
    "</div>";
  const nextIdx = EXAM_run.moduleIdx + 1;
  if (nextIdx < EXAM_MODULE_ORDER.length) {
    const nextBtn = EXAM_mkBtn(EXAM_t("STR_EXAM_nextModule") + ": " + EXAM_t(EXAM_MODULE_KEYS[EXAM_MODULE_ORDER[nextIdx]]), "quiz-btn", () => EXAM_runModuleIntro(nextIdx));
    wrap.appendChild(nextBtn);
  } else {
    const finBtn = EXAM_mkBtn(EXAM_t("STR_EXAM_finish"), "quiz-btn", () => EXAM_examResult());
    wrap.appendChild(finBtn);
  }
  grid.appendChild(wrap);
}
function EXAM_examResult() {
  EXAM_stopTimer();
  const exam = EXAM_run.exam;
  const s = EXAM_run.scores;
  const total = Math.round((s.lesen + s.horen + s.schreiben + s.sprechen) / 4);
  const store = EXAM_loadStore();
  store.exams[exam.id] = { date: fmtDate(new Date()), modules: { lesen: s.lesen, horen: s.horen, schreiben: s.schreiben, sprechen: s.sprechen }, total: total, kind: exam.kind };
  EXAM_saveStore(store);
  if (typeof awardAction === "function") awardAction("lessonComplete");
  if (typeof recordActivity === "function") recordActivity();
  EXAM_run.done = true;
  const grid = EXAM_setView("STR_EXAM_exam", "STR_EXAM_result");
  if (!grid) return;
  const wrap = EXAM_mkDiv("today-wrap", "");
  let rows = "";
  EXAM_MODULE_ORDER.forEach(mod => {
    const sc = s[mod];
    if (exam.kind === "testdaf") {
      const td = EXAM_tdn(sc);
      rows += "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t(EXAM_MODULE_KEYS[mod])) + ": " + EXAM_esc(EXAM_t("STR_EXAM_tdn")) + " " + (td === 0 ? EXAM_esc(EXAM_t("STR_EXAM_tdnBelow")) : EXAM_num(td)) + " (" + EXAM_num(sc) + "%)</div>";
    } else {
      rows += "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t(EXAM_MODULE_KEYS[mod])) + ": " + isoLtr(EXAM_num(sc) + "%") + " — " + EXAM_esc(sc >= 60 ? EXAM_t("STR_EXAM_pass") : EXAM_t("STR_EXAM_fail")) + "</div>";
    }
  });
  wrap.innerHTML =
    "<div class=\"today-section\"><div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_result")) + "</div>" + rows +
    "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_total")) + ": " + isoLtr(EXAM_num(total) + "%") + "</div>" +
    (exam.kind === "testdaf"
      ? "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_tdnNote")) + "</div><div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_tdnTarget")) + "</div>"
      : "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_grade")) + ": " + EXAM_esc(EXAM_grade(total)) + "</div>") +
    "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_estimateNote")) + "</div></div>";
  const againBtn = EXAM_mkBtn(EXAM_t("STR_EXAM_tryAgain"), "quiz-btn", () => EXAM_startExam(exam), "sparkles");
  wrap.appendChild(againBtn);
  const backBtn = EXAM_mkBtn(EXAM_t("STR_EXAM_back"), "quiz-btn", () => EXAM_openExamPicker());
  wrap.appendChild(backBtn);
  grid.appendChild(wrap);
}
function EXAM_writingAutoLines(task, text) {
  const t = String(text || "");
  const words = EXAM_wordCount(t);
  const target = task.targetWords || 0;
  const lines = [];
  if (target > 0) {
    if (words < Math.round(target * 0.8)) lines.push("✗ " + EXAM_esc(EXAM_t("STR_EXAM_autoShort", { a: EXAM_num(words), b: EXAM_num(target) })));
    else if (words > Math.round(target * 1.2)) lines.push("✗ " + EXAM_esc(EXAM_t("STR_EXAM_autoLong", { a: EXAM_num(words), b: EXAM_num(target) })));
    else lines.push("✓ " + EXAM_esc(EXAM_t("STR_EXAM_autoOkLen", { a: EXAM_num(words), b: EXAM_num(target) })));
  }
  if (task.type === "message" || task.type === "sms" || task.type === "email") {
    if (/(hallo|liebe|lieber|sehr geehrte|guten tag|guten morgen)/i.test(t)) lines.push("✓ " + EXAM_esc(EXAM_t("STR_EXAM_autoGreet")));
    else lines.push("✗ " + EXAM_esc(EXAM_t("STR_EXAM_autoGreetMiss")));
    if (/(grüße|grüsse|tschüss|bis bald|bis gleich|mit freundlichen|auf wiedersehen)/i.test(t)) lines.push("✓ " + EXAM_esc(EXAM_t("STR_EXAM_autoFarewell")));
    else lines.push("✗ " + EXAM_esc(EXAM_t("STR_EXAM_autoFarewellMiss")));
  }
  if (target >= 40) {
    const sents = (t.match(/[.!?]/g) || []).length;
    if (sents >= 3) lines.push("✓ " + EXAM_esc(EXAM_t("STR_EXAM_autoSentences", { a: EXAM_num(sents) })));
    else lines.push("✗ " + EXAM_esc(EXAM_t("STR_EXAM_autoSentencesFew", { a: EXAM_num(sents) })));
  }
  return lines.map(l => "<div>" + l + "</div>").join("");
}
function EXAM_renderWritingTask(task, container, onDone, savedState) {
  const en = (typeof settings !== "undefined" && settings && settings.lang === "en");
  const box = EXAM_mkDiv("today-section", "");
  box.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(en ? task.title_en : task.title_fa) + "</div>" +
    "<p class=\"grammar-p\">" + EXAM_esc(en ? task.prompt_en : task.prompt_fa) + "</p>" +
    (task.targetWords ? "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_targetWords")) + ": " + EXAM_num(task.targetWords) + "</div>" : "");
  container.appendChild(box);
  const ptsState = (savedState && savedState.points) ? savedState.points.slice() : task.points.map(() => false);
  const ptsBox = EXAM_mkDiv("today-section", "");
  ptsBox.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_leitpunkte")) + "</div>";
  task.points.forEach((pt, i) => {
    const b = EXAM_mkBtn(en ? pt.en : pt.fa, "picker-chip" + (ptsState[i] ? " active" : ""), () => {
      ptsState[i] = !ptsState[i];
      b.classList.toggle("active", ptsState[i]);
    });
    b.style.marginTop = "8px";
    ptsBox.appendChild(b);
  });
  container.appendChild(ptsBox);
  let ta = null;
  const formInputs = [];
  let refreshCount = null;
  if (task.targetWords === 0) {
    const formBox = EXAM_mkDiv("today-section", "");
    formBox.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_yourText")) + "</div>";
    task.points.forEach((pt, i) => {
      const inp = document.createElement("input");
      inp.type = "text";
      inp.style.width = "100%";
      inp.style.marginTop = "8px";
      inp.placeholder = en ? pt.en : pt.fa;
      if (savedState && savedState.text && savedState.text[i]) inp.value = savedState.text[i];
      formBox.appendChild(inp);
      formInputs.push(inp);
    });
    container.appendChild(formBox);
  } else {
    ta = document.createElement("textarea");
    ta.rows = 8;
    ta.style.width = "100%";
    ta.placeholder = EXAM_t("STR_EXAM_typeHere");
    if (savedState && typeof savedState.text === "string") ta.value = savedState.text;
    const counter = EXAM_mkDiv("today-stat-line", "");
    refreshCount = () => { counter.textContent = EXAM_t("STR_EXAM_wordCount") + ": " + EXAM_num(EXAM_wordCount(ta.value)) + " / " + EXAM_num(task.targetWords); };
    ta.addEventListener("input", refreshCount);
    container.appendChild(ta);
    container.appendChild(counter);
    refreshCount();
    const autoBox = EXAM_mkDiv("today-section", "");
    autoBox.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_autoCheck")) + "</div>";
    const autoLines = EXAM_mkDiv("today-stat-line", "");
    autoBox.appendChild(autoLines);
    container.appendChild(autoBox);
    const refreshAuto = () => { autoLines.innerHTML = EXAM_writingAutoLines(task, ta.value); };
    ta.addEventListener("input", refreshAuto);
    refreshAuto();
  }
  const bankLevel = task.level === "TestDaF" ? "B2" : task.level;
  const phrases = (typeof WRITING_PHRASES !== "undefined" && WRITING_PHRASES[bankLevel]) ? WRITING_PHRASES[bankLevel] : [];
  if (phrases.length) {
    const phBox = EXAM_mkDiv("today-section", "");
    phBox.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_phrases")) + "</div><div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_insertPhrase")) + "</div>";
    phrases.forEach(ph => {
      const b = EXAM_mkBtn(ph.d, "picker-chip", () => {
        if (!ta) return;
        const pos = (typeof ta.selectionStart === "number") ? ta.selectionStart : ta.value.length;
        const end = (typeof ta.selectionEnd === "number") ? ta.selectionEnd : pos;
        ta.value = ta.value.slice(0, pos) + ph.d + " " + ta.value.slice(end);
        if (ta.focus) ta.focus();
        if (refreshCount) refreshCount();
      });
      phBox.appendChild(b);
    });
    container.appendChild(phBox);
  }
  const modelBox = EXAM_mkDiv("today-section", "");
  modelBox.style.display = "none";
  modelBox.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_model")) + "</div>" +
    "<p class=\"grammar-p\" dir=\"ltr\">" + EXAM_esc(task.model_de) + "</p>" +
    "<p class=\"grammar-p\">" + EXAM_esc(en ? task.model_en : task.model_fa) + "</p>";
  const modelBtn = EXAM_mkBtn(EXAM_t("STR_EXAM_showModel"), "quiz-btn", () => {
    const show = modelBox.style.display === "none";
    modelBox.style.display = show ? "" : "none";
    modelBtn.textContent = show ? EXAM_t("STR_EXAM_hideModel") : EXAM_t("STR_EXAM_showModel");
  });
  container.appendChild(modelBtn);
  container.appendChild(modelBox);
  const rubricState = (savedState && savedState.rubric) ? savedState.rubric.slice() : [0, 0, 0, 0];
  const rubBox = EXAM_mkDiv("today-section", "");
  rubBox.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_rubric")) + "</div><div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_selfNote")) + "</div>";
  task.rubric.forEach((crit, ci) => {
    const row = EXAM_mkDiv("today-section", "");
    row.innerHTML = "<p class=\"grammar-p\">" + EXAM_esc(en ? crit.en : crit.fa) + "</p>";
    [0, 5, 10, 15, 20, 25].forEach(v => {
      const b = EXAM_mkBtn(String(v), "picker-chip" + (rubricState[ci] === v ? " active" : ""), () => {
        rubricState[ci] = v;
        row.querySelectorAll(".picker-chip").forEach(x => x.classList.remove("active"));
        b.classList.add("active");
      });
      row.appendChild(b);
    });
    rubBox.appendChild(row);
  });
  container.appendChild(rubBox);
  const submitBtn = EXAM_mkBtn(EXAM_t("STR_EXAM_submit"), "quiz-btn", () => {
    const score = rubricState.reduce((a, b) => a + b, 0);
    const text = task.targetWords === 0 ? formInputs.map(i => i.value) : (ta ? ta.value : "");
    if (typeof onDone === "function") onDone(score, { text: text, points: ptsState, rubric: rubricState });
  });
  container.appendChild(submitBtn);
}
function EXAM_renderSpeakTalk(item, container, onDone) {
  const topic = item.topic;
  const tdaf = item.tdaf || null;
  const en = (typeof settings !== "undefined" && settings && settings.lang === "en");
  const box = EXAM_mkDiv("today-section", "");
  const title = tdaf ? tdaf.de : topic.de;
  const prompt = tdaf ? (en ? tdaf.prompt_en : tdaf.prompt_fa) : null;
  box.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_topic")) + ": " + EXAM_esc(title) + "</div>" +
    (prompt ? "<p class=\"grammar-p\">" + EXAM_esc(prompt) + "</p>" : "") +
    (topic.fa ? "<p class=\"grammar-p\">" + EXAM_esc(en ? topic.en : topic.fa) + "</p>" : "");
  container.appendChild(box);
  const hintsBox = EXAM_mkDiv("today-section", "");
  let hintsHtml = "";
  [["STR_EXAM_intro", EXAM_SPEAK_HINTS.intro], ["STR_EXAM_mainPart", EXAM_SPEAK_HINTS.main], ["STR_EXAM_conclusion", EXAM_SPEAK_HINTS.end]].forEach(pair => {
    hintsHtml += "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t(pair[0])) + "</div>";
    pair[1].forEach(h => {
      hintsHtml += "<p class=\"grammar-p\" dir=\"ltr\">" + EXAM_esc(h.de) + "</p><p class=\"grammar-p\">" + EXAM_esc(en ? h.en : h.fa) + "</p>";
    });
  });
  hintsBox.innerHTML = hintsHtml;
  container.appendChild(hintsBox);
  const timerBox = EXAM_mkDiv("today-section", "");
  timerBox.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_timer")) + "</div>";
  EXAM_stopSpeakTimer();
  let speakLeft = 120;
  let selectedMin = 2;
  const timerLine = EXAM_mkDiv("today-stat-line", EXAM_fmtTime(speakLeft));
  timerBox.appendChild(timerLine);
  [1, 2, 5].forEach(m => {
    const b = EXAM_mkBtn(EXAM_t(m === 1 ? "STR_EXAM_min1" : m === 2 ? "STR_EXAM_min2" : "STR_EXAM_min5"), "picker-chip" + (m === 2 ? " active" : ""), () => {
      selectedMin = m;
      timerBox.querySelectorAll(".picker-chip").forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      speakLeft = m * 60;
      timerLine.textContent = EXAM_fmtTime(speakLeft);
    });
    timerBox.appendChild(b);
  });
  const startBtn = EXAM_mkBtn(EXAM_t("STR_EXAM_start"), "quiz-btn", () => {
    if (EXAM_speakTimerId) {
      clearInterval(EXAM_speakTimerId);
      EXAM_speakTimerId = null;
      startBtn.textContent = EXAM_t("STR_EXAM_start");
      return;
    }
    startBtn.textContent = EXAM_t("STR_EXAM_timerStop");
    EXAM_speakTimerId = setInterval(() => {
      speakLeft--;
      timerLine.textContent = EXAM_fmtTime(Math.max(0, speakLeft));
      if (speakLeft <= 0) {
        clearInterval(EXAM_speakTimerId);
        EXAM_speakTimerId = null;
        startBtn.textContent = EXAM_t("STR_EXAM_start");
      }
    }, 1000);
  });
  timerBox.appendChild(startBtn);
  container.appendChild(timerBox);
  const recBox = EXAM_mkDiv("today-section", "");
  recBox.innerHTML = "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_recordHint")) + "</div>";
  container.appendChild(recBox);
  const checks = [false, false, false];
  const checkKeys = ["STR_EXAM_speakMin", "STR_EXAM_speakPoints", "STR_EXAM_speakConnectors"];
  const saBox = EXAM_mkDiv("today-section", "");
  saBox.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_selfAssess")) + "</div><div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_speakSelfNote")) + "</div>";
  checkKeys.forEach((k, i) => {
    const b = EXAM_mkBtn(EXAM_t(k), "picker-chip", () => {
      checks[i] = !checks[i];
      b.classList.toggle("active", checks[i]);
    });
    saBox.appendChild(b);
  });
  container.appendChild(saBox);
  const doneBtn = EXAM_mkBtn(EXAM_t("STR_EXAM_submit"), "quiz-btn", () => {
    if (EXAM_speakTimerId) { clearInterval(EXAM_speakTimerId); EXAM_speakTimerId = null; }
    const n = checks.filter(Boolean).length;
    const score = Math.round((n / 3) * 100);
    if (typeof onDone === "function") onDone(score);
  });
  container.appendChild(doneBtn);
}
function EXAM_openExamPicker() {
  syncNavCurrent("exam:0");
  navDrop("exam");
  EXAM_stopTimer();
  EXAM_run = null;
  if (typeof openPicker !== "function") return;
  openPicker(EXAM_t("STR_EXAM_examPickerTitle"));
  const body = EXAM_el("pickerBody");
  if (!body) return;
  const store = EXAM_loadStore();
  const mkGroup = title => {
    const wrap = document.createElement("div");
    wrap.className = "picker-group";
    wrap.innerHTML = "<div class=\"picker-group-title\">" + EXAM_esc(title) + "</div>";
    body.appendChild(wrap);
    return wrap;
  };
  for (let n = 1; n <= 10; n++) {
    const g = mkGroup(EXAM_t("STR_EXAM_level") + " " + EXAM_num(n) + " — " + EXAM_cefrOf(n));
    [1, 2].forEach(v => {
      const exam = EXAM_buildMock(n, v);
      const best = store.exams[exam.id];
      g.appendChild(pickerOption(EXAM_t(v === 1 ? "STR_EXAM_mockA" : "STR_EXAM_mockB"), best ? EXAM_t("STR_EXAM_best") + ": " + EXAM_num(best.total) + "%" : "", () => EXAM_startExam(exam), "award"));
    });
    g.appendChild(pickerOption(EXAM_t("STR_EXAM_complete"), "", () => EXAM_openCompletion(n), "target"));
  }
  const tdGroup = mkGroup(EXAM_t("STR_EXAM_testDaf"));
  const tdBest = store.exams["ex-tdaf"];
  tdGroup.appendChild(pickerOption(EXAM_t("STR_EXAM_testDaf"), tdBest ? EXAM_t("STR_EXAM_best") + ": " + EXAM_num(tdBest.total) + "%" : EXAM_t("STR_EXAM_tdnTarget"), () => EXAM_startExam(EXAM_buildTestDaf()), "globe"));
  const secGroup = mkGroup(EXAM_t("STR_EXAM_practice"));
  secGroup.appendChild(pickerOption(EXAM_t("STR_EXAM_readBank"), "", () => EXAM_openReadingPicker(), "book"));
  secGroup.appendChild(pickerOption(EXAM_t("STR_EXAM_writeShop"), "", () => EXAM_openWritingPicker(), "star"));
  secGroup.appendChild(pickerOption(EXAM_t("STR_EXAM_listenBank"), "", () => EXAM_openListenPicker(), "message"));
  secGroup.appendChild(pickerOption(EXAM_t("STR_EXAM_speakTrainer"), "", () => EXAM_openSpeakTrainer(), "chat"));
  secGroup.appendChild(pickerOption(EXAM_t("STR_EXAM_sprach"), "", () => EXAM_openSprachPicker(), "zap"));
}
function EXAM_openCompletionPicker() {
  syncNavCurrent("exam:1");
  openPicker(EXAM_t("STR_EXAM_completionTitle"));
  const body = document.getElementById("pickerBody");
  body.innerHTML = "";
  const grp = document.createElement("div");
  grp.className = "picker-group";
  const title = document.createElement("div");
  title.className = "picker-group-title";
  title.textContent = EXAM_t("STR_EXAM_completionTitle");
  grp.appendChild(title);
  LEVELS.forEach(lv => {
    const c = EXAM_completionFor(lv.number);
    const pct = c.overall;
    grp.appendChild(pickerOption(
      EXAM_t("STR_EXAM_levelWord") + " " + num(lv.number) + " — " + pct + "%",
      EXAM_t(c.readiness === "ready" ? "STR_EXAM_ready" : c.readiness === "nearly" ? "STR_EXAM_nearly" : "STR_EXAM_notYet"),
      () => EXAM_openCompletion(lv.number)
    ));
  });
  body.appendChild(grp);
}

function EXAM_openCompletion(n) {
  navPush("exam-completion:" + n, function () { EXAM_openExamPicker(); });
  const c = EXAM_completionFor(n);
  const grid = EXAM_setView("STR_EXAM_complete", "STR_EXAM_completeSub");
  if (!grid) return;
  const store = EXAM_loadStore();
  const wrap = EXAM_mkDiv("today-wrap", "");
  const readinessKey = c.readiness === "ready" ? "STR_EXAM_ready" : c.readiness === "nearly" ? "STR_EXAM_nearly" : "STR_EXAM_notYet";
  let head = "<div class=\"today-section\"><div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_level")) + " " + EXAM_num(n) + " — " + EXAM_esc(c.cefr) + "</div>" +
    "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_total")) + ": " + EXAM_num(c.overall) + "%</div>" +
    "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_estimate")) + ": " + EXAM_esc(EXAM_t(readinessKey)) + "</div>" +
    "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_estimateNote")) + "</div></div>";
  wrap.innerHTML = head;
  const skillsBox = EXAM_mkDiv("today-section", "");
  skillsBox.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_skills")) + "</div>";
  const skillDefs = [
    ["words", "STR_EXAM_words", c.counts.wordsTotal, c.counts.wordsLearned],
    ["grammar", "STR_EXAM_grammar", 0, 0],
    ["stories", "STR_EXAM_stories", c.counts.storiesTotal, c.counts.storiesDone],
    ["conversations", "STR_EXAM_convs", c.counts.convsTotal, c.counts.convDone],
    ["reading", "STR_EXAM_reading", c.counts.textsTotal, c.counts.textsDone],
    ["writing", "STR_EXAM_writing", c.counts.tasksTotal, c.counts.tasksDone],
    ["listening", "STR_EXAM_listening", c.counts.listenTotal, c.counts.listenDone],
    ["speaking", "STR_EXAM_speaking", c.counts.topicsTotal, c.counts.topicsDone]
  ];
  skillDefs.forEach(def => {
    const pct = c.skills[def[0]];
    const row = EXAM_mkDiv("today-section", "");
    row.innerHTML = "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t(def[1])) + ": " + EXAM_num(pct) + "%" + (def[2] > 0 && def[3] === 0 ? " — " + EXAM_esc(EXAM_t("STR_EXAM_notStarted")) : "") + "</div>" +
      "<div class=\"level-mastery\"><div class=\"level-mastery-fill\" style=\"width: " + pct + "%\"></div></div>";
    skillsBox.appendChild(row);
  });
  wrap.appendChild(skillsBox);
  const candoBox = EXAM_mkDiv("today-section", "");
  candoBox.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_cando")) + "</div>";
  const items = EXAM_CANDO[c.cefr] || [];
  const manual = (store.cando && store.cando[String(n)]) || {};
  items.forEach((it, i) => {
    const auto = EXAM_candoAuto(it.auto, store);
    const done = auto || !!manual[i];
    const b = EXAM_mkBtn((en_text(it)) + (auto ? " (" + EXAM_t("STR_EXAM_candoAuto") + ")" : ""), "picker-chip" + (done ? " active" : ""), () => {
      if (auto) return;
      const s2 = EXAM_loadStore();
      if (!s2.cando[String(n)]) s2.cando[String(n)] = {};
      s2.cando[String(n)][i] = !s2.cando[String(n)][i];
      EXAM_saveStore(s2);
      b.classList.toggle("active", !!s2.cando[String(n)][i]);
    });
    b.style.marginTop = "8px";
    candoBox.appendChild(b);
  });
  function en_text(it) {
    const en = (typeof settings !== "undefined" && settings && settings.lang === "en");
    return en ? it.en : it.fa;
  }
  wrap.appendChild(candoBox);
  if (c.missing.length) {
    const missBox = EXAM_mkDiv("today-section", "");
    let mh = "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_missing")) + "</div>";
    c.missing.forEach(m => { mh += "<div class=\"today-stat-line\">" + EXAM_num(m.n) + " " + EXAM_esc(EXAM_t(m.key)) + "</div>"; });
    missBox.innerHTML = mh;
    wrap.appendChild(missBox);
  }
  wrap.appendChild(EXAM_mkBtn(EXAM_t("STR_EXAM_mockA"), "quiz-btn", () => EXAM_startExam(EXAM_buildMock(n, 1)), "sparkles"));
  wrap.appendChild(EXAM_mkBtn(EXAM_t("STR_EXAM_back"), "quiz-btn", () => EXAM_openExamPicker()));
  grid.appendChild(wrap);
}
function EXAM_readingQKind(q) {
  const o = q.o || [];
  if (o.length === 2 && ((o[0] === "Richtig" && o[1] === "Falsch") || (o[0] === "Ja" && o[1] === "Nein"))) return "STR_EXAM_trueFalse";
  if (String(q.q || "").indexOf("___") !== -1) return "STR_EXAM_gapFill";
  if (String(q.q || "").indexOf("Wer vertritt") === 0) return "STR_EXAM_authorMatch";
  if (o.length > 0 && String(q.q || "").indexOf("Überschrift") !== -1) return "STR_EXAM_matching";
  if (o.length > 0 && String(q.q || "").indexOf("Titel") !== -1) return "STR_EXAM_matching";
  return "STR_EXAM_mcq";
}
function EXAM_openReadingPicker() {
  syncNavCurrent("exam:2");
  if (typeof openPicker !== "function") return;
  openPicker(EXAM_t("STR_EXAM_readBank"));
  const body = EXAM_el("pickerBody");
  if (!body) return;
  const store = EXAM_loadStore();
  if (typeof pathCurrentUnit === "function") {
    const cur = pathCurrentUnit();
    if (cur) {
      const g = document.createElement("div");
      g.className = "picker-group";
      g.innerHTML = "<div class=\"picker-group-title\">" + escapeHtml(t("lessonGroup")) + "</div>";
      g.appendChild(pickerOption(t("lessonCurrentEntry", { a: pathLessonName(cur) }), t("lessonEntryHint"), () => openLessonSection("reading"), "book"));
      body.appendChild(g);
    }
  }
  ["A1", "A2", "B1", "B2", "C1"].forEach(cefr => {
    const g = document.createElement("div");
    g.className = "picker-group";
    g.innerHTML = "<div class=\"picker-group-title\">" + EXAM_esc(cefr) + "</div>";
    body.appendChild(g);
    EXAM_readingTexts().filter(r => r.level === cefr).forEach(tx => {
      const best = store.reading[tx.id];
      const words = tx.paragraphs.reduce((a, p) => a + EXAM_wordCount(p), 0);
      g.appendChild(pickerOption(EXAM_locText(tx), EXAM_num(words) + " " + EXAM_t("STR_EXAM_words") + (typeof best === "number" ? " — " + EXAM_t("STR_EXAM_best") + ": " + EXAM_num(best) + "%" : ""), () => EXAM_openReadingText(tx.id), "book"));
    });
  });
}
function EXAM_openReadingText(id, fromToday) {
  navPush("exam-reading:" + id, function () { if (fromToday) returnToToday(); else EXAM_openReadingPicker(); });
  const tx = EXAM_readingTexts().find(r => r.id === id);
  if (!tx) return;
  const grid = EXAM_setView("STR_EXAM_readBank", "STR_EXAM_text");
  if (!grid) return;
  const wrap = EXAM_mkDiv("today-wrap", "");
  const head = EXAM_mkDiv("today-section", "");
  head.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(EXAM_locText(tx)) + "</div>" +
    "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_wordCount")) + ": " + EXAM_num(tx.paragraphs.reduce((a, p) => a + EXAM_wordCount(p), 0)) + "</div>";
  wrap.appendChild(head);
  tx.paragraphs.forEach((p, pi) => {
    const pBox = EXAM_mkDiv("today-section", "");
    pBox.innerHTML = "<p class=\"grammar-p\" dir=\"ltr\">" + EXAM_esc(p) + "</p>";
    const row = EXAM_mkDiv("today-section", "");
    if (EXAM_hasAudio(p)) {
      row.appendChild(EXAM_playBtn(p, EXAM_t("STR_EXAM_play")));
      const slowBtn = EXAM_mkBtn(EXAM_t("STR_EXAM_playSlow"), "quiz-btn", () => {
        if (typeof playAudioFile === "function") playAudioFile(p, slowBtn, null, 0.5, null, null);
      });
      row.appendChild(slowBtn);
    } else {
      row.appendChild(EXAM_mkDiv("today-stat-line", EXAM_esc(EXAM_t("STR_EXAM_noAudioYet"))));
    }
    pBox.appendChild(row);
    wrap.appendChild(pBox);
  });
  const sumBtn = EXAM_mkBtn(EXAM_t("STR_EXAM_showSummary"), "quiz-btn", () => {
    const s = wrap.querySelector("[data-exam-summary]");
    if (s) {
      const show = s.style.display === "none";
      s.style.display = show ? "" : "none";
      sumBtn.textContent = show ? EXAM_t("STR_EXAM_hideSummary") : EXAM_t("STR_EXAM_showSummary");
    }
  });
  wrap.appendChild(sumBtn);
  const sumBox = EXAM_mkDiv("today-section", "");
  sumBox.setAttribute("data-exam-summary", "1");
  sumBox.style.display = "none";
  const en = (typeof settings !== "undefined" && settings && settings.lang === "en");
  sumBox.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_summary")) + "</div><p class=\"grammar-p\">" + EXAM_esc(en ? tx.summary_en : tx.summary_fa) + "</p>";
  wrap.appendChild(sumBox);
  grid.appendChild(wrap);
  EXAM_runReadingQuestions(tx, wrap);
  wrap.appendChild(EXAM_mkBtn(EXAM_t("STR_EXAM_back"), "quiz-btn", () => { if (fromToday) returnToToday(); else EXAM_openReadingPicker(); }));
}
function EXAM_runReadingQuestions(tx, wrap) {
  let qIdx = 0;
  let correct = 0;
  const box = EXAM_mkDiv("today-section", "");
  wrap.appendChild(box);
  const renderQ = () => {
    if (qIdx >= tx.questions.length) {
      const pct = tx.questions.length ? Math.round((correct / tx.questions.length) * 100) : 0;
      const store = EXAM_loadStore();
      const prev = store.reading[tx.id];
      if (typeof prev !== "number" || pct > prev) store.reading[tx.id] = pct;
      EXAM_saveStore(store);
      recordDayTaught("reading", "text:" + tx.id);
      if (typeof awardAction === "function") awardAction("lessonComplete");
      if (typeof recordActivity === "function") recordActivity();
      box.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_result")) + "</div><div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_score")) + ": " + EXAM_num(pct) + "%</div>";
      return;
    }
    const q = tx.questions[qIdx];
    const en = (typeof settings !== "undefined" && settings && settings.lang === "en");
    box.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t(EXAM_readingQKind(q))) + " — " + EXAM_esc(EXAM_t("STR_EXAM_questionOf")) + " " + EXAM_num(qIdx + 1) + " " + EXAM_esc(EXAM_t("STR_EXAM_of")) + " " + EXAM_num(tx.questions.length) + "</div>" +
      "<p class=\"grammar-p\" dir=\"ltr\">" + EXAM_esc(q.q) + "</p>";
    const opts = en ? (q.oe || q.o) : q.o;
    shuffle(opts.map((_, i) => i)).forEach(oi => {
      const opt = opts[oi];
      const b = EXAM_mkBtn(opt, "quiz-btn", () => {
        const ok = oi === q.a;
        if (ok) correct++;
        else recordMistake({ source: "exam", skill: "reading", key: tx.id + ":" + qIdx, prompt: q.q, chosen: opt, correct: opts[q.a], explanationFa: q.explain_fa || "", explanationEn: q.explain_en || "", audioKey: "" });
        if (typeof playFeedback === "function") playFeedback(ok ? "correct" : "wrong");
        const exText = EXAM_explainFor(q);
        box.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(ok ? EXAM_t("STR_EXAM_correct") : EXAM_t("STR_EXAM_wrong")) + "</div>" +
          "<p class=\"grammar-p\">" + EXAM_esc(EXAM_t("STR_EXAM_correct")) + ": " + EXAM_esc(opts[q.a]) + "</p>" +
          (exText ? "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_explanation")) + "</div><p class=\"grammar-p\">" + EXAM_esc(exText) + "</p>" : "");
        const nextBtn = EXAM_mkBtn(EXAM_t("STR_EXAM_next"), "quiz-btn", () => { qIdx++; renderQ(); });
        box.appendChild(nextBtn);
      });
      b.style.display = "block";
      b.style.marginTop = "8px";
      b.style.textAlign = "start";
      box.appendChild(b);
    });
  };
  renderQ();
}
function examLessonGroup(body, type, iconName) {
  if (typeof pathCurrentUnit !== "function" || !body) return;
  const cur = pathCurrentUnit();
  if (!cur) return;
  const g = document.createElement("div");
  g.className = "picker-group";
  g.innerHTML = "<div class=\"picker-group-title\">" + escapeHtml(t("lessonGroup")) + "</div>";
  g.appendChild(pickerOption(t("lessonCurrentEntry", { a: pathLessonName(cur) }), t("lessonEntryHint"), () => openLessonSection(type), iconName));
  body.appendChild(g);
}
function EXAM_openWritingPicker() {
  syncNavCurrent("exam:3");
  if (typeof openPicker !== "function") return;
  openPicker(EXAM_t("STR_EXAM_writeShop"));
  const body = EXAM_el("pickerBody");
  if (!body) return;
  const writeGuide = EXAM_mkDiv("write-guide-box exam-write-guide", "");
  writeGuide.innerHTML = "<div class=\"write-guide-title\">" + EXAM_esc(EXAM_t("STR_EXAM_writeGuideTitle")) + "</div><ol class=\"write-guide\"><li>" + EXAM_esc(EXAM_t("STR_EXAM_writeGuide1")) + "</li><li>" + EXAM_esc(EXAM_t("STR_EXAM_writeGuide2")) + "</li><li>" + EXAM_esc(EXAM_t("STR_EXAM_writeGuide3")) + "</li></ol>";
  body.appendChild(writeGuide);
  examLessonGroup(body, "writing", "pen");
  const store = EXAM_loadStore();
  ["A1", "A2", "B1", "B2", "C1", "TestDaF"].forEach(lv => {
    const tasks = (typeof WRITING_TASKS !== "undefined") ? WRITING_TASKS.filter(w => w.level === lv) : [];
    if (!tasks.length) return;
    const g = document.createElement("div");
    g.className = "picker-group";
    g.innerHTML = "<div class=\"picker-group-title\">" + EXAM_esc(lv === "TestDaF" ? EXAM_t("STR_EXAM_testDaf") : lv) + "</div>";
    body.appendChild(g);
    tasks.forEach(tk => {
      const w = store.writing[tk.id];
      g.appendChild(pickerOption(EXAM_locText(tk), (tk.targetWords ? EXAM_t("STR_EXAM_targetWords") + ": " + EXAM_num(tk.targetWords) : "") + (w && typeof w.score === "number" ? " — " + EXAM_t("STR_EXAM_best") + ": " + EXAM_num(w.score) : ""), () => EXAM_openWritingTask(tk.id), "star"));
    });
  });
}
function EXAM_openWritingTask(id, fromToday) {
  navPush("exam-writing:" + id, function () { if (fromToday) returnToToday(); else EXAM_openWritingPicker(); });
  const task = (typeof WRITING_TASKS !== "undefined") ? WRITING_TASKS.find(w => w.id === id) : null;
  if (!task) return;
  const grid = EXAM_setView("STR_EXAM_writeShop", "STR_EXAM_chooseTask");
  if (!grid) return;
  const store = EXAM_loadStore();
  const saved = store.writing[id] || null;
  const wrap = EXAM_mkDiv("today-wrap", "");
  grid.appendChild(wrap);
  const todayWriteGuide = EXAM_mkDiv("write-guide-box exam-write-guide", "");
  todayWriteGuide.innerHTML = "<div class=\"write-guide-title\">" + EXAM_esc(EXAM_t("STR_EXAM_writeGuideTitle")) + "</div><ol class=\"write-guide\"><li>" + EXAM_esc(EXAM_t("STR_EXAM_writeGuide1")) + "</li><li>" + EXAM_esc(EXAM_t("STR_EXAM_writeGuide2")) + "</li><li>" + EXAM_esc(EXAM_t("STR_EXAM_writeGuide3")) + "</li></ol>";
  wrap.appendChild(todayWriteGuide);
  EXAM_renderWritingTask(task, wrap, (score, data) => {
    store.writing[id] = { score: score, text: data.text, points: data.points, rubric: data.rubric, date: fmtDate(new Date()) };
    EXAM_saveStore(store);
    recordDayTaught("writing", id);
    if (typeof awardAction === "function") awardAction("writingCorrect");
    if (typeof recordActivity === "function") recordActivity();
    const done = EXAM_mkDiv("today-section", "");
    done.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_saved")) + "</div><div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_score")) + ": " + EXAM_num(score) + " " + EXAM_esc(EXAM_t("STR_EXAM_scoreOutOf")) + "</div>";
    wrap.appendChild(done);
  }, saved);
  wrap.appendChild(EXAM_mkBtn(EXAM_t("STR_EXAM_back"), "quiz-btn", () => { if (fromToday) returnToToday(); else EXAM_openWritingPicker(); }));
}
function EXAM_openListenPicker() {
  syncNavCurrent("exam:4");
  if (typeof openPicker !== "function") return;
  openPicker(EXAM_t("STR_EXAM_listenBank"));
  const body = EXAM_el("pickerBody");
  if (!body) return;
  examLessonGroup(body, "listening", "headphones");
  const store = EXAM_loadStore();
  ["A1", "A2", "B1", "B2", "C1"].forEach(cefr => {
    const items = EXAM_LISTEN.filter(li => li.level === cefr);
    if (!items.length) return;
    const g = document.createElement("div");
    g.className = "picker-group";
    g.innerHTML = "<div class=\"picker-group-title\">" + EXAM_esc(cefr) + "</div>";
    body.appendChild(g);
    items.forEach(li => {
      const best = store.listening[li.id];
      g.appendChild(pickerOption(EXAM_locText(li), EXAM_listenTypeLabel(li.type) + " — " + EXAM_num(EXAM_wordCount(li.script)) + " " + EXAM_t("STR_EXAM_words") + (typeof best === "number" ? " — " + EXAM_t("STR_EXAM_best") + ": " + EXAM_num(best) + "%" : ""), () => EXAM_openListenItem(li.id), "message"));
    });
  });
}
function EXAM_openListenItem(id) {
  navPush("exam-listen:" + id, function () { EXAM_openListenPicker(); });
  const li = EXAM_LISTEN.find(x => x.id === id);
  if (!li) return;
  const grid = EXAM_setView("STR_EXAM_listenBank", "STR_EXAM_listening");
  if (!grid) return;
  const wrap = EXAM_mkDiv("today-wrap", "");
  const head = EXAM_mkDiv("today-section", "");
  head.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(EXAM_locText(li)) + "</div>" +
    "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_listenTypeLabel(li.type)) + " — " + EXAM_esc(EXAM_t("STR_EXAM_listeningNote")) + "</div>";
  wrap.appendChild(head);
  const playBox = EXAM_mkDiv("today-section", "");
  const hasAudio = EXAM_hasAudio(li.script);
  let played = false;
  const playBtn = EXAM_mkBtn(EXAM_t("STR_EXAM_play"), "quiz-btn", () => {
    if (played) return;
    played = true;
    if (typeof playAudioFile === "function") {
      playAudioFile(li.script, playBtn, () => { playBtn.disabled = false; }, 1, null, () => { playBtn.disabled = true; playBtn.textContent = EXAM_t("STR_EXAM_playedOnce"); });
    }
    playBtn.disabled = true;
    playBtn.textContent = EXAM_t("STR_EXAM_playedOnce");
  });
  if (!hasAudio) {
    playBox.appendChild(EXAM_mkDiv("today-stat-line", EXAM_esc(EXAM_t("STR_EXAM_noAudioYet"))));
    const showBtn = EXAM_mkBtn(EXAM_t("STR_EXAM_showScript"), "quiz-btn", () => {
      const s = playBox.querySelector("[data-exam-script]");
      if (s) s.style.display = s.style.display === "none" ? "" : "none";
    });
    playBox.appendChild(showBtn);
    const scriptBox = EXAM_mkDiv("today-section", "");
    scriptBox.setAttribute("data-exam-script", "1");
    scriptBox.style.display = "none";
    let lines = "";
    li.script.split("\n").forEach(l => { lines += "<p class=\"grammar-p\" dir=\"ltr\">" + EXAM_esc(l) + "</p>"; });
    scriptBox.innerHTML = lines;
    playBox.appendChild(scriptBox);
  } else {
    playBox.appendChild(playBtn);
  }
  wrap.appendChild(playBox);
  grid.appendChild(wrap);
  let qIdx = 0;
  let correct = 0;
  const box = EXAM_mkDiv("today-section", "");
  wrap.appendChild(box);
  const renderQ = () => {
    if (qIdx >= li.questions.length) {
      const pct = li.questions.length ? Math.round((correct / li.questions.length) * 100) : 0;
      const store = EXAM_loadStore();
      const prev = store.listening[li.id];
      if (typeof prev !== "number" || pct > prev) store.listening[li.id] = pct;
      EXAM_saveStore(store);
      if (typeof awardAction === "function") awardAction("lessonComplete");
      if (typeof recordActivity === "function") recordActivity();
      box.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_result")) + "</div><div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_score")) + ": " + EXAM_num(pct) + "%</div>";
      return;
    }
    const q = li.questions[qIdx];
    const en = (typeof settings !== "undefined" && settings && settings.lang === "en");
    box.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_questionOf")) + " " + EXAM_num(qIdx + 1) + " " + EXAM_esc(EXAM_t("STR_EXAM_of")) + " " + EXAM_num(li.questions.length) + "</div>" +
      "<p class=\"grammar-p\" dir=\"ltr\">" + EXAM_esc(q.q) + "</p>";
    const opts = en ? (q.oe || q.o) : q.o;
    shuffle(opts.map((_, i) => i)).forEach(oi => {
      const opt = opts[oi];
      const b = EXAM_mkBtn(opt, "quiz-btn", () => {
        const ok = oi === q.a;
        if (ok) correct++;
        else recordMistake({ source: "exam", skill: "listening", key: li.id + ":" + qIdx, prompt: q.q, chosen: opt, correct: opts[q.a], explanationFa: q.explain_fa || "", explanationEn: q.explain_en || "", audioKey: li.script || "" });
        if (typeof playFeedback === "function") playFeedback(ok ? "correct" : "wrong");
        const exText = EXAM_explainFor(q);
        box.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(ok ? EXAM_t("STR_EXAM_correct") : EXAM_t("STR_EXAM_wrong")) + "</div>" +
          "<p class=\"grammar-p\">" + EXAM_esc(EXAM_t("STR_EXAM_correct")) + ": " + EXAM_esc(opts[q.a]) + "</p>" +
          (exText ? "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_explanation")) + "</div><p class=\"grammar-p\">" + EXAM_esc(exText) + "</p>" : "");
        const nextBtn = EXAM_mkBtn(EXAM_t("STR_EXAM_next"), "quiz-btn", () => { qIdx++; renderQ(); });
        box.appendChild(nextBtn);
      });
      b.style.display = "block";
      b.style.marginTop = "8px";
      b.style.textAlign = "start";
      box.appendChild(b);
    });
  };
  renderQ();
  wrap.appendChild(EXAM_mkBtn(EXAM_t("STR_EXAM_back"), "quiz-btn", () => EXAM_openListenPicker()));
}
function EXAM_openSpeakTrainer() {
  syncNavCurrent("exam:5");
  if (typeof openPicker !== "function") return;
  openPicker(EXAM_t("STR_EXAM_speakTrainer"));
  const body = EXAM_el("pickerBody");
  if (!body) return;
  examLessonGroup(body, "speaking", "mic");
  const store = EXAM_loadStore();
  EXAM_SPEAK_TOPICS.forEach(tp => {
    const sp = store.speaking["speak-" + tp.level];
    body.appendChild(pickerOption(tp.de, EXAM_t("STR_EXAM_level") + " " + EXAM_num(tp.level) + (sp ? " — " + EXAM_num(sp.sessions) + " " + EXAM_t("STR_EXAM_sessions") : ""), () => EXAM_openSpeakTopic(tp.level), "chat"));
  });
}
function EXAM_openSpeakTopic(level) {
  navPush("exam-speak:" + level, function () { EXAM_openSpeakTrainer(); });
  const topic = EXAM_SPEAK_TOPICS[level - 1];
  if (!topic) return;
  const grid = EXAM_setView("STR_EXAM_speakTrainer", "STR_EXAM_topic");
  if (!grid) return;
  const wrap = EXAM_mkDiv("today-wrap", "");
  grid.appendChild(wrap);
  EXAM_renderSpeakTalk({ kind: "speakTalk", topic: topic }, wrap, score => {
    const store = EXAM_loadStore();
    const prev = store.speaking["speak-" + level] || { sessions: 0, best: 0 };
    prev.sessions = prev.sessions + 1;
    if (score > prev.best) prev.best = score;
    store.speaking["speak-" + level] = prev;
    EXAM_saveStore(store);
    if (typeof awardAction === "function") awardAction("lessonComplete");
    if (typeof recordActivity === "function") recordActivity();
    const done = EXAM_mkDiv("today-section", "");
    done.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_saved")) + "</div><div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_score")) + ": " + EXAM_num(score) + " " + EXAM_esc(EXAM_t("STR_EXAM_scoreOutOf")) + "</div>";
    wrap.appendChild(done);
  });
  wrap.appendChild(EXAM_mkBtn(EXAM_t("STR_EXAM_back"), "quiz-btn", () => EXAM_openSpeakTrainer()));
}
function EXAM_openSprachPicker() {
  syncNavCurrent("exam:6");
  navPush("exam-sprach", function () { EXAM_openExamPicker(); });
  const grid = EXAM_setView("STR_EXAM_sprach", "STR_EXAM_sprachSub");
  if (!grid) return;
  const items = EXAM_buildSprachItems();
  const store = EXAM_loadStore();
  const wrap = EXAM_mkDiv("today-wrap", "");
  wrap.innerHTML = "<div class=\"today-section\"><div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_sprach")) + "</div>" +
    "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_questions")) + ": " + EXAM_num(items.length) + "</div>" +
    "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_best")) + ": " + EXAM_num(store.sprach.best || 0) + "%</div>" +
    "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_sprachSub")) + "</div></div>";
  if (typeof pathCurrentUnit === "function" && pathCurrentUnit()) wrap.appendChild(EXAM_mkBtn(t("lessonCurrentEntry", { a: pathLessonName(pathCurrentUnit()) }), "quiz-btn", () => openLessonSection("grammar"), "book"));
  wrap.appendChild(EXAM_mkBtn(EXAM_t("STR_EXAM_startRound") + " (20)", "quiz-btn", () => EXAM_runSprachRound(items), "quiz"));
  wrap.appendChild(EXAM_mkBtn(EXAM_t("STR_EXAM_back"), "quiz-btn", () => EXAM_openExamPicker()));
  grid.appendChild(wrap);
}
function EXAM_runSprachRound(allItems) {
  navPush("exam-sprach-round", function () { EXAM_openSprachPicker(); });
  const store = EXAM_loadStore();
  const rounds = store.sprach.rounds || 0;
  const offset = (rounds * 20) % Math.max(1, allItems.length);
  const items = [];
  for (let i = 0; i < 20 && allItems.length; i++) items.push(allItems[(offset + i) % allItems.length]);
  let qIdx = 0;
  let correct = 0;
  const grid = EXAM_setView("STR_EXAM_sprach", "STR_EXAM_round");
  if (!grid) return;
  const wrap = EXAM_mkDiv("today-wrap", "");
  grid.appendChild(wrap);
  const timerLine = EXAM_mkDiv("today-stat-line", "");
  wrap.appendChild(timerLine);
  EXAM_startTimer(40 * 60, left => { timerLine.textContent = EXAM_t("STR_EXAM_timeLeft") + ": " + EXAM_fmtTime(left); }, () => finishRound(true));
  const box = EXAM_mkDiv("today-section", "");
  wrap.appendChild(box);
  const renderQ = () => {
    if (qIdx >= items.length) { finishRound(false); return; }
    const it = items[qIdx];
    box.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_gapFill")) + " — " + EXAM_esc(EXAM_t("STR_EXAM_questionOf")) + " " + EXAM_num(qIdx + 1) + " " + EXAM_esc(EXAM_t("STR_EXAM_of")) + " " + EXAM_num(items.length) + "</div>" +
      "<p class=\"grammar-p\" dir=\"ltr\">" + EXAM_esc(it.sentence) + "</p>" +
      "<p class=\"grammar-p\">" + EXAM_esc(it.meaning) + "</p>";
    it.options.forEach((opt, oi) => {
      const b = EXAM_mkBtn(opt, "quiz-btn", () => {
        const ok = oi === it.correctIndex;
        if (ok) correct++;
        else recordMistake({ source: "exam", skill: "grammar", key: it.id || it.sentence, prompt: it.sentence, chosen: opt, correct: it.options[it.correctIndex], explanationFa: it.explain_fa || it.meaning || "", explanationEn: it.explain_en || "", audioKey: it.full || "" });
        if (typeof playFeedback === "function") playFeedback(ok ? "correct" : "wrong");
        const exText = EXAM_explainFor(it);
        box.innerHTML = "<div class=\"today-section-title\">" + EXAM_esc(ok ? EXAM_t("STR_EXAM_correct") : EXAM_t("STR_EXAM_wrong")) + "</div>" +
          "<p class=\"grammar-p\" dir=\"ltr\">" + EXAM_esc(it.full) + "</p>" +
          (exText ? "<p class=\"grammar-p\">" + EXAM_esc(exText) + "</p>" : "");
        const nextBtn = EXAM_mkBtn(EXAM_t("STR_EXAM_next"), "quiz-btn", () => { qIdx++; renderQ(); });
        box.appendChild(nextBtn);
      });
      b.style.display = "block";
      b.style.marginTop = "8px";
      b.style.textAlign = "start";
      box.appendChild(b);
    });
  };
  const finishRound = timedOut => {
    EXAM_stopTimer();
    const pct = items.length ? Math.round((correct / items.length) * 100) : 0;
    const s2 = EXAM_loadStore();
    s2.sprach.rounds = (s2.sprach.rounds || 0) + 1;
    if (pct > (s2.sprach.best || 0)) s2.sprach.best = pct;
    EXAM_saveStore(s2);
    if (typeof awardAction === "function") awardAction("lessonComplete");
    if (typeof recordActivity === "function") recordActivity();
    const g2 = EXAM_setView("STR_EXAM_sprach", "STR_EXAM_sprachDone");
    if (!g2) return;
    const w2 = EXAM_mkDiv("today-wrap", "");
    w2.innerHTML = "<div class=\"today-section\"><div class=\"today-section-title\">" + EXAM_esc(EXAM_t("STR_EXAM_sprachDone")) + "</div>" +
      "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_score")) + ": " + EXAM_num(pct) + "%</div>" +
      (timedOut ? "<div class=\"today-stat-line\">" + EXAM_esc(EXAM_t("STR_EXAM_timeUp")) + "</div>" : "") + "</div>";
    w2.appendChild(EXAM_mkBtn(EXAM_t("STR_EXAM_tryAgain"), "quiz-btn", () => EXAM_runSprachRound(allItems), "sparkles"));
    w2.appendChild(EXAM_mkBtn(EXAM_t("STR_EXAM_back"), "quiz-btn", () => EXAM_openExamPicker()));
    g2.appendChild(w2);
  };
  renderQ();
}
function openToday() {
  navPush("today", navCurrentRestore());
  resetViewState();
  closeQuiz();
  todayMode = true;
  convMode = false;
  reviewMode = false;
  categoryMode = false;
  sentenceMode = false;
  grammarMode = false;
  storyMode = false;
  query = "";
  $("searchInput").value = "";
  recordLastView("today");
  document.querySelectorAll(".level-tile").forEach(x => x.classList.remove("active"));
  const qb = $("levelQuizBtn");
  if (qb) qb.style.display = "none";
  const tools = $("levelTools");
  if (tools) tools.style.display = "none";
  renderToday();
  syncNavCurrent("today");
  closeSidebar();
  positionPathCurrent(false);
}
function returnToToday() {
  for (let i = navStack.length - 1; i >= 0; i--) {
    if (navStack[i].key === "today") {
      navStack.splice(i + 1);
      break;
    }
  }
  openToday();
}
function renderToday() {
  renderTodayLevel();
}
function plantWordsForLevel(levelNum) {
  const level = LEVELS.find(l => l.number === levelNum) || LEVELS[0];
  return coreOrderedWords(level.words).filter(w => !learned.has(w.d)).slice(0, 5);
}
function openPlanting(levelNum, presetWords) {
  navPush("plant", navCurrentRestore());
  resetViewState();
  const fixedLevel = (typeof levelNum === "number" && levelNum >= 1 && levelNum <= LEVELS.length) ? levelNum : 0;
  const next = { level: fixedLevel || todayLevel() };
  let words = Array.isArray(presetWords) && presetWords.length ? presetWords.slice(0, 20) : plantWordsForLevel(next.level);
  if (!words.length && !fixedLevel) {
    for (let n = next.level + 1; n <= LEVELS.length; n++) {
      words = plantWordsForLevel(n);
      if (words.length) break;
    }
  }
  if (!words.length && !fixedLevel) {
    for (let n = 1; n < next.level; n++) {
      words = plantWordsForLevel(n);
      if (words.length) break;
    }
  }
  if (!words.length) { returnToToday(); return; }
  const qb = $("levelQuizBtn");
  if (qb) qb.style.display = "none";
  const tools = $("levelTools");
  if (tools) tools.style.display = "none";
  plant = { words: words, wi: 0, step: 0, options: null, optKey: "" };
  renderPlant();
}
function plantOptions(w) {
  const key = plant.wi + ":" + plant.step;
  if (plant.optKey !== key) {
    const level = LEVELS.find(l => l.words.some(x => x.d === w.d)) || LEVELS[0];
    const pool = pickDistractors(level.words, w, x => x.f, 3, true);
    plant.optKey = key;
    plant.options = shuffle([w].concat(pool));
  }
  return plant.options;
}
function renderPlant() {
  const grid = $("grid");
  const empty = $("empty");
  const countEl = $("count");
  if (!grid || !plant) return;
  todayMode = true;
  empty.style.display = "none";
  if (pageObserver) pageObserver.disconnect();
  grid.innerHTML = "";
  const w = plant.words[plant.wi];
  const total = plant.words.length;
  const wrap = document.createElement("div");
  wrap.className = "today-wrap plant-wrap";
  let body = "";
  const progress = `<div class="plant-progress">${t("plantProgress", { a: num(plant.wi + 1), b: num(total) })}</div>`;
  if (plant.step === 0) {
    body = `
      <div class="plant-step-title">${t("plantStepSee")}</div>
      <div class="plant-word" dir="ltr">${escapeHtml(wordDisplay(w))}</div>
      ${w.a ? `<div class="plant-art">${escapeHtml(w.a)}</div>` : ""}
      <div class="plant-fa">${escapeHtml(w.f)}</div>
      <div class="plant-en" dir="ltr">${escapeHtml(w.e)}</div>
      <div class="plant-fp">${w.fp ? t("fpLabel") + ": " + escapeHtml(w.fp) : ""}${w.i ? ` <span dir="ltr">${escapeHtml(w.i)}</span>` : ""}</div>
      <div class="plant-audio">${audioButton(w.d, undefined, w.a)}</div>
      <button class="quiz-btn plant-next" type="button" id="plantNextBtn">${t("nextQuestion")}</button>`;
  } else if (plant.step === 1) {
    const opts = plantOptions(w);
    body = `
      <div class="plant-step-title">${t("plantStepMcq")}</div>
      <div class="plant-word" dir="ltr">${escapeHtml(wordDisplay(w))}</div>
      <div class="plant-options">${opts.map(o => `<button class="quiz-btn plant-opt" type="button" data-correct="${o.d === w.d ? "1" : "0"}">${escapeHtml(o.f)}</button>`).join("")}</div>
      <div class="plant-feedback" id="plantFeedback"></div>`;
  } else if (plant.step === 2) {
    const opts = plantOptions(w);
    body = `
      <div class="plant-step-title">${t("plantStepRev")}</div>
      <div class="plant-fa big">${escapeHtml(w.f)}</div>
      <div class="plant-options">${opts.map(o => `<button class="quiz-btn plant-opt" type="button" data-correct="${o.d === w.d ? "1" : "0"}" dir="ltr">${escapeHtml(wordDisplay(o))}</button>`).join("")}</div>
      <div class="plant-feedback" id="plantFeedback"></div>`;
  } else {
    body = `
      <div class="plant-step-title">${t("plantStepType")}</div>
      <div class="plant-fa big">${escapeHtml(w.f)}</div>
      <div class="plant-en" dir="ltr">${escapeHtml(w.e)}</div>
      <input type="text" id="plantInput" class="dict-input" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" placeholder="Deutsch…">
      <div class="plant-feedback" id="plantFeedback"></div>
      <button class="quiz-btn plant-next" type="button" id="plantCheckBtn">${t("dictCheck")}</button>`;
  }
  wrap.innerHTML = progress + body;
  grid.appendChild(wrap);
  countEl.textContent = t("plant");
  if (plant.step === 0) {
    const nb = $("plantNextBtn");
    if (nb) nb.addEventListener("click", () => { plant.step = 1; renderPlant(); });
    speakGerman(w.d, null, undefined, w.a);
  } else if (plant.step === 1 || plant.step === 2) {
    wrap.querySelectorAll(".plant-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        const fb = $("plantFeedback");
        if (btn.dataset.correct === "1") {
          plant.step++;
          renderPlant();
        } else {
          btn.disabled = true;
          btn.classList.add("wrong");
          recordMistake({ source: "plant", skill: "words", key: w.d, prompt: plant.step === 1 ? wordDisplay(w) : w.f, chosen: btn.textContent.trim(), correct: plant.step === 1 ? w.f : wordDisplay(w), explanationFa: "«" + wordDisplay(w) + "» به معنای «" + w.f + "» است.", explanationEn: "«" + wordDisplay(w) + "» means «" + w.e + "».", audioKey: w.d });
          if (fb) { fb.textContent = t("fbWrong"); scrollDownToFeedback(fb, btn); }
        }
      });
    });
  } else {
    const input = $("plantInput");
    if (input) input.focus();
    const cb = $("plantCheckBtn");
    if (cb) cb.addEventListener("click", plantCheckType);
    if (input) input.addEventListener("keydown", e => { if (e.key === "Enter") plantCheckType(); });
  }
}
function plantCheckType() {
  const input = $("plantInput");
  const fb = $("plantFeedback");
  if (!input || !plant) return;
  const w = plant.words[plant.wi];
  const ok = normWrite(input.value) === normWrite(w.d);
  playFeedback(ok ? "correct" : "wrong");
  if (ok) {
    plantWordDone(w);
  } else {
    recordMistake({ source: "plant", skill: "writing", key: w.d, prompt: w.f, chosen: input.value, correct: wordDisplay(w), explanationFa: "«" + wordDisplay(w) + "» به معنای «" + w.f + "» است.", explanationEn: "«" + wordDisplay(w) + "» means «" + w.e + "».", audioKey: w.d });
    if (fb) { fb.textContent = t("fbWrong") + " — " + wordDisplay(w); scrollDownToFeedback(fb, input); }
    input.select();
  }
}
function plantWordDone(w) {
  if (!learned.has(w.d)) {
    learned.add(w.d);
    saveLearned();
    const dates = loadLearnedDates();
    dates[w.d] = fmtDate(new Date());
    saveLearnedDates(dates);
    updateReviewCount();
  }
  fsrsGradeWord(w.d, 3, 7);
  recordDayTaught("vocab", w.d);
  if (typeof awardAction === "function") awardAction("plantWord");
  if (typeof questCount === "function") questCount("new");
  if (learnedTodayCount() >= (settings.dailyGoal || 10)) {
    if (typeof questCount === "function") questCount("goal");
  }
  recordActivity();
  if (typeof flushFsrsSave === "function") flushFsrsSave();
  if (typeof flushXpSave === "function") flushXpSave();
  plant.wi++;
  plant.step = 0;
  plant.optKey = "";
  if (plant.wi >= plant.words.length) {
    plant = null;
    returnToToday();
    return;
  }
  renderPlant();
}

function isDifficultWord(german) {
  if (flagged.has(german)) return true;
  const rec = fsrsStateFor(german);
  return window.FSRS ? window.FSRS.isDifficult(rec, fsrsDay()) : false;
}
function openDifficult() {
  navPush("difficult", navCurrentRestore());
  resetViewState();
  closeQuiz();
  todayMode = true;
  convMode = false;
  reviewMode = false;
  categoryMode = false;
  sentenceMode = false;
  grammarMode = false;
  storyMode = false;
  query = "";
  $("searchInput").value = "";
  document.querySelectorAll(".level-tile").forEach(x => x.classList.remove("active"));
  const qb = $("levelQuizBtn");
  if (qb) qb.style.display = "none";
  const tools = $("levelTools");
  if (tools) tools.style.display = "none";
  renderDifficult();
  syncNavCurrent("difficult");
  closeSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function renderDifficult() {
  const grid = $("grid");
  const empty = $("empty");
  const countEl = $("count");
  if (!grid) return;
  empty.style.display = "none";
  if (pageObserver) pageObserver.disconnect();
  grid.innerHTML = "";
  const words = difficultWords();
  const wrap = document.createElement("div");
  wrap.className = "today-wrap diff-wrap";
  if (!words.length) {
    wrap.innerHTML = `<div class="today-section"><div class="today-section-title">${t("difficult")}</div><div class="today-stat-line">${t("difficultEmpty")}</div><div class="today-stat-line">${t("difficultSource")}</div></div>`;
    grid.appendChild(wrap);
    countEl.textContent = t("difficult");
    return;
  }
  wrap.innerHTML = `
    <div class="today-section">
      <div class="today-section-title">${t("difficult")}</div>
      <div class="today-stat-line">${t("difficultSub")}</div>
      <div class="today-stat-line">${t("difficultSource")}</div>
      <button class="quiz-btn" type="button" id="diffPracticeBtn">${t("reviewQuizBtn")}</button>
    </div>
    <div class="grid" id="diffGrid"></div>`;
  grid.appendChild(wrap);
  const dg = $("diffGrid");
  words.forEach(w => { dg.appendChild(renderCard(w)); });
  countEl.textContent = t("wordsCount", { n: num(words.length) });
  const pb = $("diffPracticeBtn");
  if (pb) pb.addEventListener("click", () => startQuiz({ id: "review-difficult", title: t("difficult"), words: words }, quizKinds(true)));
}
let speed = null;
function resetViewState() {
  if (typeof casesMode !== "undefined") casesMode = false;
  if (typeof syncCasesMenuActive === "function") syncCasesMenuActive();
  homeMode = false;
  reviewCenterMode = false;
  todayMode = false;
  convMode = false;
  reviewMode = false;
  categoryMode = false;
  sentenceMode = false;
  grammarMode = false;
  storyMode = false;
  levelCatsMode = false;
  if (speed) {
    if (speed.timer) clearInterval(speed.timer);
    if (speed.qTimer) clearTimeout(speed.qTimer);
  }
  speed = null;
  if (typeof EXAM_stopTimer === "function") EXAM_stopTimer();
  if (typeof EXAM_stopSpeakTimer === "function") EXAM_stopSpeakTimer();
  const tools = $("levelTools");
  if (tools) tools.style.display = "none";
  const qb = $("levelQuizBtn");
  if (qb) qb.style.display = "none";
  const mr = document.querySelector(".meta-row");
  if (mr) mr.style.display = "none";
  if (typeof updatePathBackButton === "function") updatePathBackButton();
}
function openSpeedReview() {
  navPush("speed", navCurrentRestore());
  syncNavCurrent("speed");
  resetViewState();
  closeQuiz();
  todayMode = true;
  convMode = false;
  reviewMode = false;
  categoryMode = false;
  sentenceMode = false;
  grammarMode = false;
  storyMode = false;
  query = "";
  $("searchInput").value = "";
  document.querySelectorAll(".level-tile").forEach(x => x.classList.remove("active"));
  const qb = $("levelQuizBtn");
  if (qb) qb.style.display = "none";
  const tools = $("levelTools");
  if (tools) tools.style.display = "none";
  const grid = $("grid");
  const empty = $("empty");
  const countEl = $("count");
  if (!grid) return;
  empty.style.display = "none";
  if (pageObserver) pageObserver.disconnect();
  grid.innerHTML = "";
  const ach = loadAchievements();
  const wrap = document.createElement("div");
  wrap.className = "today-wrap speed-wrap";
  wrap.innerHTML = `
    <div class="today-section">
      <div class="today-section-title">${t("speedReview")}</div>
      <div class="today-stat-line">${t("speedIntro")}</div>
      <div class="today-stat-line">${t("speedBest", { a: num(ach.speedBest || 0) })}</div>
      <button class="quiz-btn" type="button" id="speedStartBtn">${t("speedReview")}</button>
    </div>
    <div id="speedBody"></div>`;
  grid.appendChild(wrap);
  countEl.textContent = t("speedReview");
  const sb = $("speedStartBtn");
  if (sb) sb.addEventListener("click", startSpeedReview);
  closeSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function startSpeedReview() {
  navPush("speed", navCurrentRestore());
  const pool = shuffle(learnedWords()).slice(0, 20);
  if (pool.length < 4) { const sb = $("speedBody"); if (sb) sb.innerHTML = "<div class=\"today-stat-line\">" + escapeHtml(t("speedNeed4")) + "</div>"; return; }
  speed = { words: pool, idx: 0, score: 0, lives: 3, timeLeft: 60, timer: null, qTimer: null, qStart: 0 };
  renderSpeedQuestion();
  speed.timer = setInterval(() => {
    if (!speed) return;
    speed.timeLeft--;
    const el = $("speedTime");
    if (el) el.textContent = num(speed.timeLeft);
    if (speed.timeLeft <= 0) finishSpeedReview("time");
  }, 1000);
}
function renderSpeedQuestion() {
  const body = $("speedBody");
  if (!body || !speed) return;
  if (speed.idx >= speed.words.length) { finishSpeedReview("done"); return; }
  const w = speed.words[speed.idx];
  const level = LEVELS.find(l => l.words.some(x => x.d === w.d)) || LEVELS[0];
  const pool = pickDistractors(level.words, w, x => x.f, 3, true);
  const opts = shuffle([w].concat(pool));
  body.innerHTML = `
    <div class="speed-head">
      <span class="speed-time">${t("speedReview")} · <span id="speedTime">${num(speed.timeLeft)}</span>s</span>
      <span class="speed-lives">${t("speedLives", { a: num(speed.lives) })}</span>
      <span class="speed-score">${t("speedScore", { a: num(speed.score) })}</span>
    </div>
    <div class="speed-word" dir="ltr">${escapeHtml(wordDisplay(w))}</div>
    <div class="speed-options">${opts.map(o => `<button class="quiz-btn speed-opt" type="button" data-correct="${o.d === w.d ? "1" : "0"}">${escapeHtml(o.f)}</button>`).join("")}</div>`;
  speed.qStart = Date.now();
  if (speed.qTimer) clearTimeout(speed.qTimer);
  speed.qTimer = setTimeout(() => speedAnswer(null), 5000);
  body.querySelectorAll(".speed-opt").forEach(btn => {
    btn.addEventListener("click", () => speedAnswer(btn));
  });
}
function speedAnswer(btn) {
  if (!speed) return;
  playFeedback(btn && btn.dataset.correct === "1" ? "correct" : "wrong");
  if (speed.qTimer) { clearTimeout(speed.qTimer); speed.qTimer = null; }
  const correct = btn && btn.dataset.correct === "1";
  if (!correct) {
    const w = speed.words[speed.idx];
    if (w) recordMistake({ source: "speed", skill: "words", key: w.d, prompt: wordDisplay(w), chosen: btn ? btn.textContent.trim() : "", correct: w.f, explanationFa: "«" + wordDisplay(w) + "» به معنای «" + w.f + "» است.", explanationEn: "«" + wordDisplay(w) + "» means «" + w.e + "».", audioKey: w.d });
  }
  if (correct) {
    const secs = (Date.now() - speed.qStart) / 1000;
    speed.score++;
    if (typeof awardAction === "function") {
      awardAction("speedCorrect");
      if (secs < 3) awardAction("speedBonus");
    }
    if (typeof questCount === "function") questCount("speed");
  } else {
    speed.lives--;
  }
  speed.idx++;
  if (speed.lives <= 0) { finishSpeedReview("lives"); return; }
  renderSpeedQuestion();
}
function finishSpeedReview(reason) {
  if (!speed) return;
  if (speed.timer) { clearInterval(speed.timer); speed.timer = null; }
  if (speed.qTimer) { clearTimeout(speed.qTimer); speed.qTimer = null; }
  const score = speed.score;
  const ach = loadAchievements();
  const isBest = score > (ach.speedBest || 0);
  if (isBest) ach.speedBest = score;
  saveAchievements(ach);
  recordActivity();
  speed = null;
  const body = $("speedBody");
  if (!body) return;
  body.innerHTML = `
    <div class="today-section">
      <div class="today-section-title">${t("speedDone")}</div>
      <div class="today-stat-line">${t("speedScore", { a: num(score) })}${isBest ? " · " + t("speedBest", { a: num(score) }) : ""}</div>
      <div class="today-stat-line">${reason === "time" ? t("speedTimeUp") : reason === "lives" ? t("speedNoLives") : t("speedDone")}</div>
      <button class="quiz-btn" type="button" id="speedAgainBtn">${t("flashAgain")}</button>
    </div>`;
  const ab = $("speedAgainBtn");
  if (ab) ab.addEventListener("click", startSpeedReview);
}
function showReview() {
  navPush("review", navCurrentRestore());
  syncNavCurrent("reviewcenter");
  resetViewState();
  closeQuiz();
  reviewMode = true;
  todayMode = false;
  categoryMode = false;
  sentenceMode = false;
  grammarMode = false;
  storyMode = false;
  activeCategory = "all";
  query = "";
  $("searchInput").value = "";
  const words = learnedWords();
  activeLevel = {
    number: 0,
    title: t("review"),
    subtitle: t("reviewSub"),
    color: "emerald",
    words
  };
  document.querySelectorAll(".level-tile").forEach(t => t.classList.remove("active"));
  const qb = $("levelQuizBtn");
  if (qb) {
    qb.textContent = t("reviewQuizBtn");
    qb.style.display = "";
  }
  buildChips();
  applyFilters();
  syncNavCurrent("reviewcenter");
  closeSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function switchLevel(n) {
  if (activeLevel) navPush("level:" + n, navCurrentRestore());
  resetViewState();
  const level = LEVELS.find(l => l.number === n);
  if (!level) return;
  closeQuiz();
  todayMode = false;
  convMode = false;
  reviewMode = false;
  categoryMode = false;
  sentenceMode = false;
  grammarMode = false;
  storyMode = false;
  activeLevel = level;
  activeCategory = "all";
  learnFilter = "all";
  selectedCats.clear();
  query = "";
  $("searchInput").value = "";
  recordLastView("words:" + level.number);
  const qb = $("levelQuizBtn");
  if (qb) {
    qb.innerHTML = icon("quiz", "nav-icon btn-icon") + "<span>" + escapeHtml(t("levelQuizBtn")) + "</span>";
    qb.style.display = "";
  }
  const mr = document.querySelector(".meta-row");
  if (mr) mr.style.display = "";
  document.querySelectorAll(".level-tile").forEach(t => {
    t.classList.toggle("active", parseInt(t.dataset.level, 10) === n);
  });
  buildChips();
  applyFilters();
  syncNavCurrent("words:" + n);
  closeSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function buildChips() {
  const container = $("levelTools");
  syncLevelCatsBtn();
  if (levelCatsMode) return;
  if (!container) return;
  container.innerHTML = "";
  if (!activeLevel || activeLevel.words.length === 0) { container.style.display = "none"; return; }
  container.style.display = "";
  const group = document.createElement("div");
  group.className = "level-cats";
  const title = document.createElement("div");
  title.className = "level-cats-title";
  title.textContent = t("levelCatsTitle");
  group.appendChild(title);
  const grid = document.createElement("div");
  grid.className = "level-cats-grid";
  if (categoryMode) {
    const levels = [];
    const seen = new Set();
    activeLevel.words.forEach(w => {
      if (!seen.has(w._level)) { seen.add(w._level); levels.push(w._level); }
    });
    levels.sort((a, b) => a - b);
    const all = document.createElement("button");
    all.className = "chip active";
    all.textContent = t("allLevels");
    all.onclick = () => setCategory("all");
    grid.appendChild(all);
    levels.forEach(nn => {
      const chip = document.createElement("button");
      chip.className = "chip";
      chip.dataset.cat = String(nn);
      chip.textContent = t("levelWord") + " " + num(nn);
      chip.onclick = () => setCategory(nn);
      grid.appendChild(chip);
    });
    group.appendChild(grid);
    container.appendChild(group);
    return;
  }
  const cats = [];
  const seen = new Set();
  activeLevel.words.forEach(w => {
    if (!seen.has(w.c)) {
      seen.add(w.c);
      cats.push(w.c);
    }
  });
  cats.sort((a, b) => (sentenceMode ? sentChipLabel(a) : categoryLabel(a)).localeCompare(sentenceMode ? sentChipLabel(b) : categoryLabel(b), LOCALE()));
  const all = document.createElement("button");
  all.className = "chip active";
  all.textContent = t("catAll");
  all.onclick = () => setCategory("all");
  grid.appendChild(all);
  cats.forEach(cat => {
    const chip = document.createElement("button");
    chip.className = "chip";
    chip.dataset.cat = cat;
    chip.textContent = sentenceMode ? sentChipLabel(cat) : categoryLabel(cat);
    chip.onclick = () => setCategory(cat);
    grid.appendChild(chip);
  });
  group.appendChild(grid);
  if (sentenceMode) container.appendChild(group);
  if (!sentenceMode && !categoryMode) {
    const filt = document.createElement("div");
    filt.className = "learn-filter";
    filt.setAttribute("role", "group");
    filt.setAttribute("aria-label", t("filterAll"));
    [["all", t("filterAll")], ["unlearned", t("filterUnlearned")], ["learned", t("filterLearned")], ["known", t("filterKnown")]].forEach(([id, label]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "learn-filter-btn" + (learnFilter === id ? " active" : "");
      b.textContent = label;
      b.addEventListener("click", () => {
        learnFilter = id;
        filt.querySelectorAll(".learn-filter-btn").forEach(x => x.classList.toggle("active", x === b));
        applyFilters();
      });
      filt.appendChild(b);
    });
    container.appendChild(filt);
  }
}
function syncLevelCatsBtn() {
  const btn = $("levelCatsBtn");
  const qb = $("levelQuizBtn");
  const show = !!activeLevel && activeLevel.number > 0 && !categoryMode && !sentenceMode && !reviewMode && !grammarMode && !storyMode && !todayMode && !convMode && !levelCatsMode && (typeof casesMode === "undefined" || !casesMode) && (!qb || qb.style.display !== "none");
  if (btn) {
    btn.style.display = show ? "" : "none";
    btn.classList.toggle("active", selectedCats.size > 0);
  }
  const fb = $("levelFlashBtn");
  if (fb) fb.style.display = show ? "" : "none";
}
function toggleLevelCat(cat) {
  if (selectedCats.has(cat)) selectedCats.delete(cat);
  else selectedCats.add(cat);
  activeCategory = "all";
  syncLevelCatsBtn();
  buildChips();
  applyFilters();
}
function clearLevelCats() {
  selectedCats.clear();
  activeCategory = "all";
  syncLevelCatsBtn();
  buildChips();
  applyFilters();
}
function setCategory(cat) {
  selectedCats.clear();
  syncLevelCatsBtn();
  activeCategory = cat;
  document.querySelectorAll(".chip").forEach(c => {
    c.classList.toggle("active", String(c.dataset.cat || "all") === String(cat));
  });
  applyFilters();
}

function levelCatsShownCount() {
  if (!activeLevel) return 0;
  if (selectedCats.size === 0) return activeLevel.words.length;
  let n = 0;
  activeLevel.words.forEach(w => { if (selectedCats.has(w.c)) n++; });
  return n;
}
function openLevelCats() {
  if (!activeLevel || activeLevel.number <= 0) return;
  navPush("levelcats:" + activeLevel.number, navBackToLevel(activeLevel.number));
  resetViewState();
  levelCatsMode = true;
  closeQuiz();
  recordLastView("levelcats:" + activeLevel.number);
  const toolbar = document.querySelector(".toolbar");
  if (toolbar) toolbar.style.display = "none";
  renderLevelCatsPage();
  syncNavCurrent("levelcats:" + activeLevel.number);
  closeSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function renderLevelCatsPage() {
  const grid = $("grid");
  const empty = $("empty");
  if (!grid || !activeLevel) return;
  if (empty) empty.style.display = "none";
  grid.style.display = "";
  const cats = [];
  const counts = new Map();
  activeLevel.words.forEach(w => {
    if (!counts.has(w.c)) { counts.set(w.c, 0); cats.push(w.c); }
    counts.set(w.c, counts.get(w.c) + 1);
  });
  cats.sort((a, b) => categoryLabel(a).localeCompare(categoryLabel(b), LOCALE()));
  grid.innerHTML = `
    <div class="level-cats-page">
      <div class="level-cats-page-head"><button class="quiz-close" type="button" id="levelCatsBackBtn">${escapeHtml(t("backToWords"))}</button></div>
      <div class="level-cats-page-title">${escapeHtml(levelTitle(activeLevel))} — ${escapeHtml(t("levelCatsTitle"))}</div>
      <div class="level-cats-hint">${escapeHtml(t("levelCatsHint"))}</div>
      <div class="picker-list" id="levelCatsList"></div>
      <button class="quiz-btn" type="button" id="levelCatsShowBtn">${escapeHtml(t("levelCatsShow", { n: num(levelCatsShownCount()) }))}</button>
    </div>`;
  const list = $("levelCatsList");
  const mkRow = (cat, label, count, isActive, onPick) => {
    const row = document.createElement("button");
    row.type = "button";
    row.className = "picker-option" + (isActive ? " active" : "");
    row.innerHTML = (cat ? icon(categoryIcon(cat), "cat-icon") : "") + `<span class="picker-option-text"><span class="picker-option-label">${pickerLtrHtml(label)}</span><span class="card-meta picker-option-meta picker-option-sub">${pickerLtrHtml(t("wordsCount", { n: num(count) }))}</span></span>`;
    row.addEventListener("click", onPick);
    list.appendChild(row);
  };
  mkRow(null, t("catAll"), activeLevel.words.length, selectedCats.size === 0, () => { clearLevelCats(); renderLevelCatsPage(); });
  cats.forEach(cat => {
    mkRow(cat, categoryLabel(cat), counts.get(cat), selectedCats.has(cat), () => { toggleLevelCat(cat); renderLevelCatsPage(); });
  });
  const back = $("levelCatsBackBtn");
  if (back) back.addEventListener("click", () => closeLevelCatsToWords(false));
  const show = $("levelCatsShowBtn");
  if (show) show.addEventListener("click", () => closeLevelCatsToWords(true));
}
function closeLevelCatsToWords(keep) {
  const n = activeLevel ? activeLevel.number : 0;
  navDrop("levelcats:" + n);
  if (!keep) {
    selectedCats.clear();
    activeCategory = "all";
  }
  syncLevelCatsBtn();
  showLevelWords();
}
function showLevelWords() {
  levelCatsMode = false;
  closeQuiz();
  const qb = $("levelQuizBtn");
  if (qb) {
    qb.innerHTML = icon("quiz", "nav-icon btn-icon") + "<span>" + escapeHtml(t("levelQuizBtn")) + "</span>";
    qb.style.display = "";
  }
  const mr = document.querySelector(".meta-row");
  if (mr) mr.style.display = "";
  const toolbar = document.querySelector(".toolbar");
  if (toolbar) toolbar.style.display = "";
  const tools = $("levelTools");
  if (tools) tools.style.display = "";
  document.querySelectorAll(".level-tile").forEach(x => x.classList.toggle("active", !!activeLevel && parseInt(x.dataset.level, 10) === activeLevel.number));
  syncLevelCatsBtn();
  buildChips();
  applyFilters();
  if (activeLevel && activeLevel.number) syncNavCurrent("words:" + activeLevel.number);
  closeSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

let GLOBAL_WORDS = [];
let GLOBAL_SENTENCES = [];
let searchIndexReady = false;
function buildGlobalSearchIndex() {
  GLOBAL_WORDS = [];
  GLOBAL_SENTENCES = [];
  LEVELS.forEach(l => l.words.forEach(w => {
    const c = Object.assign({}, w);
    c._level = l.number;
    GLOBAL_WORDS.push(c);
  }));
  SENTENCES.forEach(x => GLOBAL_SENTENCES.push({ d: x.d, f: x.f, e: x.e, i: x.i, fp: x.fp, c: x.c, _isSentence: true }));
  CASUAL_SENTENCES.forEach(x => GLOBAL_SENTENCES.push({ d: x.d, f: x.f, e: x.e, i: x.i, fp: x.fp, c: x.c, _isSentence: true }));
  searchIndexReady = true;
}
function scheduleGlobalSearchIndex() {
  if (searchIndexReady) return;
  const build = () => { if (!searchIndexReady) buildGlobalSearchIndex(); };
  if (typeof window !== "undefined" && typeof window.requestIdleCallback === "function") window.requestIdleCallback(build, { timeout: 2000 });
  else setTimeout(build, 0);
}
function globalSearch(q) {
  if (!searchIndexReady) buildGlobalSearchIndex();
  const needle = q.trim().toLowerCase();
  if (!needle) return [];
  const out = [];
  const match = w => (w.d || "").toLowerCase().includes(needle) || (w.f || "").includes(needle) || (w.e || "").toLowerCase().includes(needle) || (w.fp || "").includes(needle);
  GLOBAL_WORDS.forEach(w => {
    if (!match(w)) return;
    if (learnFilter === "learned" && !flagged.has(w.d)) return;
    if (learnFilter === "known" && !learned.has(w.d)) return;
    if (learnFilter === "unlearned" && learned.has(w.d)) return;
    out.push(w);
  });
  if (learnFilter === "all") {
    GLOBAL_SENTENCES.forEach(w => { if (match(w)) out.push(w); });
  }
  return out.slice(0, 200);
}
function filterWords() {
  if (!activeLevel) return [];
  if (query !== "") return globalSearch(query);
  return activeLevel.words.filter(w => {
    if (categoryMode) {
      if (activeCategory !== "all" && w._level !== activeCategory) return false;
    } else if (activeCategory !== "all" && w.c !== activeCategory) return false;
    if (!categoryMode && !sentenceMode && activeLevel.number > 0 && selectedCats.size > 0 && !selectedCats.has(w.c)) return false;
    if (learnFilter === "learned" && !flagged.has(w.d)) return false;
    if (learnFilter === "known" && !learned.has(w.d)) return false;
    if (learnFilter === "unlearned" && learned.has(w.d)) return false;
    return true;
  });
}

function inflectFa() { return (typeof settings === "undefined" || settings.lang !== "en"); }
function wordNoteFor(w) {
  const notes = window.WORD_NOTES || {};
  return notes[w.d + "|" + (w.a || "")] || notes[w.d] || null;
}
function wordNoteKindLabel(k) {
  const labels = {
    "case": ["حالت و حرف اضافه", "Case & preposition"],
    "irregular-form": ["شکل نامنظم", "Irregular form"],
    "irregular-plural": ["جمع نامنظم", "Irregular plural"],
    "separable": ["پیشوند", "Prefix behaviour"],
    "register": ["سبک کاربرد", "Register"],
    "false-friend": ["دوست دروغین", "False friend"],
    "indeclinable": ["غیرقابل صرف", "Indeclinable"]
  };
  const pair = labels[k] || ["توضیح", "Note"];
  return settings.lang === "en" ? pair[1] : pair[0];
}
function wordFamilyFor(w) {
  const fams = window.WORD_FAMILIES || {};
  return fams[w.d] || [];
}
function wordFamilyHtml(w) {
  const fam = wordFamilyFor(w);
  if (!fam.length) return "";
  const rows = fam.map(m => `<div class="wordfam-row"><div class="wordfam-head"><span class="wordfam-word" dir="ltr">${m.a ? `<span class="word-art" style="color: var(--${m.a})">${escapeHtml(capFirst(m.a))}</span> ` : ""}${escapeHtml(m.w)}</span><span class="wordfam-pos">${escapeHtml(settings.lang === "en" ? m.posEn : m.pos)}</span></div><div class="wordfam-fa">${escapeHtml(m.fa)}</div><div class="wordfam-en" dir="ltr">${escapeHtml(m.en)}</div></div>`).join("");
  return `<div class="wordfam"><div class="wordfam-title">${escapeHtml(t("wordFamilyTitle"))}</div>${rows}</div>`;
}
function inflectFor(w) {
  if (!w || !w.d || typeof window === "undefined") return null;
  if (w.t === "فعل") {
    if (window.INFLECT_VERBS && window.INFLECT_VERBS[w.d]) return window.INFLECT_VERBS[w.d];
    if (window.INFLECT_VERBS && window.INFLECT_VERBS["__regular__"]) {
      const rule = window.INFLECT_VERBS["__regular__"];
      return { kind: "verb", regular: true, base: w.d, note_fa: rule.note_fa, note_en: rule.note_en, examples: rule.examples || [], rows: rule.forms || [] };
    }
    if (window.INFLECT_A && window.INFLECT_A[w.d]) return window.INFLECT_A[w.d];
    return null;
  }
  if (window.INFLECT_A && window.INFLECT_A[w.d]) return window.INFLECT_A[w.d];
  if (window.INFLECT_VERBS && window.INFLECT_VERBS[w.d]) return window.INFLECT_VERBS[w.d];
  return null;
}
function inflectTitle(entry) {
  if (!entry) return "";
  return inflectFa() ? (entry.title_fa || entry.title_en || "") : (entry.title_en || entry.title_fa || "");
}
function inflectNote(entry) {
  if (!entry) return "";
  return inflectFa() ? (entry.note_fa || entry.note_en || "") : (entry.note_en || entry.note_fa || "");
}
function inflectNeedsE(stem) {
  if (/[dt]$/.test(stem)) return true;
  if (stem.endsWith("m") || stem.endsWith("n")) {
    if (stem.endsWith("chn")) return true;
    const c = stem.charAt(stem.length - 2);
    return "tdkgfszbp".indexOf(c) !== -1;
  }
  return false;
}
function inflectGenForms(inf, entry) {
  if (!inf || typeof inf !== "string") return null;
  let refl = false;
  let work = inf;
  if (work.indexOf("sich ") === 0) { refl = true; work = work.slice(5); }
  if (work.indexOf(" ") !== -1) return null;
  const isQuirk = !!(entry && !entry.regular);
  let prefix = "";
  let sep = false;
  if (entry && entry.sepPart) { prefix = entry.sepPart; sep = !!entry.sep; }
  else if (typeof PROD_splitVerb === "function") {
    const sp = PROD_splitVerb(work);
    if (sp.prefix && sp.base.length >= 4 && sp.base.endsWith("n")) { prefix = sp.prefix; sep = sp.sep; }
  }
  let base = work;
  if (prefix && work.indexOf(prefix) === 0) base = work.slice(prefix.length);
  if (isQuirk && !(entry && entry.irregular === false && entry.sep === true && entry.sepPart) && typeof window !== "undefined" && window.INFLECT_VERBS && window.INFLECT_VERBS[base] && window.INFLECT_VERBS[base].forms) return null;
  const isEln = base.endsWith("eln");
  const isErn = base.endsWith("ern");
  const isIeren = base.endsWith("ieren");
  if (!base.endsWith("n")) return null;
  const stem = (isEln || isErn) ? base.slice(0, -1) : base.slice(0, -2);
  if (stem.length < 2) return null;
  const needsE = inflectNeedsE(stem);
  const endsS = /[sßxz]$/.test(stem);
  const ichStem = isEln ? stem.slice(0, -2) + "le" : stem + "e";
  const duStem = needsE ? stem + "est" : (endsS ? stem + "t" : stem + "st");
  const erStem = needsE ? stem + "et" : stem + "t";
  const pretStem = needsE ? stem + "ete" : stem + "te";
  const partStem = isIeren ? stem + "t" : (needsE ? stem + "et" : stem + "t");
  const baseSplit = (typeof PROD_splitVerb === "function") ? PROD_splitVerb(base) : { prefix: "", base: base, sep: false };
  const baseNoGe = isIeren || (sep && baseSplit.prefix !== "" && !baseSplit.sep && baseSplit.base.length >= 4 && baseSplit.base.endsWith("n"));
  const part2 = isIeren ? (prefix === "" ? partStem : prefix + partStem) : (sep ? prefix + (baseNoGe ? partStem : "ge" + partStem) : (prefix === "" ? "ge" + partStem : prefix + partStem));
  let aux = "haben";
  if (entry && entry.aux) aux = entry.aux;
  else if (typeof PROD_SEIN_VERBS !== "undefined" && PROD_SEIN_VERBS.indexOf(work) !== -1) aux = "sein";
  const pron = { ich: "mich", du: "dich", er: "sich", wir: "uns", ihr: "euch", sie: "sich", pret: "mich" };
  const attach = (form, person) => {
    if (!refl) {
      if (prefix === "") return form;
      return sep ? form + " " + prefix : prefix + form;
    }
    if (prefix === "") return form + " " + pron[person];
    if (sep) return form + " " + pron[person] + " " + prefix;
    return prefix + form + " " + pron[person];
  };
  const plain = (form) => {
    if (prefix === "") return form;
    return sep ? form + " " + prefix : prefix + form;
  };
  const wirF = refl ? attach(base, "wir") : plain(base);
  const ihrF = attach(erStem, "ihr");
  const sieF = refl ? attach(base, "sie") : plain(base);
  let pv = null;
  if (typeof PROD_verbForms === "function") { try { pv = PROD_verbForms(inf); } catch (e) { pv = null; } }
  if (pv) {
    let p2 = pv.perf.replace(/^(habe|bin) /, "");
    if (p2.indexOf("mich ") === 0) p2 = p2.slice(5);
    return { ich: pv.ich, du: pv.du, er: pv.er, wir: wirF, ihr: ihrF, sie: sieF, prat: pv.pret, part2: p2, aux: pv.aux };
  }
  if (typeof PROD_isStrong === "function" && (PROD_isStrong(work) || PROD_isStrong(base))) return null;
  return {
    ich: attach(ichStem, "ich"),
    du: attach(duStem, "du"),
    er: attach(erStem, "er"),
    wir: wirF,
    ihr: ihrF,
    sie: sieF,
    prat: attach(pretStem, "pret"),
    part2: part2,
    aux: aux
  };
}
function inflectVerbRows(entry, w) {
  const fa = inflectFa();
  const g = (a, b) => fa ? a : b;
  if (entry.forms) {
    const f = entry.forms;
    const refl = (w.d || "").indexOf("sich ") === 0;
    let prat = f.prat || "";
    if (refl && prat.indexOf(" sich") !== -1) prat = prat.replace(" sich", " mich");
    let part2 = f.part2 || "";
    if (refl && part2.indexOf("sich ") === 0) part2 = part2.slice(5);
    return [["ich", f.ich, g("من", "I")], ["du", f.du, g("تو", "you")], ["er / sie / es", f.er, g("او", "he / she / it")], ["wir", f.wir, g("ما", "we")], ["ihr", f.ihr, g("شما", "you")], ["sie / Sie", f.sie, g("آن‌ها / شما", "they / you")], ["Präteritum", prat, g("گذشته", "past")], ["Partizip II", part2, g("اسم مفعول", "past participle")], ["Hilfsverb", f.aux, g("فعل کمکی", "auxiliary")]];
  }
  const gen = inflectGenForms(w.d, entry);
  if (!gen) return [];
  return [["ich", gen.ich, g("من", "I")], ["du", gen.du, g("تو", "you")], ["er / sie / es", gen.er, g("او", "he / she / it")], ["wir", gen.wir, g("ما", "we")], ["ihr", gen.ihr, g("شما", "you")], ["sie / Sie", gen.sie, g("آن‌ها / شما", "they / you")], ["Präteritum", gen.prat, g("گذشته", "past")], ["Partizip II", gen.part2, g("اسم مفعول", "past participle")], ["Hilfsverb", gen.aux, g("فعل کمکی", "auxiliary")]];
}
function inflectAdjFixed(base) {
  return base === "rosa" || base === "lila" || base === "orange";
}
function inflectAdjStem(base, entry) {
  if (!base) return null;
  if (base === "hoch") return "hoh";
  if (base === "nah") return "näh";
  if (inflectAdjFixed(base)) return base;
  if (base.charAt(base.length - 1) === "e") return base.slice(0, -1);
  if (base.length > 3 && (base.slice(-2) === "el" || base.slice(-2) === "er")) {
    const sync = base.slice(0, -2) + base.charAt(base.length - 1);
    if (entry && entry.comparative === sync + "er") return sync;
    if (base.slice(-2) === "el" && !(entry && entry.comparative)) return sync;
    return base;
  }
  return base;
}
function inflectTableRows(entry, w) {
  if (!entry) return [];
  if (entry.kind === "verb" || entry.regular) return inflectVerbRows(entry, w);
  let rows = (entry.rows || []).slice();
  let adjFa = "";
  if (entry.kind === "adjective") {
    const base = w && w.d ? String(w.d) : "";
    const stem = inflectAdjStem(base, entry);
    adjFa = w && w.f ? String(w.f).split(" / ")[0].trim() : "";
    if (stem) {
      const fixed = inflectAdjFixed(base);
      rows = rows.map(function (r) {
        if (!r || r.length < 2) return r;
        const de = String(r[1]);
        const m = de.match(/\bgut(\w*)\b/);
        if (!m) return r;
        const form = fixed ? base : stem + m[1];
        return [r[0], de.slice(0, m.index) + form + de.slice(m.index + m[0].length), r[2]];
      });
    }
    if (adjFa) {
      rows = rows.map(function (r) {
        if (!r || r.length < 3 || typeof r[2] !== "string") return r;
        const idx = r[2].indexOf("خوب");
        if (idx < 0) return r;
        return [r[0], r[1], r[2].slice(0, idx) + adjFa + r[2].slice(idx + 3)];
      });
    }
  }
  if (entry.kind === "adjective" && (entry.comparative || entry.superlative)) {
    const fa = inflectFa();
    const comp = [];
    const faDegree = function (suffix, bare) {
      if (!fa || !adjFa) return bare;
      if (/[\s\u060C\u061B()]/.test(adjFa)) return bare + " " + adjFa;
      return adjFa + "\u200C" + suffix;
    };
    if (entry.comparative) comp.push([fa ? "تفضیلی" : "comparative", entry.comparative, faDegree("تر", fa ? "بیشتر" : "more")]);
    if (entry.superlative) comp.push([fa ? "عالی" : "superlative", entry.superlative, faDegree("ترین", fa ? "بیشترین" : "most")]);
    rows = comp.concat(rows);
  }
  return rows;
}
function highlightExample(ex, w) {
  const raw = ex.d || "";
  const form = (ex.w && String(ex.w).trim()) ? String(ex.w) : (w && w.d ? w.d : "");
  if (!form) return escapeHtml(raw);
  const isLetter = (c) => (c >= "a" && c <= "z") || (c >= "A" && c <= "Z") || "äöüÄÖÜßéèêàáâçëïîôûùú".indexOf(c) >= 0;
  const norm = (x) => x.toLowerCase().split("ä").join("a").split("ö").join("o").split("ü").join("u").split("ß").join("ss");
  const tokenEnd = (i) => {
    let j = i;
    while (j < raw.length && isLetter(raw[j])) j++;
    return j;
  };
  const wrap = (a, b) => escapeHtml(raw.slice(0, a)) + '<span class="example-hl">' + escapeHtml(raw.slice(a, b)) + '</span>' + escapeHtml(raw.slice(b));
  const tryForm = (f, ci, wholeOnly) => {
    const hay = ci ? raw.toLowerCase() : raw;
    const needle = ci ? f.toLowerCase() : f;
    let from = 0;
    while (true) {
      const idx = hay.indexOf(needle, from);
      if (idx < 0) return null;
      if (idx === 0 || !isLetter(raw[idx - 1])) {
        const end = tokenEnd(idx + f.length);
        if (!wholeOnly || end === idx + f.length) return { a: idx, b: end };
      }
      from = idx + 1;
    }
  };
  const m = tryForm(form, false, true) || tryForm(form, true, true) || tryForm(form, false, false) || tryForm(form, true, false);
  if (m) return wrap(m.a, m.b);
  let base = form;
  if (base.toLowerCase().indexOf("sich ") === 0) base = base.slice(5);
  if (base.indexOf(" ") >= 0 || base.length < 3) return escapeHtml(raw);
  const pfx = ["auseinander", "zurück", "zusammen", "entgegen", "gegenüber", "heraus", "herein", "hinauf", "hinunter", "hinaus", "hinein", "vorüber", "hervor", "bevor", "bereit", "sicher", "weiter", "durch", "über", "unter", "wieder", "fest", "fern", "her", "hin", "los", "teil", "heim", "hoch", "fort", "auf", "aus", "ein", "ab", "an", "zu", "mit", "vor", "nach", "um", "weg", "bei", "da", "ent", "ver", "be", "emp", "zer", "miss"];
  const stripPfx = (s) => {
    let out = s;
    let changed = true;
    while (changed) {
      changed = false;
      for (let p = 0; p < pfx.length; p++) {
        const pre = pfx[p];
        if (out.length > pre.length + 2 && out.toLowerCase().indexOf(pre) === 0) { out = out.slice(pre.length); changed = true; break; }
      }
    }
    return out;
  };
  const cands = [];
  const pushStem = (x) => { if (x && x.length >= 2 && cands.indexOf(x) < 0) cands.push(x); };
  const pushInfStem = (inf) => {
    pushStem(inf);
    const low = inf.toLowerCase();
    if (low.slice(-3) === "eln" || low.slice(-3) === "ern") {
      const st = inf.slice(0, -1);
      pushStem(st);
      pushStem(st.slice(0, -2) + st.slice(-1));
    } else if (low.slice(-2) === "en") pushStem(inf.slice(0, -2));
    else if (low.slice(-1) === "n") pushStem(inf.slice(0, -1));
    if (low.slice(-1) === "e") pushStem(inf.slice(0, -1));
  };
  pushInfStem(base);
  const core = stripPfx(base);
  if (core !== base) pushInfStem(core);
  const skel = (s) => norm(s).replace(/[aeiou]/g, "").replace(/(.)\1/g, "$1");
  const skelH = (s) => skel(s).split("h").join("");
  const endStrip = (t) => {
    let x = t;
    if (x.length >= 5 && x.slice(-3) === "est") x = x.slice(0, -3);
    else if (x.length >= 4 && x.slice(-2) === "st") x = x.slice(0, -2);
    else if (x.length >= 3 && x.slice(-1) === "t") x = x.slice(0, -1);
    else if (x.length >= 4 && x.slice(-2) === "en") x = x.slice(0, -2);
    else if (x.length >= 3 && x.slice(-1) === "e") x = x.slice(0, -1);
    return x;
  };
  const past = { zieh: ["zog"], geh: ["ging"], steh: ["stand"], geb: ["gab"], seh: ["sah"], nehm: ["nahm"], fahr: ["fuhr"], lauf: ["lief"], find: ["fand"], helf: ["half"], treff: ["traf"], lieg: ["lag"], sitz: ["saß"], sprech: ["sprach"], les: ["las"], schreib: ["schrieb"], komm: ["kam"], trag: ["trug"], fang: ["fing"], fall: ["fiel"], lass: ["ließ"], schlaf: ["schlief"], ess: ["aß"], trink: ["trank"], biet: ["bot"], tret: ["trat"], ruf: ["rief"], schein: ["schien"], schließ: ["schloss"], weich: ["wich"], weis: ["wies"], sing: ["sang"], sink: ["sank"], spring: ["sprang"], schwimm: ["schwamm"], beginn: ["begann"], gewinn: ["gewann"], brech: ["brach"], stech: ["stach"], stehl: ["stahl"], steig: ["stieg"], schneid: ["schnitt"], reit: ["ritt"], leid: ["litt"], beiß: ["biss"], reiß: ["riss"], schrei: ["schrie"], schweig: ["schwieg"], flieg: ["flog"], fließ: ["floss"], frier: ["fror"], gieß: ["goss"], schieß: ["schoss"], genieß: ["genoss"], vergess: ["vergaß"], mess: ["maß"], fress: ["fraß"], treib: ["trieb"], bleib: ["blieb"], leih: ["lieh"], verzeih: ["verzieh"], empfehl: ["empfahl"], befehl: ["befahl"], tu: ["tat"], wiss: ["wusste"], werd: ["wurde"] };
  const formWords = [];
  const addForms = (obj) => {
    if (!obj || !obj.forms) return;
    const f = obj.forms;
    ["ich", "du", "er", "wir", "ihr", "sie", "prat", "part2"].forEach((k) => {
      const v = f[k];
      if (typeof v === "string") v.split(" ").forEach((t) => { if (t && t.length >= 4 && formWords.indexOf(t) < 0) formWords.push(t); });
    });
  };
  if (typeof window !== "undefined" && window.INFLECT_VERBS) {
    addForms(window.INFLECT_VERBS[form]);
    addForms(window.INFLECT_VERBS[base]);
    addForms(window.INFLECT_VERBS[core]);
  }
  if (typeof window !== "undefined" && typeof window.PROD_verbForms === "function") {
    try {
      const pv = window.PROD_verbForms(form) || window.PROD_verbForms(base) || window.PROD_verbForms(core);
      if (pv) ["ich", "du", "er", "pret", "perf"].forEach((k) => {
        const v = pv[k];
        if (typeof v === "string") v.split(" ").forEach((t) => { if (t && t.length >= 4 && formWords.indexOf(t) < 0) formWords.push(t); });
      });
    } catch (e) { void e; }
  }
  const tokens = [];
  let i = 0;
  while (i < raw.length) {
    if (isLetter(raw[i])) {
      const st = i;
      while (i < raw.length && isLetter(raw[i])) i++;
      tokens.push({ text: raw.slice(st, i), idx: st, len: i - st });
    } else i++;
  }
  const skelHit = (tc, st) => {
    const ntc = norm(tc);
    const nst = norm(st);
    if (!ntc || !nst || ntc.charAt(0) !== nst.charAt(0)) return false;
    const skT = skel(tc);
    const skS = skel(st);
    if (skS.length >= 2 && (skT === skS || skT.slice(0, -1) === skS || skT.slice(0, -2) === skS)) return true;
    const skHT = skelH(tc);
    const skHS = skelH(st);
    if (skHS.length >= 2 && (skHT === skHS || skHT.slice(0, -1) === skHS || skHT.slice(0, -2) === skHS)) return true;
    return false;
  };
  for (let k = 0; k < tokens.length; k++) {
    const tk = tokens[k];
    const cores = [];
    const addCore = (x) => { if (x && cores.indexOf(x) < 0) cores.push(x); };
    addCore(tk.text);
    const sc = stripPfx(tk.text);
    if (sc !== tk.text) addCore(sc);
    addCore(endStrip(tk.text));
    if (sc !== tk.text) addCore(endStrip(sc));
    let hit = false;
    for (let ci = 0; ci < cores.length && !hit; ci++) {
      const tc = cores[ci];
      const ntc = norm(tc);
      for (let f = 0; f < formWords.length; f++) {
        if (ntc === norm(formWords[f])) { hit = true; break; }
      }
      if (hit) break;
      for (let c = 0; c < cands.length; c++) {
        const st = cands[c];
        const nst = norm(st);
        if (ntc === nst) { hit = true; break; }
        if (st.length >= 3 && ntc.indexOf(nst) === 0 && tk.len - st.length <= 3) { hit = true; break; }
        if (st.length >= 4 && ntc.length >= 4 && ntc.slice(-nst.length) === nst && tk.len - st.length <= 3) { hit = true; break; }
        if (skelHit(tc, st)) { hit = true; break; }
        const pf = past[nst];
        if (pf) for (let pi = 0; pi < pf.length; pi++) { if (norm(pf[pi]) === ntc) { hit = true; break; } }
      }
    }
    if (hit) return wrap(tk.idx, tk.idx + tk.len);
  }
  return escapeHtml(raw);
}
function renderCard(w) {
  const articleClass = (w.a === "der" || w.a === "die" || w.a === "das") ? w.a : (w.a === "der/die" ? "der die" : "");
  const badge = w.a ? `<span class="badge">${escapeHtml(w.a)}</span>` : "";
  const typeBadge = w.t ? `<span class="type-badge">${escapeHtml(typeLabel(w.t))}</span>` : "";
  const caseEntry = (typeof nounCaseEntryFor === "function") ? nounCaseEntryFor(w) : null;
  const pluralText = caseEntry ? (caseEntry.plural ? "die " + caseEntry.plural : "") : (w.p || "");
  const plural = pluralText ? `<span class="plural" dir="ltr">${t("plural")}: ${escapeHtml(pluralText)}</span>` : "";
  const ipa = w.i ? `<span class="ipa" dir="ltr">${escapeHtml(w.i)}</span>` : "";
  const fp = (w.fp && settings.lang !== "en") ? `<span class="fp" dir="rtl">${t("fpLabel")}: ${escapeHtml(w.fp)}</span>` : "";
  const isLearned = learned.has(w.d);
  const isFlagged = flagged.has(w.d);
  const examples = exampleFor(w);
  const inflect = inflectFor(w);
  const note = wordNoteFor(w);
  const fam = wordFamilyFor(w);
  const inflectRows = inflect ? inflectTableRows(inflect, w) : [];
  const card = document.createElement("article");
  card.className = `card ${articleClass}${isLearned ? " learned" : ""}`;
  card.dataset.word = w.d;
  const levelBadge = w._level ? `<span class="level-badge">${t("levelWord")} ${num(w._level)}</span>` : "";
  card.innerHTML = `
    ${isLearned ? `<span class="learned-corner" aria-hidden="true">${svgIcon("check")}</span>` : ""}
    <div class="card-head">
      <span class="word-icon" aria-hidden="true">${svgIcon(categoryIcon(w.c || ""))}</span>
      ${isDifficultWord(w.d) ? `<span class="diff-icon" aria-hidden="true">${svgIcon("zap")}</span>` : ""}
      <span class="word" dir="ltr">${w.a ? `<span class="word-art" style="color: var(--${w.a === "der/die" ? "die" : w.a})">${escapeHtml(capFirst(w.a))}</span> ` : ""}${escapeHtml(w.d)}</span>
      ${badge}
      ${typeBadge}
      ${levelBadge}
    </div>
    <div class="card-actions">
      ${audioButton(w.d, undefined, w.a)}
      ${(sentenceMode || w._isSentence) ? "" : `<button class="learn-btn flag-btn${isFlagged ? " active" : ""}" type="button" data-flag="${escapeHtml(w.d)}" aria-pressed="${isFlagged ? "true" : "false"}" aria-label="${escapeHtml(t("markForReview", { w: w.d }))}"><span class="btn-glyph" aria-hidden="true">!</span>${t("markReview")}</button><button class="learn-btn known-btn${isLearned ? " active" : ""}" type="button" data-known="${escapeHtml(w.d)}" aria-pressed="${isLearned ? "true" : "false"}" aria-label="${escapeHtml(t("markForKnown", { w: w.d }))}"><span class="btn-glyph" aria-hidden="true">✓</span>${t("markKnown")}</button>`}
    </div>
    <div class="meta">
      ${ipa}
      ${plural}
    </div>
    <div class="pron-row">
      ${fp}
    </div>
    <div class="divider"></div>
    ${settings.lang === "en" ? `<div class="en" dir="ltr">${escapeHtml(w.e)}</div>` : `<div class="fa">${escapeHtml(w.f)}</div><div class="en" dir="ltr">${escapeHtml(w.e)}</div>`}
    ${w.senses && w.senses.length ? `<div class="divider"></div>
    <div class="senses">
      <div class="examples-title">${t("sensesTitle")}</div>
      ${w.senses.map(s => `
      <div class="sense">
        ${settings.lang === "en" ? `<div class="sense-en" dir="ltr">${escapeHtml(s.g)}</div>` : `<div class="sense-fa">${escapeHtml(s.f)}</div><div class="sense-en" dir="ltr">${escapeHtml(s.g)}</div>`}
        <div class="example">
          <div class="example-de" dir="ltr" lang="de">${highlightExample({ d: s.e, w: s.w }, w)}</div>
          ${settings.lang === "en" ? `<div class="example-en" dir="ltr">${escapeHtml(s.en)}</div>` : `<div class="example-fa">${escapeHtml(s.fa)}</div>`}
          ${audioFileFor(s.e, 1) ? `<div class="example-audio">${audioButton(s.e)}</div>` : ""}
        </div>
      </div>`).join("")}
    </div>` : ""}
    ${examples.length ? `<div class="divider"></div>
    <div class="examples">
      <div class="examples-title">${t("inSentence")}</div>
      ${examples.slice(0, 2).map(ex => `
      <div class="example">
        <div class="example-de" dir="ltr" lang="de">${highlightExample(ex, w)}</div>
        ${settings.lang === "en" ? `<div class="example-en" dir="ltr">${escapeHtml(ex.e)}</div>` : `<div class="example-fa">${escapeHtml(ex.f)}</div>`}
        ${audioFileFor(ex.d, 1) ? `<div class="example-audio">${audioButton(ex.d)}</div>` : ""}
      </div>`).join("")}
    </div>` : ""}
    ${inflect ? `<div class="divider"></div>
    <div class="inflect">
      <button class="inflect-toggle" type="button" aria-expanded="false">\u25b8 ${escapeHtml(t("inflectToggle"))} \u2014 ${escapeHtml(inflectTitle(inflect))}</button>
      <div class="inflect-body" hidden>
        ${inflectNote(inflect) ? `<div class="inflect-note grammar-explain" dir="${isFaText(inflectNote(inflect)) ? "rtl" : "ltr"}">${grammarInlineHtml(inflectNote(inflect))}</div>` : ""}
        ${inflectRows.length ? `<div class="grammar-forms grammar-table-wrap" dir="ltr"><table class="inflect-table grammar-table"><tbody>${inflectRows.map(r => `<tr><td dir="ltr">${escapeHtml(r[0])}</td><td dir="ltr">${escapeHtml(r[1])}</td><td dir="${isFaText(r[2]) ? "rtl" : "ltr"}">${escapeHtml(r[2])}</td></tr>`).join("")}</tbody></table></div>` : ""}
        ${(inflect.examples || []).slice(0, 2).map(ex2 => `<div class="example grammar-example"><div class="example-de grammar-forms" dir="ltr">${escapeHtml(ex2.d)}</div>${settings.lang === "en" ? `<div class="example-en grammar-explain" dir="ltr">${escapeHtml(ex2.e)}</div>` : `<div class="example-fa grammar-explain" dir="rtl">${grammarInlineHtml(ex2.f)}</div>`}${audioFileFor(ex2.d) ? `<div class="example-audio">${audioButton(ex2.d)}</div>` : ""}</div>`).join("")}
    </div>` : ""}
    ${typeof nounCaseBlockHtml === "function" ? nounCaseBlockHtml(w) : ""}
    ${(note || fam.length) ? `<div class="divider"></div>
    <div class="wordnote">
      <button class="wordnote-toggle" type="button" aria-expanded="false">\u25b8 ${note ? escapeHtml(t("wordNoteTitle")) + " \u2014 " + escapeHtml(wordNoteKindLabel(note.k)) : escapeHtml(t("wordFamilyTitle"))}</button>
      <div class="wordnote-body" hidden>
        ${note ? (settings.lang === "en" ? `<p class="wordnote-en grammar-explain" dir="ltr">${escapeHtml(note.en)}</p>` : `<p class="wordnote-fa grammar-explain" dir="rtl">${grammarInlineHtml(note.fa)}</p>`) : ""}
        ${wordFamilyHtml(w)}
      </div>
    </div>` : ""}
  `;
  const infToggle = card.querySelector(".inflect-toggle");
  if (infToggle) {
    infToggle.addEventListener("click", () => {
      const body = card.querySelector(".inflect-body");
      const open = body.hidden;
      body.hidden = !open;
      infToggle.setAttribute("aria-expanded", String(open));
      infToggle.textContent = (open ? "\u25be " : "\u25b8 ") + (open ? t("inflectHide") : t("inflectToggle")) + " \u2014 " + inflectTitle(inflect);
    });
  }
  if (typeof bindNounCaseToggles === "function") bindNounCaseToggles(card);
  const noteToggle = card.querySelector(".wordnote-toggle");
  if (noteToggle) {
    noteToggle.addEventListener("click", () => {
      const body = card.querySelector(".wordnote-body");
      const open = body.hidden;
      body.hidden = !open;
      noteToggle.setAttribute("aria-expanded", String(open));
      if (note) {
        noteToggle.textContent = (open ? "\u25be " : "\u25b8 ") + (open ? t("wordNoteHide") : t("wordNoteTitle")) + " \u2014 " + wordNoteKindLabel(note.k);
      } else {
        noteToggle.textContent = (open ? "\u25be " : "\u25b8 ") + t("wordFamilyTitle");
      }
    });
  }
  return card;
}

const PAGE_SIZE = 40;
let pageList = [];
let pageShown = 0;
let pageObserver = null;
function initPageObserver() {
  if (pageObserver || !("IntersectionObserver" in window)) return;
  pageObserver = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) renderMore(); });
  }, { rootMargin: "600px" });
}
function renderMore() {
  const grid = $("grid");
  if (!grid || pageShown >= pageList.length) return false;
  const next = pageList.slice(pageShown, pageShown + PAGE_SIZE);
  const frag = document.createDocumentFragment();
  next.forEach(w => frag.appendChild(renderCard(w)));
  const sentinel = $("gridSentinel");
  if (sentinel) grid.insertBefore(frag, sentinel);
  else grid.appendChild(frag);
  pageShown += next.length;
  const countEl = $("count");
  if (countEl) countEl.textContent = t("wordsShownOf", { a: num(pageShown), b: num(pageList.length) });
  if (pageShown >= pageList.length && pageObserver && sentinel) pageObserver.unobserve(sentinel);
  return pageShown < pageList.length;
}
function applyFilters() {
  if (homeMode || reviewCenterMode || grammarMode || storyMode || todayMode || levelCatsMode || (typeof casesMode !== "undefined" && casesMode)) return;
  query = ($("searchInput").value || "").trim();
  pageList = filterWords();
  pageShown = 0;
  const grid = $("grid");
  const empty = $("empty");
  const countEl = $("count");
  grid.innerHTML = "";
  if (pageObserver) pageObserver.disconnect();
  if (!activeLevel || activeLevel.words.length === 0) {
    empty.hidden = false;
    empty.style.display = "block";
    if (reviewMode) {
      empty.querySelector(".empty-title").textContent = t("reviewEmptyTitle");
      empty.querySelector(".empty-sub").textContent = t("reviewEmptySub");
    } else if (sentenceMode) {
      empty.querySelector(".empty-title").textContent = t("noSentences");
      empty.querySelector(".empty-sub").textContent = t("checkSentences");
    } else {
      empty.querySelector(".empty-title").textContent = t("levelNotReady");
      empty.querySelector(".empty-sub").textContent = t("levelNotReadySub", { n: activeLevel ? activeLevel.number : "" });
    }
    countEl.textContent = t("wordsCount", { n: num(0) });
    return;
  }
  if (pageList.length === 0) {
    empty.hidden = false;
    empty.style.display = "block";
    empty.querySelector(".empty-title").textContent = t("emptyTitle");
    empty.querySelector(".empty-sub").textContent = t("emptySub");
    countEl.textContent = t("wordsShown", { n: num(0) });
    return;
  }
  empty.style.display = "none";
  const heading = document.createElement("div");
  heading.className = "level-heading";
  const headTitle = activeLevel.number > 0 ? levelTitle(activeLevel) : (activeLevel.title || "");
  const headSub = activeLevel.number > 0 ? levelSubtitle(activeLevel) : (activeLevel.subtitle || "");
  heading.innerHTML = "<h2 class=\"level-heading-title\">" + escapeHtml(headTitle) + "</h2>" + (headSub ? " <div class=\"level-heading-sub\">" + escapeHtml(headSub) + "</div>" : "");
  grid.appendChild(heading);
  const sentinel = document.createElement("div");
  sentinel.id = "gridSentinel";
  sentinel.className = "grid-sentinel";
  grid.appendChild(sentinel);
  initPageObserver();
  renderMore();
  if (pageObserver) pageObserver.observe(sentinel);
  if (!pageObserver) {
    const moreBtn = document.createElement("button");
    moreBtn.type = "button";
    moreBtn.className = "quiz-btn grid-more-btn";
    moreBtn.textContent = t("showMore");
    moreBtn.addEventListener("click", () => {
      const hasMore = renderMore();
      if (!hasMore) moreBtn.remove();
    });
    grid.appendChild(moreBtn);
  }
}

function quizPool(id) {
  if (id === "all") {
    const words = [];
    LEVELS.forEach(l => l.words.forEach(w => words.push(w)));
    return { id: "all", title: t("quizCumulative"), words };
  }
  if (id === "review") {
    const words = learnedWords();
    const due = new Set(srsDueWords().map(w => w.d));
    const wrong = new Set(getReviewWrong());
    const first = shuffle(words.filter(w => due.has(w.d)));
    const second = shuffle(words.filter(w => !due.has(w.d) && wrong.has(w.d)));
    const rest = shuffle(words.filter(w => !due.has(w.d) && !wrong.has(w.d)));
    return { id: "review", title: t("quizReview"), words: first.concat(second).concat(rest) };
  }
  const level = LEVELS.find(l => l.number === id);
  if (!level) return null;
  return { id: "level-" + id, title: t("quizLevel", { n: num(id) }), words: level.words.slice() };
}

function startReviewQuiz() {
  const words = learnedWords();
  if (words.length < 4) {
    showReview();
    const empty = $("empty");
    if (empty) {
      empty.hidden = false;
      empty.style.display = "block";
      empty.querySelector(".empty-title").textContent = t("need4Title");
      empty.querySelector(".empty-sub").textContent = t("need4Sub", { n: num(words.length) });
    }
    return;
  }
  startQuiz("review");
}

function startDueQuiz() {
  const words = srsDueWords();
  if (words.length === 0) {
    showReview();
    return;
  }
  startQuiz({ id: "review-due", title: t("quizReviewDue"), words: words, count: words.length }, quizKinds(true));
}

function bestScoreKey(id) {
  return "de-quiz-best-" + id;
}

function getBestScore(id) {
  try {
    const stats = loadQuizStats();
    const cur = stats[id];
    return cur && cur.best ? parseInt(cur.best, 10) || 0 : 0;
  } catch (e) {
    return 0;
  }
}

function saveBestScore(id, score, total) {
  try {
    const prev = getBestScore(id);
    if (score > prev) localStorage.setItem(bestScoreKey(id), String(score));
    const stats = loadQuizStats();
    const cur = stats[id] || { best: 0, attempts: 0, last: 0 };
    cur.best = Math.max(cur.best, score);
    cur.attempts = cur.attempts + 1;
    cur.last = score;
    cur.total = total;
    stats[id] = cur;
    saveQuizStats(stats);
  } catch (e) {}
}

function senseQuestionsFor(w, poolWords) {
  if (!w || !Array.isArray(w.senses) || !w.senses.length) return [];
  const en = settings.lang === "en";
  const pool = poolWords || [];
  const out = [];
  w.senses.forEach(s => {
    const correct = en ? s.g : s.f;
    if (!correct) return;
    const others = [];
    pool.forEach(pw => {
      if (!pw || pw.d === w.d) return;
      if (Array.isArray(pw.senses)) pw.senses.forEach(ps => { const v = en ? ps.g : ps.f; if (v) others.push(v); });
      const v = en ? pw.e : pw.f;
      if (v) others.push(v);
    });
    const ds = shuffle(others.filter(x => x && x !== correct)).filter((x, i, a) => a.indexOf(x) === i).slice(0, 3);
    if (ds.length < 3) return;
    const options = shuffle([correct].concat(ds));
    out.push({ word: w, sense: s, kind: "sense", prompt: s.e, options: options, correctIndex: options.indexOf(correct), chosen: null });
  });
  return out;
}
function buildQuestions(pool, kinds) {
  const kindsList = kinds || QUIZ_KINDS;
  const out = [];
  if (pool.questions && pool.questions.length > 0) {
    pool.questions.forEach(q => out.push(Object.assign({}, q, { chosen: null })));
  }
  const words = shuffle(pool.words || []).slice(0, Math.min(pool.count || settings.quizCount || 20, (pool.words || []).length));
  const typesInPool = WORD_TYPE_ORDER.filter(t => (pool.words || []).some(w => w.t === t));
  const questions = [];
  words.forEach((w, idx) => {
    const kinds = kindsList.filter(k => k !== "type" || typesInPool.length >= 4);
    const kind = kinds[idx % kinds.length];
    let prompt = "";
    let options = [];
    let correctIndex = 0;
    if (kind === "de2fa") {
      prompt = wordDisplay(w);
      const ds = pickDistractors(pool.words, w, x => x.f, 3, true);
      options = shuffle([w].concat(ds)).map(x => x.f);
      correctIndex = options.indexOf(w.f);
    } else if (kind === "fa2de") {
      prompt = w.f;
      const ds = pickDistractors(pool.words, w, x => x.d, 3, true);
      options = shuffle([w].concat(ds)).map(x => wordDisplay(x));
      correctIndex = options.indexOf(wordDisplay(w));
    } else if (kind === "de2en") {
      prompt = wordDisplay(w);
      const ds = pickDistractors(pool.words, w, x => x.e, 3, true);
      options = shuffle([w].concat(ds)).map(x => x.e);
      correctIndex = options.indexOf(w.e);
    } else if (kind === "en2de") {
      prompt = w.e;
      const ds = pickDistractors(pool.words, w, x => x.d, 3, true);
      options = shuffle([w].concat(ds)).map(x => wordDisplay(x));
      correctIndex = options.indexOf(wordDisplay(w));
    } else if (kind === "listen") {
      prompt = wordDisplay(w);
      const ds = pickDistractors(pool.words, w, x => x.d, 3, true);
      options = shuffle([w].concat(ds)).map(x => wordDisplay(x));
      correctIndex = options.indexOf(wordDisplay(w));
    } else {
      prompt = wordDisplay(w);
      const others = shuffle(typesInPool.filter(t => t !== w.t)).slice(0, 3);
      options = shuffle([typeLabel(w.t)].concat(others.map(x => typeLabel(x))));
      correctIndex = options.indexOf(typeLabel(w.t));
    }
    out.push({ word: w, kind, prompt, options, correctIndex, chosen: null });
  });
  words.forEach(w => { senseQuestionsFor(w, pool.words || []).forEach(sq => out.push(sq)); });
  if (out.length === 0) return out;
  return shuffle(out).slice(0, Math.min(pool.count || settings.quizCount || 20, out.length));
}

function quizKindTitle(kind) {
  const map = { de2fa: "qDe2fa", fa2de: "qFa2de", de2en: "qDe2en", en2de: "qEn2de", listen: "qListen", type: "qType", grammar: "quizGrammar", daily: "quizDaily", story: "quizStory", sense: "qSense" };
  return t(map[kind] || "qDe2en");
}
function explanationFor(q) {
  const en = settings.lang === "en";
  if (en && q.explain_en) return q.explain_en;
  if (!en && q.explain_fa) return q.explain_fa;
  if (q.explain_en || q.explain_fa) return en ? (q.explain_en || q.explain_fa) : (q.explain_fa || q.explain_en);
  if (q.explain) return q.explain;
  const w = q.word;
  if (q.kind === "sense" && q.sense) {
    if (settings.lang === "en") return "In this sentence «" + wordDisplay(w) + "» means «" + q.sense.g + "» \u2014 «" + q.sense.e + "» (" + q.sense.en + ").";
    return "«" + wordDisplay(w) + "» در این جمله به معنای «" + q.sense.f + "» است؛ «" + q.sense.e + "» (" + q.sense.fa + ").";
  }
  if (settings.lang === "en") {
    const parts = [];
    parts.push("Correct answer: «" + wordDisplay(w) + "»");
    parts.push("It means «" + w.e + "»" + (w.f ? " (Persian: «" + w.f + "»)" : "") + ".");
    if (w.t) parts.push("Word type: «" + typeLabel(w.t) + "».");
    if (w.fp) parts.push("Its Persian pronunciation is «" + w.fp + "» and its exact pronunciation (IPA) is " + w.i + ".");
    const caseEntryEn = (typeof nounCaseEntryFor === "function") ? nounCaseEntryFor(w) : null;
    const pluralEn = caseEntryEn ? (caseEntryEn.plural ? "die " + caseEntryEn.plural : "") : (w.p || "");
    if (w.a) parts.push("Its article is «" + w.a + "»" + (pluralEn ? " and its plural is «" + pluralEn + "»." : "."));
    if (q.kind === "type") {
      parts.push("So the correct option is «" + typeLabel(w.t) + "», because «" + wordDisplay(w) + "» acts as a " + typeLabel(w.t) + " in a sentence.");
    }
    if (q.kind === "listen") {
      parts.push("The word you heard was «" + wordDisplay(w) + "».");
    }
    return parts.join(" ");
  }
  const parts = [];
  parts.push("پاسخ صحیح: «" + wordDisplay(w) + "»");
  parts.push("به معنای «" + w.f + "» است (" + w.e + ").");
  if (w.t) parts.push("نوع کلمه: «" + w.t + "».");
  if (w.fp) parts.push("تلفظ فارسی آن «" + w.fp + "» و تلفظ دقیق (IPA) آن " + w.i + " است.");
  const caseEntryFa = (typeof nounCaseEntryFor === "function") ? nounCaseEntryFor(w) : null;
  const pluralFa = caseEntryFa ? (caseEntryFa.plural ? "die " + caseEntryFa.plural : "") : (w.p || "");
  if (w.a) parts.push("حرف تعریف آن «" + w.a + "» است" + (pluralFa ? " و جمع آن «" + pluralFa + "» است." : "."));
  if (q.kind === "type") {
    parts.push("پس گزینه صحیح، «" + w.t + "» است؛ چون «" + wordDisplay(w) + "» در جمله نقش " + w.t + " را دارد.");
  }
  if (q.kind === "listen") {
    parts.push("کلمه‌ای که شنیدی «" + wordDisplay(w) + "» بود؛ تلفظ فارسی آن «" + (w.fp || "") + "» است.");
  }
  return parts.join(" ");
}

function startQuiz(idOrPool, kindsOverride, fromTodayOpt) {
  navPush("quiz", closeQuiz);
  const pool = (idOrPool && typeof idOrPool === "object") ? idOrPool : quizPool(idOrPool);
  if (!pool || (((pool.words || []).length === 0) && !(pool.questions && pool.questions.length))) return;
  stopSpeaking();
  const kindsUsed = kindsOverride || quizKinds(pool.id === "review");
  quiz = {
    id: pool.id,
    fromToday: todayMode || !!fromTodayOpt,
    title: pool.title,
    poolWords: pool.words || [],
    pool: pool,
    kindsUsed: kindsUsed,
    questions: buildQuestions(pool, kindsUsed),
    index: 0,
    score: 0,
    answered: 0
  };
  closeSidebar();
  renderQuiz();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeQuiz() {
  navDrop("quiz");
  const hadQuiz = !!quiz;
  const quizFromToday = !!(quiz && quiz.fromToday);
  if (hadQuiz) {
    stopSpeaking();
    quiz = null;
    const section = $("quizSection");
    if (section) {
      section.hidden = true;
      section.innerHTML = "";
    }
  }
  const grid = $("grid");
  const toolbar = document.querySelector(".toolbar");
  const content = document.querySelector(".content");
  const lt = $("levelTools");
  if (lt && !grammarMode && !storyMode && !todayMode && !convMode && !reviewMode && !levelCatsMode && !EXAM_run) lt.style.display = "";
  if (grid) grid.style.display = "";
  if (toolbar) toolbar.style.display = "";
  if (content) content.classList.remove("quiz-open");
  if (hadQuiz) {
    if (homeMode) renderHome();
    else if (reviewCenterMode) renderReviewCenter();
    else if (todayMode || quizFromToday) renderToday();
    else applyFilters();
  }
}

function renderQuiz() {
  const section = $("quizSection");
  const grid = $("grid");
  const empty = $("empty");
  const toolbar = document.querySelector(".toolbar");
  if (!section || !quiz) return;
  const lt = $("levelTools");
  if (lt) lt.style.display = "none";
  if (grid) grid.style.display = "none";
  if (empty) empty.style.display = "none";
  if (toolbar) toolbar.style.display = "none";
  section.hidden = false;
  const q = quiz.questions[quiz.index];
  const total = quiz.questions.length;
  const best = getBestScore(quiz.id);
  const progress = Math.round((quiz.index / total) * 100);
  let promptHtml = "";
  if (q.kind === "listen") {
    promptHtml = `
      <div class="quiz-listen">
        ${audioButton(q.word.d, t("replayAudio"), q.word.a)}
        <div class="quiz-listen-hint">${t("qListen")}</div>
      </div>`;
  } else if (q.kind === "fa2de") {
    promptHtml = `<div class="quiz-prompt-fa">${escapeHtml(q.prompt)}</div>
      <div class="quiz-prompt-sub">${t("promptEnMean")} <span dir="ltr">${escapeHtml(q.word.e)}</span></div>`;
  } else if (q.kind === "en2de") {
    promptHtml = `<div class="quiz-prompt-fa" dir="ltr">${escapeHtml(q.prompt)}</div>
      <div class="quiz-prompt-sub">${t("qEn2de")}</div>`;
  } else if (q.kind === "grammar" || q.kind === "daily" || q.kind === "story") {
    promptHtml = `<div class="quiz-prompt-word" dir="${q.promptDir || "rtl"}">${escapeHtml(q.prompt)}</div>
      ${q.sub ? `<div class="quiz-prompt-sub">${escapeHtml(q.sub)}</div>` : ""}
      ${q.promptAudio && q.word && q.word.d ? `<div class="quiz-prompt-audio">${audioButton(q.word.d, undefined, "")}</div>` : ""}`;
  } else if (q.kind === "sense") {
    promptHtml = `<div class="quiz-prompt-word" dir="ltr">${escapeHtml(q.prompt)}</div>
      <div class="quiz-prompt-sub">${t("qSense")}</div>
      ${q.sense && audioFileFor(q.sense.e, 1) ? `<div class="quiz-prompt-audio">${audioButton(q.sense.e)}</div>` : ""}`;
  } else if (q.kind === "type") {
    promptHtml = `<div class="quiz-prompt-word" dir="ltr">${escapeHtml(q.prompt)}</div>
      <div class="quiz-prompt-sub">${settings.lang === "en" ? "«" + escapeHtml(q.word.e) + "»" : "«" + escapeHtml(q.word.f) + "» — " + t("fpLabel") + ": " + escapeHtml(q.word.fp || "")}</div>`;
  } else {
    promptHtml = `<div class="quiz-prompt-word" dir="ltr">${escapeHtml(q.prompt)}</div>
      <div class="quiz-prompt-sub">${q.word.a ? t("article") + ": " + escapeHtml(q.word.a) + " — " : ""}${t("wordType")}: ${escapeHtml(typeLabel(q.word.t || ""))}</div>
      <div class="quiz-prompt-audio">${audioButton(q.word.d, undefined, q.word.a)}</div>`;
  }
  let quizSub = t("quizSub", { n: num(quiz.index + 1), total: num(total), score: num(quiz.score) });
  if (best > 0) quizSub += " — " + t("quizSubBest", { best: num(best), total: num(total) });
  section.innerHTML = `
    <div class="quiz-panel">
      <div class="quiz-head">
        <div>
          <div class="quiz-title">${escapeHtml(quiz.title)}</div>
          <div class="quiz-sub">${escapeHtml(quizSub)}</div>
        </div>
        <button class="quiz-close" type="button" id="quizCloseBtn">${t("backToWords")}</button>
      </div>
      <div class="quiz-progress"><div class="quiz-progress-fill" style="width: ${progress}%"></div></div>
      <div class="quiz-kind">${escapeHtml(quizKindTitle(q.kind))}</div>
      ${promptHtml}
      <div class="quiz-options" id="quizOptions">
        ${q.options.map((opt, i) => `<button type="button" class="quiz-option" data-idx="${i}"${q.optionsDir ? ` dir="${q.optionsDir}"` : ""}><span class="quiz-option-num">${(i + 1).toLocaleString(LOCALE())}</span><span>${escapeHtml(opt)}</span></button>`).join("")}
      </div>
      <div class="quiz-feedback" id="quizFeedback" tabindex="-1" hidden></div>
      <div class="quiz-actions">
        <button class="quiz-next" type="button" id="quizNextBtn" disabled>${t("nextQuestion")}</button>
      </div>
    </div>
  `;
  $("quizCloseBtn").addEventListener("click", closeQuiz);
  $("quizNextBtn").addEventListener("click", nextQuizQuestion);
  section.querySelectorAll(".quiz-option").forEach(btn => {
    btn.addEventListener("click", () => answerQuiz(parseInt(btn.dataset.idx, 10)));
  });
  if (q.kind === "listen") {
    speakGerman(q.word.d, section.querySelector(".quiz-listen .audio-btn"), undefined, q.word.a);
  }
}

function answerQuiz(chosenIdx) {
  if (!quiz) return;
  const q = quiz.questions[quiz.index];
  if (q.chosen !== null) return;
  stopSpeaking();
  q.chosen = chosenIdx;
  const correct = chosenIdx === q.correctIndex;
  playFeedback(correct ? "correct" : "wrong");
  if (correct) {
    quiz.score += 1;
    if (typeof awardAction === "function") awardAction("quizCorrect");
  } else {
    quiz.hadWrong = true;
    const qid = String(quiz.id || "");
    const source = q.kind === "grammar" || qid.indexOf("grammar") === 0 ? "grammar"
      : q.kind === "story" || qid.indexOf("story") === 0 ? "story"
      : q.kind === "daily" || qid.indexOf("daily") === 0 ? "daily"
      : qid === "today-exam" ? "today"
      : qid === "review-due" ? "due"
      : qid.indexOf("review") === 0 ? "review"
      : qid === "cat" || qid.indexOf("cat") === 0 ? "category"
      : qid === "all" ? "comprehensive"
      : qid.indexOf("level-") === 0 ? "level" : "quiz";
    const skill = q.kind === "grammar" ? "grammar"
      : q.kind === "story" ? "reading"
      : q.kind === "listen" ? "listening" : "words";
    recordMistake({
      source: source,
      skill: skill,
      key: q.word && q.word.d ? q.word.d : q.prompt,
      prompt: q.prompt,
      chosen: q.options[chosenIdx],
      correct: q.options[q.correctIndex],
      explanationFa: q.explain_fa || (q.word && q.word.f ? "پاسخ صحیح: «" + q.options[q.correctIndex] + "» — «" + wordDisplay(q.word) + "» به معنای «" + q.word.f + "» است." : q.explain || ""),
      explanationEn: q.explain_en || (q.word && q.word.e ? "Correct answer: «" + q.options[q.correctIndex] + "» — «" + wordDisplay(q.word) + "» means «" + q.word.e + "»." : q.explain || ""),
      audioKey: q.word && q.word.d ? q.word.d : ""
    });
  }
  quiz.answered += 1;
  const pathExamMatch = /^path-exam-u(\d+)$/.exec(String(quiz.id || ""));
  if (pathExamMatch && typeof pathRecordParts === "function") pathRecordParts("u" + pathExamMatch[1] + "-9", quiz.answered, quiz.questions.length);
  const section = $("quizSection");
  section.querySelectorAll(".quiz-option").forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correctIndex) btn.classList.add("correct");
    if (i === chosenIdx && !correct) btn.classList.add("wrong");
  });
  const fb = $("quizFeedback");
  fb.hidden = false;
  fb.className = "quiz-feedback " + (correct ? "ok" : "bad");
  fb.innerHTML = `
    <div class="quiz-feedback-title">${correct ? t("fbCorrect") : t("fbWrong")}</div>
    <div class="quiz-feedback-text" dir="${isFaText(explanationFor(q)) ? "rtl" : "ltr"}">${grammarInlineHtml(explanationFor(q))}</div>
    ${q.word.d ? `<div class="quiz-feedback-audio">${audioButton(q.word.d, t("hearCorrect"), q.word.a)}</div>` : ""}
  `;
  if (quiz.id === "review" || quiz.id === "review-due") {
    if (correct) {
      q.fsrsGrade = 3;
      const gradeRow = document.createElement("div");
      gradeRow.className = "quiz-grade-row";
      gradeRow.innerHTML = `<div class="quiz-grade-title">${escapeHtml(t("reviewGrade"))}</div>
        <div class="quiz-grade-btns">
          <button class="quiz-grade" type="button" data-grade="2">${t("hard")}</button>
          <button class="quiz-grade ok" type="button" data-grade="3">${t("good")}</button>
          <button class="quiz-grade easy" type="button" data-grade="4">${t("easy")}</button>
          <button class="quiz-grade known" type="button" data-known="1">${svgIcon("check")} ${t("markKnown")}</button>
        </div>`;
      fb.appendChild(gradeRow);
      gradeRow.querySelectorAll(".quiz-grade").forEach(btn => {
        btn.addEventListener("click", () => {
          q.fsrsGrade = parseInt(btn.dataset.grade, 10) || 3;
          if (btn.dataset.known) {
            q.fsrsGrade = 4;
            markKnownWord(q.word.d, { fsrs: false });
          }
          gradeRow.querySelectorAll(".quiz-grade").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
        });
      });
    } else {
      q.fsrsGrade = 1;
    }
  }
  const next = $("quizNextBtn");
  next.disabled = false;
  next.textContent = quiz.index === quiz.questions.length - 1 ? t("seeResult") : t("nextQuestion");
  fb.focus({ preventScroll: true });
  scrollDownToFeedback(fb, next);
}

function nextQuizQuestion() {
  if (!quiz) return;
  stopSpeaking();
  if (quiz.index < quiz.questions.length - 1) {
    quiz.index += 1;
    renderQuiz();
    const head = document.querySelector("#quizSection .quiz-head") || $("quizSection");
    scrollDownToFeedback(head, null, true);
  } else {
    renderQuizResults();
    scrollDownToFeedback($("quizSection"), null, true);
  }
}

function renderQuizResults() {
  const section = $("quizSection");
  const total = quiz.questions.length;
  const score = quiz.score;
  const pct = Math.round((score / total) * 100);
  playFeedback(pct === 100 ? "perfect" : "complete");
  saveBestScore(quiz.id, score, total);
  const best = getBestScore(quiz.id);
  const wrong = quiz.questions.filter(q => q.chosen !== q.correctIndex);
  const ach = loadAchievements();
  ach.quizzes = (ach.quizzes || 0) + 1;
  ach.correctAnswers = (ach.correctAnswers || 0) + score;
  if (score === total && total > 0) ach.perfectQuiz = true;
  if (quiz.id.indexOf("grammar") === 0) {
    ach.grammarQuizzes = (ach.grammarQuizzes || 0) + 1;
    if (score === total && total > 0) ach.grammarPerfect = true;
  }
  if (quiz.id.indexOf("grammar") === 0) refreshGrammarMenu();
  if (quiz.id.indexOf("story") === 0) {
    ach.storyQuizzes = (ach.storyQuizzes || 0) + 1;
    if (score === total && total > 0) ach.storyPerfect = true;
    const sid = quiz.id.replace("story-", "");
    if (!Array.isArray(ach.storiesDone)) ach.storiesDone = [];
    if (ach.storiesDone.indexOf(sid) === -1) ach.storiesDone.push(sid);
  }
  if (quiz.id.indexOf("daily") === 0) ach.dailyQuizzes = (ach.dailyQuizzes || 0) + 1;
  saveAchievements(ach);
  if (quiz.id === "review" || quiz.id === "review-due") {
    saveReviewWrong(wrong.map(q => q.word.d));
    if (typeof questCount === "function") {
      quiz.questions.forEach(q => {
        if (window.FSRS && window.FSRS.isDifficult(fsrsStateFor(q.word.d), fsrsDay())) questCount("hard");
      });
    }
  }
  const vocabKinds = { de2fa: true, fa2de: true, de2en: true, en2de: true, listen: true, type: true };
  const knownWords = wordByGerman();
  quiz.questions.forEach(q => {
    if (q.fsrsGraded || q.chosen === null || !vocabKinds[q.kind] || !q.word || !q.word.d || !knownWords.has(q.word.d)) return;
    q.fsrsGraded = true;
    fsrsGradeWord(q.word.d, q.fsrsGrade || (q.chosen === q.correctIndex ? 3 : 1), 1);
  });
  if (typeof awardAction === "function") {
    awardAction("lessonComplete");
    if (quiz.id.indexOf("story") === 0) awardAction("storyComplete");
  }
  if (typeof questCount === "function") {
    if (score === total && total > 0) questCount("quizPerfect");
    if (quiz.id.indexOf("grammar") === 0) questCount("grammar");
    if (quiz.id.indexOf("story") === 0) questCount("story");
    if (quiz.id.indexOf("daily") === 0) questCount("daily");
  }
  if (quiz.id.indexOf("grammar-") === 0) {
    const gCh = quiz.id.slice(8);
    const gFound = GRAMMAR.levels.some(lv => lv.chapters.some(c => c.id === gCh));
    if (gFound) recordDayTaught("grammar", gCh);
  }
  if (quiz.id.indexOf("story-") === 0) {
    const sId = quiz.id.slice(6);
    if (STORIES.some(s => s.id === sId)) recordDayTaught("reading", "story:" + sId);
  }
  if (quiz.id === "today-exam" || (quiz.fromToday && quiz.id.indexOf("review") !== 0)) markPlanDone("quiz");
  recordActivity();
  if (typeof flushFsrsSave === "function") flushFsrsSave();
  if (typeof flushXpSave === "function") flushXpSave();
  let verdict = "";
  if (pct === 100) verdict = t("verdict100");
  else if (pct >= 80) verdict = t("verdict80");
  else if (pct >= 50) verdict = t("verdict50");
  else verdict = t("verdict0");
  section.innerHTML = `
    <div class="quiz-panel">
      <div class="quiz-head">
        <div>
          <div class="quiz-title">${escapeHtml(t("resultsTitle", { t: quiz.title }))}</div>
          <div class="quiz-sub">${escapeHtml(verdict)}</div>
        </div>
        <button class="quiz-close" type="button" id="quizCloseBtn">${t("backToWords")}</button>
      </div>
      <div class="quiz-score">
        <div class="quiz-score-num">${escapeHtml(t("scoreOf", { s: num(score), t: num(total) }))}</div>
        <div class="quiz-score-pct">${escapeHtml(t("pctCorrect", { p: pctText(pct) }))}</div>
        <div class="quiz-score-best">${escapeHtml(t("bestScoreLine", { b: num(best), t: num(total) }))}</div>
      </div>
      ${wrong.length > 0 ? `
      <div class="quiz-review-title">${escapeHtml(t("wrongListTitle", { n: num(wrong.length) }))}</div>
      <div class="quiz-review">
        ${wrong.map(q => `
          <div class="quiz-review-item">
            <div class="quiz-review-word" dir="ltr">${escapeHtml(wordDisplay(q.word))}</div>
            <div class="quiz-review-text" dir="${isFaText(explanationFor(q)) ? "rtl" : "ltr"}">${grammarInlineHtml(explanationFor(q))}</div>
            ${q.word.d ? `<div class="quiz-review-audio">${audioButton(q.word.d, t("hearCorrect"), q.word.a)}</div>` : ""}
          </div>`).join("")}
      </div>` : `<div class="quiz-review-title">${t("noWrong")}</div>`}
      <div class="quiz-actions">
        <button class="quiz-next" type="button" id="quizRetryBtn">${t("retryQuiz")}</button>
        <button class="quiz-close" type="button" id="quizBackBtn">${t("backToWords")}</button>
      </div>
    </div>
  `;
  $("quizCloseBtn").addEventListener("click", closeQuiz);
  $("quizBackBtn").addEventListener("click", closeQuiz);
  $("quizRetryBtn").addEventListener("click", () => {
    if (quiz.pool) startQuiz(quiz.pool, quiz.kindsUsed, quiz.fromToday);
    else startQuiz({ id: quiz.id, title: quiz.title, words: quiz.poolWords }, quizKinds(quiz.id.indexOf("review") === 0), quiz.fromToday);
  });
}

const ACCENT_NAMES = ["official", "blue", "violet", "teal", "rose", "green", "indigo", "amber", "cyan"];
function applySettings() {
  settings.theme = normalizeThemeValue(settings.theme);
  const amoled = settings.theme === "amoled";
  document.body.classList.toggle("dark", amoled);
  document.body.classList.toggle("amoled", amoled);
  document.body.classList.toggle("theme-light", !amoled);
  document.body.classList.toggle("theme-amoled", amoled);
  document.documentElement.classList.remove("pre-dark", "pre-amoled", "pre-light");
  document.documentElement.style.colorScheme = amoled ? "dark" : "light";
  const metaTheme = document.querySelector("meta[name=\"theme-color\"]");
  if (metaTheme) metaTheme.setAttribute("content", amoled ? "#000000" : "#f7f4ee");
  const tb = $("themeBtn");
  if (tb) {
    tb.innerHTML = svgIcon(amoled ? "sun" : "moon");
    tb.setAttribute("aria-label", t("navTheme"));
    tb.setAttribute("title", t("navTheme"));
    tb.setAttribute("aria-pressed", amoled ? "true" : "false");
  }
  document.documentElement.style.setProperty("--fa-scale", settings.faSize);
  document.documentElement.style.setProperty("--de-scale", settings.deSize);
  document.body.classList.toggle("hide-ipa", !settings.showIpa);
  document.body.classList.toggle("hide-fp", !settings.showFp);
  document.body.classList.toggle("hide-en", !settings.showEn);
  try { localStorage.setItem("theme", amoled ? "amoled" : "light"); } catch (e) {}
  applyRail();
  try { const acc = localStorage.getItem("devoc-accent"); document.documentElement.setAttribute("data-accent", ACCENT_NAMES.indexOf(acc) !== -1 ? acc : "official"); } catch (e) {}
}

function segRow(label, name, options, cls) {
  return `<div class="settings-row${cls ? " " + cls : ""}">
    <div class="settings-label">${label}</div>
    <div class="seg" data-setting="${name}">
      ${options.map(o => `<button type="button" class="seg-btn${String(settings[name]) === String(o.value) ? " active" : ""}" data-value="${o.value}">${o.text}</button>`).join("")}
    </div>
  </div>`;
}
function toggleRow(label, name, hint) {
  return `<div class="settings-row">
    <div class="settings-label">${label}${hint ? `<div class="settings-hint">${hint}</div>` : ""}</div>
    <button type="button" class="toggle${settings[name] ? " on" : ""}" data-setting="${name}" role="switch" aria-checked="${settings[name] ? "true" : "false"}" aria-label="${label}"><span class="toggle-knob"></span></button>
  </div>`;
}

function accentRow() {
  const cur = document.documentElement.getAttribute("data-accent") || "official";
  const fa = settings.lang !== "en";
  const opts = [["official", fa ? "رسمی پروژه" : "Official", "linear-gradient(135deg,#3560a8,#00a98f)"], ["blue", fa ? "آبی" : "Blue", "#1d4ed8"], ["violet", fa ? "بنفش" : "Violet", "#6d28d9"], ["teal", fa ? "سبزآبی" : "Teal", "#0f766e"], ["rose", fa ? "صورتی" : "Rose", "#be123c"], ["green", fa ? "سبز" : "Green", "#15803d"], ["indigo", fa ? "نیلی" : "Indigo", "#4338ca"], ["amber", fa ? "کهربایی" : "Amber", "#b45309"], ["cyan", fa ? "فیروزه‌ای" : "Cyan", "#0e7490"]];
  return `<div class="settings-row settings-row-stack">
    <div class="settings-label">${t("accent")}</div>
    <div class="accent-pick" data-setting="accent">
      ${opts.map(o => `<span class="accent-option"><button type="button" class="accent-swatch${cur === o[0] ? " active" : ""}" data-value="${o[0]}" aria-pressed="${cur === o[0]}" aria-label="${o[1]}"><span class="accent-dot" style="background: ${o[2]}"></span></button><span class="accent-label">${o[1]}</span></span>`).join("")}
    </div>
  </div>`;
}
const RESET_PROGRESS_KEYS = ["de-profile-v1", "de-learned-v1", "de-learned-dates-v1", "de-flag-review-v1", "de-review-wrong-v1", "de-srs-v1", "de-srs-v1.bak", "de-fsrs-v1", "de-activity-v1", "de-quiz-stats-v1", "de-achievements-v1", "de-xp-v1", "de-gems-v1", "de-quests-v1", "de-badges-rewarded-v1", "de-exam-v1", "de-conv-done-v1", "de-writing-v1", "de-placement-v1", "de-day-taught-v1", "de-micro-v1", "de-plan-done-v1", "de-mistakes-v1", "de-prod-v1", "de-last-view-v1", "de-menu-v1", "de-tour-done-v1", "de-path-v1", "de-path-pending-v1"];
function resetAllProgress() {
  try {
    Object.keys(localStorage).forEach(k => {
      if (RESET_PROGRESS_KEYS.indexOf(k) !== -1 || k.indexOf("de-quiz-best-") === 0) localStorage.removeItem(k);
    });
  } catch (e) {}
  learned = new Set();
  flagged = new Set();
  fsrsCache = {};
  fsrsDirty = false;
  xpCache = null;
  gemsCache = null;
  questsCache = null;
  xpDirty = false;
  if (xpSaveTimer) { clearTimeout(xpSaveTimer); xpSaveTimer = null; }
  quiz = null;
  updateAvatarDisplays();
  updateReviewCount();
  updateStreakBadge();
  closeSettings();
  openHome();
  window.location.reload();
}
function renderSettings() {
  const body = $("settingsBody");
  if (!body) return;
  body.innerHTML = `
    ${segRow(t("language"), "lang", [
      { value: "fa", text: "فارسی" },
      { value: "en", text: "English" }
    ])}
    ${segRow(t("theme"), "theme", [
      { value: "light", text: t("themeLight") },
      { value: "amoled", text: t("themeAmoled") }
    ], "settings-row-stack")}
    ${accentRow()}
    ${segRow(t("sound"), "sound", [
      { value: true, text: t("soundOn") },
      { value: false, text: t("soundOff") }
    ])}
    ${segRow(t("faFont"), "faSize", [
      { value: 0.9, text: t("small") },
      { value: 1, text: t("medium") },
      { value: 1.15, text: t("large") }
    ])}
    ${segRow(t("deFont"), "deSize", [
      { value: 0.9, text: t("small") },
      { value: 1, text: t("medium") },
      { value: 1.15, text: t("large") }
    ])}
    ${segRow(t("quizCount"), "quizCount", [
      { value: 10, text: num(10) },
      { value: 20, text: num(20) },
      { value: 30, text: num(30) }
    ])}
    ${segRow(t("dailyGoal"), "dailyGoal", [
      { value: 5, text: num(5) },
      { value: 10, text: num(10) },
      { value: 20, text: num(20) }
    ])}
    ${segRow(t("practiceCount"), "practiceCount", [
      { value: 10, text: num(10) },
      { value: 20, text: num(20) },
      { value: 30, text: num(30) }
    ])}
    ${toggleRow(t("showIpa"), "showIpa")}
    ${toggleRow(t("showFp"), "showFp")}
    ${toggleRow(t("showEn"), "showEn")}
    ${toggleRow(t("showWelcome"), "showWelcome")}
    <div class="settings-backup">
      <div class="settings-label">${t("backupLightTitle")}</div>
      <div class="settings-hint">${t("backupLightDesc")}</div>
      ${isAndroidWebView() ? `<div class="settings-hint">${t("backupMobileHint")}</div>` : ""}
      <button type="button" class="neutral-btn" id="backupCopyBtn">${t("backupCopy")}</button>
      <textarea class="backup-text" id="backupText" readonly rows="3" dir="ltr" placeholder="${escapeHtml(t("backupTextPh2"))}"></textarea>
      <div class="settings-hint">${t("backupRestoreHint")}</div>
      <textarea class="backup-text" id="backupRestoreText" rows="3" dir="ltr" placeholder="${escapeHtml(t("backupTextPh"))}"></textarea>
      <button type="button" class="neutral-btn" id="backupRestoreTextBtn">${t("backupRestoreText")}</button>
      <div class="settings-hint" id="backupStatus"></div>
    </div>
    <div class="settings-backup">
      <div class="settings-label">${t("qrBackup")}</div>
      <div class="settings-hint">${t("qrBackupHint")}</div>
      <button type="button" class="neutral-btn" id="qrGenBtn">${t("qrGenerate")}</button>
      <div class="qr-wrap" id="qrWrap" hidden>
        <canvas id="qrCanvas" width="360" height="360"></canvas>
        <div class="settings-hint">${t("qrShotHint")}</div>
      </div>
      <label class="neutral-btn" for="qrFileInput">${t("qrImport")}…</label>
      <input type="file" id="qrFileInput" accept="image/*" class="file-input-visually-hidden">
      <div class="settings-hint" id="qrStatus"></div>
    </div>
    <div class="settings-backup">
      <div class="settings-label">${t("TOUR2_replay")}</div>
      <button type="button" class="neutral-btn" id="tourReplayBtn">${t("TOUR2_replay")}</button>
    </div>
    <div class="settings-danger">
      <div class="settings-label">${t("reset")}</div>
      <button type="button" class="danger-btn" id="resetLearnedBtn">${t("resetLearned")}</button>
      <button type="button" class="danger-btn" id="resetScoresBtn">${t("resetScores")}</button>
      <button type="button" class="danger-btn reset-all-btn" id="resetAllBtn" aria-expanded="false" aria-controls="resetAllConfirmBox">${icon("alert", "nav-icon btn-icon")}<span>${t("resetAll")}</span></button>
      <div class="reset-confirm" id="resetAllConfirmBox" role="alertdialog" aria-label="${escapeHtml(t("resetAll"))}" hidden>
        <div class="settings-hint">${t("resetAllHint")}</div>
        <div class="reset-confirm-actions">
          <button type="button" class="neutral-btn" id="resetAllCancelBtn">${t("resetCancel")}</button>
          <button type="button" class="danger-btn reset-all-confirm-btn" id="resetAllConfirmBtn">${t("resetAllConfirm")}</button>
        </div>
      </div>
    </div>
  `;
  body.querySelectorAll(".seg-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const seg = btn.closest(".seg");
      const name = seg.dataset.setting;
      if (name === "accent") {
        try { localStorage.setItem("devoc-accent", btn.dataset.value); } catch (e) {}
        document.documentElement.setAttribute("data-accent", btn.dataset.value);
        renderSettings();
        return;
      }
      let v = btn.dataset.value;
      if (name === "faSize" || name === "deSize") v = parseFloat(v);
      else if (name === "sound") v = v === "true";
      else if (name === "quizCount" || name === "dailyGoal" || name === "practiceCount") v = parseInt(v, 10);
      settings[name] = v;
      saveSettings();
      applySettings();
      if (name === "lang") applyLanguage();
      renderSettings();
    });
  });
  body.querySelectorAll(".accent-swatch").forEach(btn => {
    btn.addEventListener("click", () => {
      try { localStorage.setItem("devoc-accent", btn.dataset.value); } catch (e) {}
      document.documentElement.setAttribute("data-accent", btn.dataset.value);
      renderSettings();
    });
  });
  body.querySelectorAll(".toggle").forEach(tgl => {
    tgl.addEventListener("click", () => {
      const name = tgl.dataset.setting;
      settings[name] = !settings[name];
      saveSettings();
      applySettings();
      renderSettings();
    });
  });
  const trb = body.querySelector("#tourReplayBtn");
  if (trb && typeof TOUR2_replay === "function") trb.addEventListener("click", TOUR2_replay);
  const rl = $("resetLearnedBtn");
  if (rl) rl.addEventListener("click", () => {
    if (!window.confirm(t("confirmResetLearned"))) return;
    learned = new Set();
    saveLearned();
    saveLearnedDates({});
    saveSrs({});
    saveReviewWrong([]);
    fsrsCache = {};
    fsrsDirty = true;
    flushFsrsSave();
    updateReviewCount();
    applyFilters();
  });
  const rs = $("resetScoresBtn");
  if (rs) rs.addEventListener("click", () => {
    if (!window.confirm(t("confirmResetScores"))) return;
    try {
      Object.keys(localStorage).filter(k => k.indexOf("de-quiz-best-") === 0).forEach(k => localStorage.removeItem(k));
      saveQuizStats({});
    } catch (e) {}
  });
  const rab = $("resetAllBtn");
  const rac = $("resetAllConfirmBox");
  if (rab && rac) rab.addEventListener("click", () => {
    rac.hidden = !rac.hidden;
    rab.setAttribute("aria-expanded", rac.hidden ? "false" : "true");
    if (!rac.hidden) { const cb = $("resetAllCancelBtn"); if (cb) cb.focus(); }
  });
  const racancel = $("resetAllCancelBtn");
  if (racancel && rac) racancel.addEventListener("click", () => {
    rac.hidden = true;
    if (rab) { rab.setAttribute("aria-expanded", "false"); rab.focus(); }
  });
  const raconfirm = $("resetAllConfirmBtn");
  if (raconfirm) raconfirm.addEventListener("click", () => { resetAllProgress(); });
  const bt = $("backupText");
  if (bt) bt.value = buildBackup();
  const bc = $("backupCopyBtn");
  if (bc) bc.addEventListener("click", () => {
    const text = buildBackup();
    const ta = $("backupText");
    if (ta) ta.value = text;
    const done = () => {
      const st = $("backupStatus");
      if (st) st.textContent = t("backupCopied");
    };
    const manual = () => {
      if (ta) {
        ta.focus();
        ta.select();
        try { document.execCommand("copy"); done(); return; } catch (e) {}
      }
      const st = $("backupStatus");
      if (st) st.textContent = t("backupManual");
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, manual);
    } else {
      copyTextFallback(text, done);
    }
  });
  const brt = $("backupRestoreTextBtn");
  if (brt) brt.addEventListener("click", () => {
    const ta = $("backupRestoreText");
    const ok = ta ? restoreBackup(ta.value) : false;
    if (ok) renderSettings();
    const st = $("backupStatus");
    if (st) st.textContent = ok ? t("backupRestored") : t("backupInvalid");
  });
  const qg = $("qrGenBtn");
  if (qg) qg.addEventListener("click", () => {
    const text = JSON.stringify(buildTransfer());
    const bytes = new TextEncoder().encode(text).length;
    const st = $("qrStatus");
    const wrap = $("qrWrap");
    const cv = $("qrCanvas");
    if (bytes > 2900) {
      if (wrap) wrap.hidden = true;
      if (st) st.textContent = t("qrTooBig");
      return;
    }
    const ok = cv ? drawQr(cv, text) : false;
    if (wrap) wrap.hidden = !ok;
    if (st) st.textContent = ok ? t("qrGenerated") : t("qrTooBig");
  });
  const qf = $("qrFileInput");
  if (qf) qf.addEventListener("change", () => {
    const file = qf.files && qf.files[0];
    if (!file) return;
    readQrFromImage(file, (text) => {
      if (!text) { const st = $("qrStatus"); if (st) st.textContent = t("qrNoCode"); return; }
      let o = null;
      try { o = JSON.parse(text); } catch (e) {}
      if (!o || (o.version !== 2 && (o.v !== 1 || !Array.isArray(o.l)))) { const st = $("qrStatus"); if (st) st.textContent = t("qrInvalid"); return; }
      const ok = restoreBackup(o.version === 2 ? o : expandTransfer(o));
      if (ok) renderSettings();
      const st = $("qrStatus");
      if (st) st.textContent = ok ? t("qrRestored") : t("qrInvalid");
    });
  });
}

function openSettings() {
  navPush("settings", closeSettings);
  syncNavCurrent("settings");
  renderSettings();
  const ov = $("settingsOverlay");
  if (ov) ov.hidden = false;
  closeSidebar();
}
function closeSettings() {
  navDrop("settings");
  const ov = $("settingsOverlay");
  if (ov) ov.hidden = true;
  restoreNavAfterSettings();
}


const TOUR_KEY = "de-tour-done-v1";
const TOUR_STEPS_OLD = [
  { t_fa: "خوش آمدی به DeVoc", t_en: "Welcome to DeVoc", b_fa: "DeVoc دیگر فقط واژه‌نامه نیست؛ یک برنامه کامل یادگیری آلمانی است: لغت، گرامر کامل از صفر تا صد، داستان، روزمرگی در آلمان، آزمون‌های ترکیبی، مرور و مدال.", b_en: "DeVoc is no longer just a vocabulary app; it is a complete German learning app: vocabulary, full grammar from zero to advanced, stories, daily life in Germany, mixed quizzes, review and medals." },
  { t_fa: "لغات", t_en: "Vocabulary", b_fa: "۱۰ سطح با ۹٬۸۸۶ واژه. یک سطح را انتخاب کن؛ دسته‌های آن سطح کنار دکمه «آزمون این سطح» قرار دارند و با زدن هر دسته فقط واژه‌های همان دسته را می‌بینی. با فیلتر «مرور شده / مرور نشده / بلدم / همه» هم می‌توانی واژه‌ها را جدا کنی.", b_en: "10 levels with 9,886 words. Pick a level; its categories sit next to the level quiz button, and tapping one shows only that category's words. The Reviewed / Not reviewed / Known / All filter separates the words you have already reviewed." },
  { t_fa: "گرامر", t_en: "Grammar", b_fa: "گرامر کامل از صفر تا صد: از A1.1 تا C1.2، چهل فصل. هر فصل درس کامل با مثال‌های صوتی دارد و در پایان هر فصل آزمون و برای هر سطح یک مرور کامل هست.", b_en: "Complete grammar from zero to advanced: A1.1 to C1.2, forty chapters. Every chapter has a full lesson with spoken examples, a chapter quiz at the end, and a full review for each level." },
  { t_fa: "آزمون‌ها", t_en: "Quizzes", b_fa: "در «انتخاب آزمون» اول بخش را انتخاب کن: لغت، گرامر، روزمرگی یا داستانی. می‌توانی چند سطح و چند نوع سؤال را با هم انتخاب کنی و آزمون ترکیبی گرامر و لغت بسازی.", b_en: "In the quiz picker first choose the section: vocabulary, grammar, daily life or story. You can pick several levels and several question types together and build a mixed grammar and vocabulary quiz." },
  { t_fa: "داستان‌ها", t_en: "Stories", b_fa: "۷۰ داستان مکالمه‌ای سطح‌بندی‌شده. اول داستان را با صدای آرام و واضح گوش کن و بخوان؛ رنگ هر کلمه نوع آن را نشان می‌دهد. وقتی آماده بودی «آماده‌ام» را بزن و به سه سؤال جواب بده.", b_en: "70 levelled dialogue stories. First listen to and read the story in a slow, clear voice; each word's colour shows its type. When you are ready, tap “I'm ready” and answer three questions." },
  { t_fa: "روزمرگی در آلمان", t_en: "Daily life in Germany", b_fa: "جملات محاوره‌ای و خودمونی، فحش‌ها (هم محترمانه هم ۱۸+ بدون سانسور) و تیکه‌کلام‌های روزمره؛ همه با صدا و ترجمه فارسی و انگلیسی.", b_en: "Colloquial and casual sentences, swear words (both polite and uncensored 18+) and everyday catchphrases; all with audio and Persian and English translations." },
  { t_fa: "پروفایل و پشتیبان", t_en: "Profile and backup", b_fa: "پروفایل کنار لوگوی برنامه است. مدال‌های گرامر و داستان هم به مدال‌هایت اضافه شده‌اند. پشتیبان فقط نام، سطح، تعداد واژه‌های پاس‌شده هر سطح، مدال‌ها و تنظیمات را ذخیره می‌کند؛ با کپی یا QR منتقل می‌شود.", b_en: "Your profile sits next to the app logo. Grammar and story medals are added to your medals. The backup saves only your name, level, passed words per level, medals and settings; it moves by copy or QR." }
];
const TOUR2_NEW = (typeof TOUR2_legacySteps === "function") ? TOUR2_legacySteps() : null;
const TOUR_STEPS = TOUR2_NEW ? [
  TOUR_STEPS_OLD[0],
  TOUR2_NEW[17], TOUR2_NEW[18],
  TOUR2_NEW[0], TOUR2_NEW[1],
  TOUR_STEPS_OLD[1], TOUR2_NEW[2], TOUR2_NEW[3],
  TOUR_STEPS_OLD[2],
  TOUR_STEPS_OLD[3], TOUR2_NEW[4], TOUR2_NEW[5],
  TOUR2_NEW[6], TOUR2_NEW[7], TOUR2_NEW[8], TOUR2_NEW[9],
  TOUR_STEPS_OLD[4], TOUR2_NEW[10],
  TOUR2_NEW[11], TOUR2_NEW[12], TOUR2_NEW[13],
  TOUR_STEPS_OLD[5], TOUR2_NEW[14], TOUR2_NEW[15],
  TOUR2_NEW[16],
  TOUR_STEPS_OLD[6]
] : TOUR_STEPS_OLD;
let tourStep = 0;
let tourOpenedSidebar = false;
function tourSidebarIsMobile() { return typeof window.matchMedia === "function" && window.matchMedia("(max-width: 1024px)").matches; }
function tourDone() { try { return localStorage.getItem(TOUR_KEY) === "1"; } catch (e) { return false; } }
function markTourDone() { try { localStorage.setItem(TOUR_KEY, "1"); } catch (e) {} }
function startTour() {
  navPush("tour", closeTour, ["help"]);
  tourStep = 0;
  if (tourSidebarIsMobile()) {
    const sb = $("sidebar");
    tourOpenedSidebar = !!sb && !sb.classList.contains("open");
    openSidebar();
  } else {
    closeSidebar();
  }
  renderTourStep();
  const ov = $("tourOverlay");
  if (ov) ov.hidden = false;
}
function renderTourStep() {
  const step = TOUR_STEPS[tourStep];
  const en = settings.lang === "en";
  const body = $("tourBody");
  if (!body) return;
  body.innerHTML = `
    <div class="tour-step-count">${num(tourStep + 1)} / ${num(TOUR_STEPS.length)}</div>
    <h2 class="tour-title">${escapeHtml(en ? step.t_en : step.t_fa)}</h2>
    <p class="tour-text">${escapeHtml(en ? step.b_en : step.b_fa)}</p>`;
  const next = $("tourNextBtn");
  if (next) next.textContent = tourStep === TOUR_STEPS.length - 1 ? t("tourFinish") : t("tourNext");
  if (tourSidebarIsMobile()) openSidebar();
  if (typeof TOUR2_highlightStep === "function") TOUR2_highlightStep(step);
}
function advanceTour() {
  if (tourStep < TOUR_STEPS.length - 1) {
    tourStep += 1;
    renderTourStep();
  } else {
    closeTour();
  }
}
function closeTour() {
  navDrop("tour");
  const ov = $("tourOverlay");
  if (ov) ov.hidden = true;
  if (typeof TOUR2_clearHighlight === "function") TOUR2_clearHighlight();
  if (tourOpenedSidebar) {
    closeSidebar();
    tourOpenedSidebar = false;
  }
  markTourDone();
}
function showWelcome() {
  navPush("welcome", closeWelcome);
  const ov = $("welcomeOverlay");
  if (!ov) return;
  const main = $("welcomeMain");
  const about = $("welcomeAbout");
  if (main) main.hidden = false;
  if (about) about.hidden = true;
  updateWelcomeStats();
  ov.hidden = false;
  updateContinueBtn();
}
function closeWelcome() {
  navDrop("welcome");
  const ov = $("welcomeOverlay");
  if (ov) ov.hidden = true;
}
function bindTelegramBtn() {
  const tg = $("telegramCopyBtn");
  if (!tg) return;
  tg.addEventListener("click", () => {
    const link = "https://t.me/DeVocab";
    const done = () => {
      const toast = $("aboutToast");
      if (toast) {
        toast.hidden = false;
        setTimeout(() => { toast.hidden = true; }, 2000);
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(link).then(done).catch(() => copyTextFallback(link, done));
    } else {
      copyTextFallback(link, done);
    }
  });
}
function applyI18n() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const label = el.querySelector(".side-row-label, .side-head-label, .bottom-nav-label");
    if (label && label !== el) {
      label.textContent = t(el.dataset.i18n);
      return;
    }
    const ic = el.querySelector(".icon, .bottom-nav-icon");
    const badge = el.querySelector(".side-badge, .cat-count, .bottom-nav-badge, .streak-badge");
    if (ic || badge) {
      el.textContent = "";
      if (ic) el.appendChild(ic);
      const span = document.createElement("span");
      span.className = el.closest && el.closest("#bottomNav") ? "bottom-nav-label" : "side-row-label";
      span.textContent = t(el.dataset.i18n);
      el.appendChild(span);
      if (badge) el.appendChild(badge);
    } else {
      el.textContent = t(el.dataset.i18n);
    }
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    el.placeholder = t(el.dataset.i18nPh);
  });
  const help = document.querySelector("#helpOverlay .help-body");
  if (help) help.innerHTML = t("helpHtml") + (typeof TOUR2_helpHtml === "function" ? TOUR2_helpHtml(settings.lang === "en" ? "en" : "fa") : "");
  const about = $("welcomeAbout");
  if (about) {
    about.innerHTML = t("aboutHtml") + `<button class="welcome-close" type="button" id="welcomeAboutBackBtn">${t("welcomeBack")}</button>`;
    bindTelegramBtn();
    const back = $("welcomeAboutBackBtn");
    if (back) back.addEventListener("click", showWelcome);
  }
  document.title = settings.lang === "en" ? "DeVoc — German Vocabulary" : "DeVoc — واژه‌نامه آلمانی";
  updateContinueBtn();
}
function applyLanguage() {
  const lang = settings.lang || "fa";
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
  document.body.classList.toggle("lang-en", lang === "en");
  document.body.classList.toggle("lang-fa", lang !== "en");
  applyI18n();
  const bootText = document.querySelector("#bootLoading .boot-loading-text");
  if (bootText) bootText.textContent = t("bootLoading");
  buildSidebar();
  if (window.PROD) PROD_init();
  normalizeProdRow();
  normalizeSearchFields();
  normalizeDialogHeads();
  startSearchObserver();
  updateReviewCount();
  updateStreakBadge();
  updateAvatarDisplays();
  updateWelcomeStats();
  if (activeLevel && activeLevel.number > 0) {
    const qb = $("levelQuizBtn");
    if (qb) qb.innerHTML = icon("quiz", "nav-icon btn-icon") + "<span>" + escapeHtml(t("levelQuizBtn")) + "</span>";
  }
  const tools = $("levelTools");
  syncTopbarLabels();
  if (quiz) {
    if (tools) tools.style.display = "none";
  } else if (homeMode) {
    if (tools) tools.style.display = "none";
    renderHome();
    syncNavCurrent("home");
  } else if (reviewCenterMode) {
    if (tools) tools.style.display = "none";
    renderReviewCenter();
    syncNavCurrent("reviewcenter");
  } else if (typeof casesMode !== "undefined" && casesMode && typeof renderCasesView === "function") {
    if (tools) tools.style.display = "none";
    renderCasesView();
    syncNavCurrent("cases:" + (typeof casesPartId === "function" ? casesPartId() : "teach"));
  } else if (todayMode) {
    if (tools) tools.style.display = "none";
    renderToday();
    syncNavCurrent("today");
  } else if (grammarMode && activeGrammar) {
    if (tools) tools.style.display = "none";
    if (activeGrammar.ch) openGrammarChapter(activeGrammar.lv, activeGrammar.ch);
    else openGrammarLevel(activeGrammar.lv);
  } else if (storyMode && activeStory) {
    if (tools) tools.style.display = "none";
    showStory(activeStory.id);
  } else if (convMode && activeConv) {
    if (tools) tools.style.display = "none";
    if (activeLevel) {
      activeLevel.title = convTitle(activeConv);
      activeLevel.subtitle = convLevelLabel(activeConv.level) + " — " + convTopicLabel(activeConv.topic);
    }
  } else if (placement) {
    if (tools) tools.style.display = "none";
  } else if (typeof EXAM_run !== "undefined" && EXAM_run) {
    if (tools) tools.style.display = "none";
  } else if (grammarMode || storyMode || convMode) {
    if (tools) tools.style.display = "none";
  } else {
    applyFilters();
    buildChips();
    if (activeLevel && activeLevel.number) syncNavCurrent("words:" + activeLevel.number);
  }
  normalizeProdRow();
  normalizeSearchFields();
  normalizeDialogHeads();
  const so = $("settingsOverlay");
  if (so && !so.hidden) renderSettings();
}
function chooseLanguage(lang) {
  settings.lang = lang;
  saveSettings();
  const ov = $("langOverlay");
  if (ov) ov.hidden = true;
  applyLanguage();
  if (!tourDone()) startTour();
  else openHome();
}
function welcomeGo(target) {
  if (target === "about") {
    const main = $("welcomeMain");
    const about = $("welcomeAbout");
    if (main) main.hidden = true;
    if (about) about.hidden = false;
    return;
  }
  closeWelcome();
  const resumeParts = String(target || "").split(":");
  if (resumeParts[0] === "words" && resumeParts[1]) {
    const lv = LEVELS.find(l => l.number === parseInt(resumeParts[1], 10));
    if (lv) { switchLevel(lv.number); return; }
  }
  if (resumeParts[0] === "levelcats" && resumeParts[1]) {
    const lv = LEVELS.find(l => l.number === parseInt(resumeParts[1], 10));
    if (lv) { switchLevel(lv.number); openLevelCats(); return; }
  }
  if (resumeParts[0] === "grammar" && resumeParts[1]) {
    const lv = GRAMMAR.levels.find(l => l.id === resumeParts[1]);
    if (lv) { openGrammarLevel(lv.id); return; }
  }
  if (target === "quizzes") {
    openQuizPicker();
  } else if (target === "categories") {
    openCategoryPicker();
  } else if (target === "sentences") {
    openSentencePicker();
  } else if (target === "review" || target === "reviewcenter") {
    openReviewCenter();
  } else if (target === "home") {
    openHome();
  } else if (target === "settings") {
    openSettings();
  } else if (target === "matching") {
    syncNavCurrent("matching");
    if (window.DeVocMatching) window.DeVocMatching.open({ onBack: openReviewCenter });
  } else if (target === "flash") {
    openFlashcards();
  } else if (target === "dict") {
    openDictation();
  } else if (target === "stats") {
    openStats();
  } else if (target === "profile") {
    openProfile();
  } else if (target === "share") {
    openShareProfile();
  } else if (target === "help") {
    openHelp();
  } else if (target === "grammar") {
    if (GRAMMAR.levels.length) openGrammarLevel(GRAMMAR.levels[0].id);
  } else if (resumeParts[0] === "cases") {
    const part = resumeParts[1] === "words" || resumeParts[1] === "quiz" ? resumeParts[1] : "teach";
    if (typeof openCases === "function") openCases(part);
    syncNavCurrent("cases:" + part);
  } else if (target === "stories") {
    openStoryPicker();
    syncNavCurrent("stories");
  } else if (target === "conv") {
    openConvPicker();
  } else if (target === "writing") {
    openWriting();
  } else if (target === "dailylife") {
    openDailyLifePicker();
  } else if (target === "today") {
    openToday();
  } else if (target === "words") {
    const firstWithData = LEVELS.find(l => l.words.length > 0) || LEVELS[0];
    switchLevel(firstWithData.number);
  }
}

const LAST_VIEW_KEY = "de-last-view-v1";
let lastViewPaused = false;
function recordLastView(target) {
  if (lastViewPaused) return;
  try {
    if (typeof target === "string" && target.length > 0) localStorage.setItem(LAST_VIEW_KEY, JSON.stringify({ target: target, at: Date.now() }));
  } catch (e) {}
}
function loadLastView() {
  try {
    const o = JSON.parse(localStorage.getItem(LAST_VIEW_KEY) || "null");
    return (o && typeof o.target === "string") ? o.target : "";
  } catch (e) { return ""; }
}
function lastViewName(target) {
  const parts = String(target || "").split(":");
  const base = parts[0];
  if (base === "words") {
    const lv = LEVELS.find(l => l.number === parseInt(parts[1], 10));
    return lv ? levelTitle(lv) : "";
  }
  if (base === "levelcats") {
    const lv = LEVELS.find(l => l.number === parseInt(parts[1], 10));
    return lv ? levelTitle(lv) : "";
  }
  if (base === "grammar") {
    const lv = GRAMMAR.levels.find(l => l.id === parts[1]);
    if (!lv) return "";
    return lv.code + " — " + (settings.lang === "en" ? lv.title_en : lv.title_fa);
  }
  if (base === "today") return t("today");
  if (base === "home") return t("homeTitle");
  if (base === "quizzes") return t("quizzes");
  if (base === "review" || base === "reviewcenter") return t("reviewCenter");
  if (base === "matching") return t("matchingTitle");
  if (base === "categories") return t("categories");
  if (base === "flash") return t("goFlash");
  if (base === "dict") return t("goDict");
  if (base === "writing") return t("convWrite");
  if (base === "dailylife") return t("dailyLife");
  if (base === "stats") return t("goStats");
  if (base === "profile") return t("goProfile");
  if (base === "settings") return t("settings");
  if (base === "help") return t("goHelp");
  if (base === "cases") {
    if (parts[1] === "words") return t("cases") + " — " + t("casesPartWords");
    if (parts[1] === "quiz") return t("cases") + " — " + t("casesQuizTitle");
    if (parts[1] === "teach") return t("cases") + " — " + t("casesPartTeach");
    return t("cases");
  }
  if (base === "stories") return t("stories");
  if (base === "conv") return t("conv");
  if (base === "sentences") return t("colloquialSection");
  return "";
}
function resumeTarget() {
  const saved = loadLastView();
  if (saved && lastViewName(saved)) return saved;
  if (learned.size > 0 || getActivity().length > 0) return "today";
  return "";
}
function updateContinueBtn() {
  const btn = document.querySelector(".welcome-hero");
  if (!btn) return;
  const ic = btn.querySelector(".icon");
  btn.dataset.go = "today";
  btn.textContent = t("todayPlan");
  if (ic) btn.prepend(ic);
}
function toggleTheme() {
  document.body.classList.add("theme-switching");
  settings.theme = normalizeThemeValue(settings.theme) === "light" ? "amoled" : "light";
  saveSettings();
  applySettings();
  requestAnimationFrame(() => {
    requestAnimationFrame(() => document.body.classList.remove("theme-switching"));
  });
}

const SENTENCES = (window.SENTENCES && Array.isArray(window.SENTENCES)) ? window.SENTENCES : [];
const CASUAL_SENTENCES = (window.CASUAL_SENTENCES && Array.isArray(window.CASUAL_SENTENCES)) ? window.CASUAL_SENTENCES : [];
const GRAMMAR = (window.GRAMMAR && Array.isArray(window.GRAMMAR.levels)) ? window.GRAMMAR : { levels: [] };
const STORIES = (window.STORIES && Array.isArray(window.STORIES)) ? window.STORIES : [];
const SWEAR_WORDS = (window.SWEAR_WORDS && Array.isArray(window.SWEAR_WORDS)) ? window.SWEAR_WORDS : [];
const CATCHPHRASES = (window.CATCHPHRASES && Array.isArray(window.CATCHPHRASES)) ? window.CATCHPHRASES : [];
const CONVERSATIONS = (window.CONVERSATIONS && Array.isArray(window.CONVERSATIONS)) ? window.CONVERSATIONS : [];
const EXAMPLES = (window.EXAMPLES && typeof window.EXAMPLES === "object") ? window.EXAMPLES : {};
function exampleFor(word) { return (word && EXAMPLES[word.d]) ? EXAMPLES[word.d] : []; }
let convMode = false;
let activeConv = null;
let convState = null;
const CONV_DONE_KEY = "de-conv-done-v1";
const WRITING_KEY = "de-writing-v1";
const PLACEMENT_KEY = "de-placement-v1";
const CONV_BANDS = ["a1", "a2", "b1", "b2", "c1"];
function convLevelLabel(lv) { return String(lv || "").toUpperCase(); }
function loadConvDone() {
  try {
    const o = JSON.parse(localStorage.getItem(CONV_DONE_KEY) || "{}");
    return (o && typeof o === "object") ? o : {};
  } catch (e) { return {}; }
}
function saveConvDone(o) {
  try { localStorage.setItem(CONV_DONE_KEY, JSON.stringify(o)); } catch (e) {}
}
function loadWriting() {
  try {
    const o = JSON.parse(localStorage.getItem(WRITING_KEY) || "{}");
    return { attempts: o.attempts || 0, correct: o.correct || 0 };
  } catch (e) { return { attempts: 0, correct: 0 }; }
}
function saveWriting(o) {
  try { localStorage.setItem(WRITING_KEY, JSON.stringify(o)); } catch (e) {}
}
function convKey(sp, text) { return "conv:" + sp + ":" + text; }
function playConvLine(text, sp, btn, rate, onDone) {
  const key = convKey(sp, text);
  if (!audioFileFor(key)) return speakWithVoice(text, btn, rate || 1);
  return playAudioFile(key, btn, () => speakWithVoice(text, btn, rate || 1), rate || 1, null, onDone);
}
function convAudioButton(text, sp, label) {
  return audioButton(text, label, "", " data-conv-sp=\"" + escapeHtml(sp) + "\"");
}
let grammarMode = false;
let activeGrammar = null;
let storyMode = false;
let activeStory = null;
let levelCatsMode = false;
const POS_COLORS = { noun: "#2563eb", verb: "#dc2626", adj: "#16a34a", adv: "#ea580c", prep: "#7c3aed", pron: "#0891b2", art: "#64748b" };
function posLabel(pos) {
  const map = { noun: "posNoun", verb: "posVerb", adj: "posAdj", adv: "posAdv", prep: "posPrep", pron: "posPron", art: "posArt" };
  return t(map[pos] || "posNoun");
}
function isFaText(txt) { return /[\u0600-\u06FF]/.test(txt || ""); }
const CASUAL_CAT_FA = { greet: "سلام و احوال‌پرسی خودمونی", opinion: "موافقت و مخالفت", money: "پول و خرید", food: "غذا و رستوران", party: "بیرون رفتن و مهمونی", dating: "دوستیابی و قرار", swear: "فحش و عصبانیت", phone: "تلفن و اینترنت", adult: "بزرگسالان ۱۸+", admin: "اداره، خیلی خودمونی", doctor: "دکتر، خیلی خودمونی", work: "کار، خیلی خودمونی", transport: "حمل‌ونقل، خیلی خودمونی" };
const CASUAL_CAT_EN = { greet: "Casual greetings", opinion: "Agreeing & disagreeing", money: "Money & shopping", food: "Food & restaurants", party: "Going out & parties", dating: "Dating & flirting", swear: "Swearing & anger", phone: "Phone & internet", adult: "Adults 18+", admin: "Bureaucracy, super casual", doctor: "Doctor, super casual", work: "Work, super casual", transport: "Transport, super casual" };
function casualCatLabel(id) { return settings.lang === "en" ? (CASUAL_CAT_EN[id] || id) : (CASUAL_CAT_FA[id] || id); }
const CASUAL_ICONS = { greet: "smile", opinion: "message", money: "cart", food: "utensils", party: "music", dating: "heart", swear: "zap", phone: "phone", adult: "flame", admin: "building", doctor: "pill", work: "briefcase", transport: "truck" };
function casualIcon(id) { return CASUAL_ICONS[id] || "chat"; }
function sentChipLabel(cat) {
  if (CASUAL_CAT_FA[cat]) return casualCatLabel(cat);
  return sentenceCatLabel(cat);
}


function flashPool(sel) {
  if (Array.isArray(sel)) {
    const w = [];
    sel.forEach(n => { const l = LEVELS.find(x => x.number === n); if (l) l.words.forEach(x => w.push(x)); });
    return w;
  }
  if (sel === "review") return learnedWords();
  if (sel === "all") {
    const w = [];
    LEVELS.forEach(l => l.words.forEach(x => w.push(x)));
    return w;
  }
  if (sel === "current") {
    if (sentenceMode) return LEVELS[0].words.slice();
    return (activeLevel && activeLevel.words.length) ? activeLevel.words.slice() : LEVELS[0].words.slice();
  }
  const l = LEVELS.find(x => x.number === parseInt(sel, 10));
  return l ? l.words.slice() : [];
}
function poolSelectHtml(id) {
  return `<div class="pool-chip-row" id="${id}" role="group" aria-label="${escapeHtml(t("poolLabel"))}">
    <button type="button" class="picker-chip active" data-pool="current">${t("poolCurrent")}</button>
    ${LEVELS.map(l => `<button type="button" class="picker-chip" data-pool="${l.number}">${num(l.number)}</button>`).join("")}
    <button type="button" class="picker-chip" data-pool="review">${t("poolReview")}</button>
    <button type="button" class="picker-chip" data-pool="all">${t("poolAll")}</button>
  </div>`;
}
function poolSelection(id) {
  const wrap = $(id);
  if (!wrap) return "current";
  const act = Array.from(wrap.querySelectorAll(".picker-chip.active"));
  const nums = act.filter(b => /^\d+$/.test(b.getAttribute("data-pool"))).map(b => parseInt(b.getAttribute("data-pool"), 10));
  if (nums.length > 0) return nums;
  const mode = act.length ? act[0].getAttribute("data-pool") : "current";
  return mode;
}
function initPoolChips(id, onChange) {
  const wrap = $(id);
  if (!wrap) return;
  wrap.querySelectorAll(".picker-chip").forEach(b => {
    b.addEventListener("click", () => {
      const v = b.getAttribute("data-pool");
      if (/^\d+$/.test(v)) {
        wrap.querySelectorAll(".picker-chip[data-pool=current], .picker-chip[data-pool=review], .picker-chip[data-pool=all]").forEach(c => c.classList.remove("active"));
        b.classList.toggle("active");
        if (wrap.querySelectorAll(".picker-chip.active").length === 0) {
          const cur = wrap.querySelector(".picker-chip[data-pool=current]");
          if (cur) cur.classList.add("active");
        }
      } else {
        wrap.querySelectorAll(".picker-chip").forEach(c => c.classList.remove("active"));
        b.classList.add("active");
      }
      if (typeof onChange === "function") onChange();
    });
  });
}
function flashCatOf(w) { return (w && w.c) ? String(w.c) : ""; }
function flashCatsOf(words) {
  const counts = new Map();
  (words || []).forEach(w => {
    const cat = flashCatOf(w);
    counts.set(cat, (counts.get(cat) || 0) + 1);
  });
  return Array.from(counts.entries())
    .map(([cat, count]) => ({ cat, count }))
    .sort((a, b) => flashCatLabel(a.cat).localeCompare(flashCatLabel(b.cat), LOCALE()));
}
function flashCatLabel(cat) { return cat ? categoryLabel(cat) : t("flashCatOther"); }
function flashCatPool(words, sel) {
  return (words || []).filter(w => sel.has(flashCatOf(w)));
}
function renderFlashCatPicker(wrap, words, sel, onChange) {
  if (!wrap) return;
  const cats = flashCatsOf(words);
  wrap.innerHTML = "";
  wrap.classList.add("flash-cat-picker");
  if (cats.length === 0) {
    const empty = document.createElement("div");
    empty.className = "flash-cat-msg flash-cat-empty";
    empty.textContent = t("flashCatEmptyPool");
    wrap.appendChild(empty);
    if (typeof onChange === "function") onChange(sel, cats);
    return;
  }
  const actions = document.createElement("div");
  actions.className = "flash-cat-actions";
  const summary = document.createElement("div");
  summary.className = "flash-cat-summary";
  summary.setAttribute("aria-live", "polite");
  const msg = document.createElement("div");
  msg.className = "flash-cat-msg";
  msg.setAttribute("aria-live", "polite");
  const grid = document.createElement("div");
  grid.className = "flash-cat-grid";
  grid.setAttribute("role", "group");
  grid.setAttribute("aria-label", t("flashCatsLabel"));
  const sync = () => {
    let wordCount = 0;
    cats.forEach(({ cat, count }) => { if (sel.has(cat)) wordCount += count; });
    grid.querySelectorAll(".flash-cat-chip").forEach(chip => {
      const on = sel.has(chip.getAttribute("data-cat"));
      chip.classList.toggle("active", on);
      chip.setAttribute("aria-pressed", on ? "true" : "false");
    });
    summary.textContent = t("flashCatSummary", { a: num(sel.size), b: num(cats.length), w: num(wordCount) });
    msg.textContent = sel.size === 0 ? t("flashCatNone") : "";
    msg.hidden = sel.size !== 0;
    if (typeof onChange === "function") onChange(sel, cats);
  };
  const mkAction = (label, fn) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "flash-cat-action";
    b.textContent = label;
    b.addEventListener("click", () => { fn(); sync(); });
    actions.appendChild(b);
    return b;
  };
  mkAction(t("flashCatSelectAll"), () => cats.forEach(({ cat }) => sel.add(cat)));
  mkAction(t("flashCatClear"), () => sel.clear());
  cats.forEach(({ cat, count }) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "picker-chip flash-cat-chip";
    chip.setAttribute("data-cat", cat);
    chip.innerHTML = icon(categoryIcon(cat), "cat-icon") + `<span class="flash-cat-name">${escapeHtml(flashCatLabel(cat))}</span><span class="flash-cat-count">${num(count)}</span>`;
    chip.addEventListener("click", () => {
      if (sel.has(cat)) sel.delete(cat);
      else sel.add(cat);
      sync();
    });
    grid.appendChild(chip);
  });
  wrap.appendChild(actions);
  wrap.appendChild(grid);
  wrap.appendChild(summary);
  wrap.appendChild(msg);
  sync();
}

let flash = null;
let flashCatSel = new Set();
let flashCatAll = true;
function syncFlashStartBtn(sel, cats) {
  flashCatAll = cats.length > 0 && sel.size === cats.length;
  const btn = $("flashStartBtn");
  if (btn) btn.disabled = sel.size === 0 || cats.length === 0;
}
function refreshFlashCats() {
  const words = flashPool(poolSelection("flashPoolSel"));
  const cats = flashCatsOf(words);
  if (flashCatAll) {
    flashCatSel = new Set(cats.map(x => x.cat));
  } else {
    const available = new Set(cats.map(x => x.cat));
    flashCatSel = new Set(Array.from(flashCatSel).filter(cat => available.has(cat)));
  }
  renderFlashCatPicker($("flashCatPicker"), words, flashCatSel, syncFlashStartBtn);
}
function openFlashcards() {
  navPush("flashcards", navHide("flashOverlay"));
  syncNavCurrent("flashcards");
  const body = $("flashBody");
  body.innerHTML = `
    <div class="practice-setup">
      <label class="practice-label">${t("poolLabel")}</label>
      ${poolSelectHtml("flashPoolSel")}
      <label class="practice-label">${t("flashCatsLabel")}</label>
      <div class="flash-cat-hint">${t("flashCatsHint")}</div>
      <div id="flashCatPicker"></div>
      ${lessonEntryButtonHtml("flashLessonBtn")}<button class="quiz-btn" type="button" id="flashStartBtn">${t("flashCatStart")}</button>
    </div>
    <div id="flashCard" hidden></div>
  `;
  flashCatAll = true;
  flashCatSel = new Set();
  $("flashStartBtn").addEventListener("click", startFlashcards);
  const flb = $("flashLessonBtn"); if (flb) flb.addEventListener("click", () => openLessonSection("flash"));
  initPoolChips("flashPoolSel", refreshFlashCats);
  refreshFlashCats();
  recordLastView("flash");
  $("flashOverlay").hidden = false;
  closeSidebar();
}
function beginFlashcards(pool, restart) {
  const setup = document.querySelector("#flashBody .practice-setup");
  const words = shuffle((pool || []).slice()).slice(0, settings.practiceCount || 20);
  if (words.length === 0) {
    if (setup) setup.style.display = "";
    const card = $("flashCard");
    card.hidden = false;
    card.innerHTML = `<div class="practice-done"><div class="practice-done-title">${t("reviewEmptyTitle")}</div><div>${t("reviewEmptySub")}</div></div>`;
    return false;
  }
  if (setup) setup.style.display = "none";
  flash = { words, index: 0, known: 0, flipped: false, restart: restart || openFlashcards };
  renderFlashCard();
  return true;
}
function startFlashcards() {
  const base = flashPool(poolSelection("flashPoolSel"));
  if (flashCatSel.size === 0) {
    refreshFlashCats();
    const card = $("flashCard");
    if (card && base.length > 0) card.hidden = true;
    return;
  }
  beginFlashcards(flashCatPool(base, flashCatSel), openFlashcards);
}
let levelFlashCatSel = new Set();
function openLevelFlashcards(levelNumber, keepSelection) {
  const n = levelNumber || (activeLevel ? activeLevel.number : 0);
  const level = LEVELS.find(l => l.number === n);
  if (!level || level.number <= 0) return;
  navPush("flashcards", navHide("flashOverlay"));
  if (!keepSelection) levelFlashCatSel = new Set();
  const body = $("flashBody");
  body.innerHTML = `
    <div class="practice-setup">
      <div class="flash-setup-title">${escapeHtml(levelTitle(level))} — ${escapeHtml(t("levelFlashBtn"))}</div>
      <label class="practice-label">${t("flashCatsLabel")}</label>
      <div class="flash-cat-hint">${t("flashCatsHint")}</div>
      <div id="levelFlashCatPicker"></div>
      <button class="quiz-btn" type="button" id="levelFlashStartBtn">${t("flashCatStart")}</button>
    </div>
    <div id="flashCard" hidden></div>
  `;
  const startBtn = $("levelFlashStartBtn");
  renderFlashCatPicker($("levelFlashCatPicker"), level.words, levelFlashCatSel, (sel, cats) => {
    startBtn.disabled = sel.size === 0 || cats.length === 0;
  });
  startBtn.addEventListener("click", () => {
    if (levelFlashCatSel.size === 0) {
      renderFlashCatPicker($("levelFlashCatPicker"), level.words, levelFlashCatSel, (sel, cats) => {
        startBtn.disabled = sel.size === 0 || cats.length === 0;
      });
      return;
    }
    beginFlashcards(flashCatPool(level.words, levelFlashCatSel), () => openLevelFlashcards(level.number, true));
  });
  $("flashOverlay").hidden = false;
  closeSidebar();
}
function renderFlashCard() {
  const w = flash.words[flash.index];
  const card = $("flashCard");
  card.hidden = false;
  card.innerHTML = `
    <div class="flash-progress">${t("flashProgress", { a: num(flash.index + 1), b: num(flash.words.length), c: num(flash.known) })}</div>
    <div class="flash-card" id="flashFlip">
      <div class="flash-face flash-front">
        <div class="flash-word" dir="ltr">${escapeHtml(wordDisplay(w))}</div>
        ${w.a ? `<div class="flash-art">${escapeHtml(w.a)}</div>` : ""}
        <div class="flash-tap">${t("flashTap")}</div>
      </div>
      <div class="flash-face flash-back">
        <div class="flash-word" dir="ltr">${escapeHtml(wordDisplay(w))}</div>
        ${settings.lang === "en" ? `<div class="flash-en" dir="ltr">${escapeHtml(w.e)}</div>` : `<div class="flash-fa">${escapeHtml(w.f)}</div><div class="flash-en" dir="ltr">${escapeHtml(w.e)}</div>`}
        <div class="flash-fp">${w.fp && settings.lang !== "en" ? t("fpLabel") + ": " + escapeHtml(w.fp) : ""}${w.i ? ` <span dir="ltr">${escapeHtml(w.i)}</span>` : ""}</div>
      </div>
    </div>
    <div class="flash-audio">${audioButton(w.d, undefined, w.a)}</div>
    <div class="flash-grade-title">${t("reviewGrade")}</div>
    <div class="flash-actions flash-grade-actions">
      <button class="flash-grade" type="button" data-grade="1">${t("again")}</button>
      <button class="flash-grade" type="button" data-grade="2">${t("hard")}</button>
      <button class="flash-grade ok" type="button" data-grade="3">${t("good")}</button>
      <button class="flash-grade easy" type="button" data-grade="4">${t("easy")}</button>
    </div>
    <div class="flash-actions flash-known-row">
      <button class="flash-known-btn" type="button" id="flashKnownBtn"><span aria-hidden="true">${svgIcon("check")}</span> ${t("markKnown")}</button>
    </div>
  `;
  $("flashFlip").addEventListener("click", () => {
    flash.flipped = !flash.flipped;
    $("flashFlip").classList.toggle("flipped", flash.flipped);
    playFeedback("flip");
    if (flash.flipped) scrollDownToFeedback($("flashFlip"), document.querySelector(".flash-grade-actions"));
  });
  card.querySelectorAll(".flash-grade").forEach(btn => {
    btn.addEventListener("click", () => flashAnswer(parseInt(btn.dataset.grade, 10) || 3));
  });
  const fkb = $("flashKnownBtn");
  if (fkb) fkb.addEventListener("click", () => flashAnswer(4));
  speakGerman(w.d, null, undefined, w.a);
}
function flashAnswer(grade) {
  playFeedback((grade === true || (parseInt(grade, 10) || 3) > 1) ? "correct" : "wrong");
  const w = flash.words[flash.index];
  const g = grade === true ? 3 : grade === false ? 1 : Math.min(4, Math.max(1, parseInt(grade, 10) || 3));
  if (g > 1) {
    if (flagged.has(w.d)) {
      flagged.delete(w.d);
      saveFlagged();
    }
    flash.known++;
    const ach = loadAchievements();
    ach.flashKnown = (ach.flashKnown || 0) + 1;
    saveAchievements(ach);
    if (!learned.has(w.d)) {
      learned.add(w.d);
      saveLearned();
      const dates = loadLearnedDates();
      dates[w.d] = fmtDate(new Date());
      saveLearnedDates(dates);
      updateReviewCount();
      if (typeof questCount === "function") {
        questCount("new");
        if (learnedTodayCount() >= (settings.dailyGoal || 10)) questCount("goal");
      }
    }
    fsrsGradeWord(w.d, g, 1);
    if (typeof questCount === "function") questCount("flash");
  } else {
    recordMistake({ source: "flash", skill: "words", key: w.d, prompt: wordDisplay(w), chosen: t("again"), correct: w.f, explanationFa: "«" + wordDisplay(w) + "» به معنای «" + w.f + "» است.", explanationEn: "«" + wordDisplay(w) + "» means «" + w.e + "».", audioKey: w.d });
    fsrsGradeWord(w.d, 1, 1);
  }
  recordActivity();
  if (flash.pathUnit && typeof pathMarkExercised === "function") pathMarkExercised(flash.pathUnit, 4, [w]);
  flash.index++;
  flash.flipped = false;
  if (flash.index >= flash.words.length) {
    const body = $("flashBody");
    body.innerHTML = `<div class="practice-done">
      <div class="practice-done-title">${t("flashDoneTitle")}</div>
      <div>${t("flashDoneLine", { a: num(flash.known), b: num(flash.words.length) })}</div>
      <button class="quiz-btn" type="button" id="flashAgainBtn">${t("flashAgain")}</button>
      <button class="quiz-close" type="button" data-close="flashOverlay">${t("close")}</button>
    </div>`;
    const restart = flash.restart || openFlashcards;
    $("flashAgainBtn").addEventListener("click", restart);
    return;
  }
  renderFlashCard();
}

function stripPunct(s) {
  return String(s).replace(/[؟?!.،؛:;,–—()«»"“”']/g, "").replace(/-/g, "").replace(/\s+/g, " ").trim();
}
function stripArticle(s) {
  return String(s).replace(/^(der|die|das)\s+/i, "");
}
function dictNorm(s) {
  return stripArticle(stripPunct(s)).toLowerCase();
}

let dict = null;
function openDictation(levelNum) {
  navPush("dictation", navHide("dictOverlay"));
  syncNavCurrent("dictation");
  const body = $("dictBody");
  body.innerHTML = `
    <div class="practice-setup">
      <label class="practice-label">${t("poolLabel")}</label>
      ${poolSelectHtml("dictPoolSel")}
      ${lessonEntryButtonHtml("dictLessonBtn")}<button class="quiz-btn" type="button" id="dictStartBtn">${t("start")}</button>
    </div>
    <div id="dictCard" hidden></div>
  `;
  $("dictStartBtn").addEventListener("click", startDictation);
  const dlb = $("dictLessonBtn"); if (dlb) dlb.addEventListener("click", () => openLessonSection("dictation"));
  initPoolChips("dictPoolSel");
  if (levelNum) {
    const sel = $("dictPoolSel");
    if (sel) sel.querySelectorAll("[data-pool]").forEach(b => b.classList.toggle("active", String(b.dataset.pool) === String(levelNum)));
  }
  recordLastView("dict");
  $("dictOverlay").hidden = false;
  closeSidebar();
}
function startDictation() {
  const setup = document.querySelector("#dictBody .practice-setup");
  if (setup) setup.style.display = "none";
  const words = shuffle(flashPool(poolSelection("dictPoolSel"))).slice(0, settings.practiceCount || 20);
  if (words.length === 0) {
    if (setup) setup.style.display = "";
    const card = $("dictCard");
    card.hidden = false;
    card.innerHTML = `<div class="practice-done"><div class="practice-done-title">${t("reviewEmptyTitle")}</div><div>${t("reviewEmptySub")}</div></div>`;
    return;
  }
  dict = { words, index: 0, correct: 0, revealed: 0, answered: false };
  renderDictCard();
}
function renderDictCard() {
  const w = dict.words[dict.index];
  const target = stripPunct(w.d);
  dict.target = target;
  dict.revealed = 0;
  dict.answered = false;
  const card = $("dictCard");
  card.hidden = false;
  card.innerHTML = `
    <div class="flash-progress">${t("dictProgress", { a: num(dict.index + 1), b: num(dict.words.length), c: num(dict.correct) })}</div>
    <div class="dict-prompt">${t("dictPrompt")}</div>
    <div class="dict-audio">${audioButton(w.d, t("replayAudio"))}</div>
    <div class="dict-hint" id="dictHint" dir="ltr">${"•".repeat(target.length)}</div>
    <input type="text" id="dictInput" class="dict-input" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" placeholder="${escapeHtml(t("dictPh"))}">
    <div class="dict-note">${t("dictNote2")}</div>
    <div class="dict-actions">
      <button class="side-btn" type="button" id="dictHintBtn">${t("dictHintBtn")}</button>
      <button class="quiz-btn" type="button" id="dictCheckBtn">${t("dictCheck")}</button>
    </div>
    <div class="dict-feedback" id="dictFeedback" hidden></div>
    <button class="quiz-next" type="button" id="dictNextBtn" hidden>${t("nextQuestion")}</button>
  `;
  $("dictHintBtn").addEventListener("click", () => {
    if (dict.answered) return;
    dict.revealed = Math.min(dict.revealed + 1, target.length);
    $("dictHint").textContent = target.slice(0, dict.revealed) + "•".repeat(Math.max(0, target.length - dict.revealed));
    const inp = $("dictInput");
    inp.value = target.slice(0, dict.revealed);
    inp.focus();
  });
  $("dictCheckBtn").addEventListener("click", checkDictation);
  $("dictInput").addEventListener("keydown", e => { if (e.key === "Enter") checkDictation(); });
  $("dictNextBtn").addEventListener("click", nextDictation);
  const dinp = $("dictInput");
  if (dinp) { dinp.focus({ preventScroll: true }); if (dinp.scrollIntoView) dinp.scrollIntoView({ block: "center" }); }
  speakGerman(w.d, null, undefined, w.a);
}
function checkDictation() {
  if (dict.answered) return;
  const w = dict.words[dict.index];
  const inp = $("dictInput");
  const rawTyped = (inp && inp.value) || "";
  const typed = dictNorm(rawTyped);
  const ok = typed === dictNorm(dict.target);
  playFeedback(ok ? "correct" : "wrong");
  dict.answered = true;
  if (ok) {
    dict.correct++;
    const ach = loadAchievements();
    ach.dictCorrect = (ach.dictCorrect || 0) + 1;
    saveAchievements(ach);
  } else {
    recordMistake({ source: "dictation", skill: "listening", key: w.d, prompt: t("dictPrompt") + " — " + w.f, chosen: rawTyped, correct: wordDisplay(w), explanationFa: "کلمه درست «" + wordDisplay(w) + "» به معنای «" + w.f + "» است.", explanationEn: "The correct word is «" + wordDisplay(w) + "», meaning «" + w.e + "».", audioKey: w.d });
  }
  const fb = $("dictFeedback");
  fb.hidden = false;
  fb.className = "dict-feedback " + (ok ? "ok" : "bad");
  let meanLine = settings.lang === "en"
    ? t("meaningLabel") + ": «" + escapeHtml(w.e) + "»" + (w.f ? " (Persian: «" + escapeHtml(w.f) + "»)" : "") + " — " + t("wordType") + ": " + escapeHtml(typeLabel(w.t)) + (w.i ? " — IPA: " + escapeHtml(w.i) : "")
    : t("meaningLabel") + ": «" + escapeHtml(w.f) + "» (" + escapeHtml(w.e) + ") — " + t("wordType") + ": " + escapeHtml(typeLabel(w.t)) + "، " + t("fpLabel") + ": " + escapeHtml(w.fp || "");
  if (w.senses && w.senses.length) meanLine += " — " + t("sensesTitle") + ": " + w.senses.map(s => "«" + escapeHtml(settings.lang === "en" ? s.g : s.f) + "»").join("، ");
  fb.innerHTML = ok
    ? t("dictCorrectFull") + "<div class=\"dict-feedback-word\" dir=\"ltr\">" + escapeHtml(wordDisplay(w)) + "</div><div class=\"dict-feedback-line\">" + meanLine + "</div>"
    : t("fbWrong") + "<div class=\"dict-feedback-line\">" + t("yourAnswer") + " «" + escapeHtml(rawTyped || "—") + "»</div><div class=\"dict-feedback-word\" dir=\"ltr\">" + escapeHtml(wordDisplay(w)) + "</div><div class=\"dict-feedback-line\">" + t("correctAnswer") + " «" + escapeHtml(wordDisplay(w)) + "» — " + meanLine + "</div>";
  const next = $("dictNextBtn");
  next.hidden = false;
  scrollDownToFeedback(fb, next);
  next.textContent = dict.index === dict.words.length - 1 ? t("seeResult") : t("nextQuestion");
  if (learned.has(w.d)) srsUpdate(w.d, ok);
  if (dict.pathUnit && typeof pathMarkExercised === "function") pathMarkExercised(dict.pathUnit, dict.pathSlot || 5, [w]);
  if (ok && typeof questCount === "function") questCount("dict");
}
function nextDictation() {
  dict.index++;
  if (dict.index >= dict.words.length) {
    recordActivity();
    const body = $("dictBody");
    body.innerHTML = `<div class="practice-done">
      <div class="practice-done-title">${t("dictDoneTitle")}</div>
      <div>${t("dictDoneLine", { a: num(dict.correct), b: num(dict.words.length) })}</div>
      <button class="quiz-btn" type="button" id="dictAgainBtn">${t("flashAgain")}</button>
      <button class="quiz-close" type="button" data-close="dictOverlay">${t("close")}</button>
    </div>`;
    const dictPathUnit = dict.pathUnit;
    $("dictAgainBtn").addEventListener("click", dictPathUnit ? function () { openPathDictation(dictPathUnit); } : openDictation);
    return;
  }
  renderDictCard();
  scrollDownToFeedback($("dictCard"), null, true);
}

function openStats() {
  navPush("stats", navHide("statsOverlay"));
  syncNavCurrent("stats");
  const body = $("statsBody");
  const stats = loadQuizStats();
  const totalWords = LEVELS.reduce((s, l) => s + l.words.length, 0);
  recordLastView("stats");
  const todayCount = learnedTodayCount();
  const goal = settings.dailyGoal || 10;
  const goalPct = Math.min(100, Math.round((todayCount / goal) * 100));
  let rows = "";
  LEVELS.forEach(l => {
    const learnedInLevel = l.words.filter(w => learned.has(w.d)).length;
    const pct = l.words.length ? Math.round((learnedInLevel / l.words.length) * 100) : 0;
    const st = stats["level-" + l.number] || { best: 0, attempts: 0, total: 0 };
    rows += `
    <div class="stat-row">
      <div class="stat-row-head">
        <span>${escapeHtml(levelTitle(l))}</span>
        <span>${t("statWordsOf", { a: num(learnedInLevel), b: num(l.words.length) })} (${pctText(pct)})</span>
      </div>
      <div class="stat-bar"><div class="stat-fill" style="width: ${pct}%"></div></div>
      <div class="stat-sub">${st.attempts ? t("statBestLine", { b: num(st.best), t: num(st.total || 20), a: num(st.attempts) }) : t("noQuizYet")}</div>
    </div>`;
  });
  const reviewStats = stats["review"] || { best: 0, attempts: 0 };
  body.innerHTML = `
    <div class="stat-summary">
      <div class="stat-box"><div class="stat-num">${num(learned.size)}</div><div class="stat-cap">${t("statWordsOf", { a: num(learned.size), b: num(totalWords) })}</div></div>
      <div class="stat-box"><div class="stat-num">${num(getStreak())}</div><div class="stat-cap">${t("statStreakDays")}</div></div>
      <div class="stat-box"><div class="stat-num">${t("todayGoalOf", { a: num(todayCount), g: num(goal) })}</div><div class="stat-cap">${t("todayGoal")}</div></div>
    </div>
    <div class="stat-bar"><div class="stat-fill" style="width: ${goalPct}%"></div></div>
    ${rows}
    <div class="stat-row">
      <div class="stat-row-head"><span>${t("reviewQuizBtn")}</span><span>${reviewStats.attempts ? t("statReviewLine", { b: num(reviewStats.best), a: num(reviewStats.attempts) }) : t("noReviewQuizYet")}</span></div>
    </div>
  `;
  $("statsOverlay").hidden = false;
  closeSidebar();
}

let calYear = null;
let calMonth = null;
let calJYear = null;
let calJMonth = null;
let jalaliFmt = null;
function jalaliParts(date) {
  try {
    if (!jalaliFmt) jalaliFmt = new Intl.DateTimeFormat("fa-IR-u-ca-persian-nu-latn", { year: "numeric", month: "numeric", day: "numeric" });
    const p = { y: 0, m: 0, d: 0 };
    jalaliFmt.formatToParts(date).forEach(x => { if (x.type === "year") p.y = parseInt(x.value, 10); if (x.type === "month") p.m = parseInt(x.value, 10); if (x.type === "day") p.d = parseInt(x.value, 10); });
    if (!p.y || !p.m || !p.d) return null;
    return p;
  } catch (e) { return null; }
}
function jalaliToGregorian(y, m, d) {
  let g = new Date(Date.UTC(y + 621, 2, 21, 12, 0, 0));
  for (let i = 0; i < 12; i++) {
    const p = jalaliParts(g);
    if (!p) return null;
    if (p.y === y && p.m === m && p.d === d) return g;
    let delta = (y - p.y) * 365 + (m - p.m) * 30 + (d - p.d);
    if (delta === 0) delta = (y > p.y || (y === p.y && (m > p.m || (m === p.m && d > p.d)))) ? 1 : -1;
    g = new Date(g.getTime() + delta * 86400000);
  }
  const p = jalaliParts(g);
  if (!p || p.y !== y || p.m !== m || p.d !== d) return null;
  return g;
}
function jalaliMonthLength(y, m) {
  const first = jalaliToGregorian(y, m, 1);
  const next = (m === 12) ? jalaliToGregorian(y + 1, 1, 1) : jalaliToGregorian(y, m + 1, 1);
  if (!first || !next) return 0;
  return Math.round((next.getTime() - first.getTime()) / 86400000);
}
function openCalendar() {
  navPush("calendar", navHide("calOverlay"));
  syncNavCurrent("calendar");
  const now = new Date();
  calYear = now.getFullYear();
  calMonth = now.getMonth();
  const jp = jalaliParts(now);
  if (jp) { calJYear = jp.y; calJMonth = jp.m; }
  renderCalendar();
  $("calOverlay").hidden = false;
}
function renderCalendar() {
  const body = $("calBody");
  const activity = new Set(getActivity());
  const repair = (typeof freezeRepairInfo === "function") ? freezeRepairInfo() : null;
  const todayStr = fmtDate(new Date());
  let jalaliOk = false;
  let first = null;
  let daysInMonth = 0;
  if (settings.lang !== "en" && calJYear && calJMonth) {
    first = jalaliToGregorian(calJYear, calJMonth, 1);
    daysInMonth = first ? jalaliMonthLength(calJYear, calJMonth) : 0;
    jalaliOk = !!(first && daysInMonth > 0);
  }
  if (!jalaliOk) {
    first = new Date(calYear, calMonth, 1);
    daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  }
  const startWeekday = (first.getDay() + 1) % 7;
  const monthName = first.toLocaleDateString(LOCALE(), { month: "long", year: "numeric" });
  let activeThisMonth = 0;
  if (jalaliOk) {
    activity.forEach(d => {
      const p = jalaliParts(new Date(d + "T12:00:00"));
      if (p && p.y === calJYear && p.m === calJMonth) activeThisMonth++;
    });
  } else {
    const prefix = calYear + "-" + String(calMonth + 1).padStart(2, "0");
    activeThisMonth = Array.from(activity).filter(d => d.indexOf(prefix) === 0).length;
  }
  const calDayStr = (d) => {
    if (jalaliOk) {
      const g = jalaliToGregorian(calJYear, calJMonth, d);
      return g ? fmtDate(g) : "";
    }
    return calYear + "-" + String(calMonth + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0");
  };
  let cells = "";
  const WEEKDAYS = settings.lang === "en"
    ? [["Sat", "Saturday"], ["Sun", "Sunday"], ["Mon", "Monday"], ["Tue", "Tuesday"], ["Wed", "Wednesday"], ["Thu", "Thursday"], ["Fri", "Friday"]]
    : [["شن", "شنبه"], ["یک", "یکشنبه"], ["دو", "دوشنبه"], ["سه", "سه‌شنبه"], ["چه", "چهارشنبه"], ["پنج", "پنجشنبه"], ["جم", "جمعه"]];
  WEEKDAYS.forEach(h => { cells += `<div class="cal-head" title="${h[1]}">${h[0]}</div>`; });
  for (let i = 0; i < startWeekday; i++) cells += `<div class="cal-day empty"></div>`;
  for (let d = 1; d <= daysInMonth; d++) {
    const ds = calDayStr(d);
    const active = ds !== "" && activity.has(ds);
    const isToday = ds !== "" && ds === todayStr;
    cells += `<div class="cal-day${active ? " active" : ""}${isToday ? " today" : ""}">${d.toLocaleString(LOCALE())}</div>`;
  }
  let freezeHtml = "";
  if (repair) {
    const gems = loadGemsSafe();
    freezeHtml = `<div class="cal-freeze"><span>${t("freeze")}: ${num(gems.freezes)}</span></div>`;
    if (repair.canRepair) {
      freezeHtml += `<div class="profile-xp-row"><button class="quiz-btn profile-freeze-btn" type="button" id="calRepairBtn">${t("freezeRepair")}</button><span class="stat-sub">${repair.fillable < repair.missed ? t("freezeRepairPartial", { a: num(repair.missed), b: num(repair.fillable) }) : t("freezeRepairHint")}</span></div>`;
    } else if (repair.reason === "noFreeze" && repair.missed > 0) {
      freezeHtml += `<div class="stat-sub">${t("freezeRepairNoFreeze")}</div>`;
    } else if (repair.reason === "tooOld") {
      freezeHtml += `<div class="stat-sub">${t("freezeRepairTooOld")}</div>`;
    }
    freezeHtml += `<div class="profile-xp-msg" id="calFreezeMsg" hidden></div>`;
  }
  body.innerHTML = `
    <div class="cal-streak">${t("calStreak", { n: num(getStreak()) })}</div>
    <div class="cal-sub">${t("calActiveMonth", { n: num(activeThisMonth) })}</div>
    <div class="cal-nav">
      <button type="button" id="calPrevBtn">${t("calPrev")}</button>
      <strong>${monthName}</strong>
      <button type="button" id="calNextBtn">${t("calNext")}</button>
    </div>
    <div class="cal-grid">${cells}</div>
    <div class="cal-legend"><span class="cal-dot"></span> ${t("calActiveDay")}</div>
    ${freezeHtml}
  `;
  $("calPrevBtn").addEventListener("click", () => {
    if (jalaliOk) {
      calJMonth--;
      if (calJMonth < 1) { calJMonth = 12; calJYear--; }
    } else {
      calMonth--;
      if (calMonth < 0) { calMonth = 11; calYear--; }
    }
    renderCalendar();
  });
  $("calNextBtn").addEventListener("click", () => {
    if (jalaliOk) {
      calJMonth++;
      if (calJMonth > 12) { calJMonth = 1; calJYear++; }
    } else {
      calMonth++;
      if (calMonth > 11) { calMonth = 0; calYear++; }
    }
    renderCalendar();
  });
  const crb = $("calRepairBtn");
  if (crb && typeof repairStreakWithFreeze === "function") crb.addEventListener("click", () => {
    const r = repairStreakWithFreeze();
    if (r.ok) {
      renderCalendar();
      const msg = $("calFreezeMsg");
      if (msg) {
        msg.hidden = false;
        msg.textContent = t("freezeRepairDone", { a: num(r.cost), b: num(r.streak) });
      }
    } else {
      const msg = $("calFreezeMsg");
      if (msg) {
        msg.hidden = false;
        msg.textContent = r.reason === "noFreeze" ? t("freezeRepairNoFreeze") : (r.reason === "tooOld" ? t("freezeRepairTooOld") : t("freezeRepairHint"));
      }
    }
  });
}
function updateStreakBadge() {
  const badge = $("streakBadge");
  if (!badge) return;
  const s = getStreak();
  if (s > 0) {
    badge.hidden = false;
    badge.textContent = s.toLocaleString(LOCALE());
  } else {
    badge.hidden = true;
  }
}

function buildSentenceMenu() {
  const menu = $("sentMenu");
  if (!menu) return;
  menu.innerHTML = "";
  const b = document.createElement("button");
  b.type = "button";
  b.className = "cat-menu-btn";
  b.innerHTML = icon("chat") + `<span>${escapeHtml(t("sentences"))}</span><span class="cat-count">${SENTENCES.length.toLocaleString(LOCALE())}</span>`;
  b.addEventListener("click", openSentencePicker);
  menu.appendChild(b);
}
function showSentences(cat) {
  syncNavCurrent("dailylife");
  navPush("sentences:" + cat, navCurrentRestore());
  resetViewState();
  closeQuiz();
  todayMode = false;
  convMode = false;
  sentenceMode = true;
  reviewMode = false;
  categoryMode = false;
  grammarMode = false;
  storyMode = false;
  activeCategory = "all";
  query = "";
  $("searchInput").value = "";
  const list = cat === "all" ? SENTENCES.slice() : SENTENCES.filter(s => s.c === cat);
  activeLevel = {
    number: 0,
    title: cat === "all" ? t("sentences") : sentenceCatLabel(cat),
    subtitle: t("sentencesCount", { n: num(list.length) }),
    color: "gray",
    words: list
  };
  document.querySelectorAll(".level-tile").forEach(t => t.classList.remove("active"));
  const qb = $("levelQuizBtn");
  if (qb) qb.style.display = "none";
  buildChips();
  applyFilters();
  closeSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function buildCasualMenu() {
  const menu = $("casualMenu");
  if (!menu) return;
  menu.innerHTML = "";
  const b = document.createElement("button");
  b.type = "button";
  b.className = "cat-menu-btn";
  b.innerHTML = icon("message") + `<span>${escapeHtml(t("casualSentences"))}</span><span class="cat-count">${CASUAL_SENTENCES.length.toLocaleString(LOCALE())}</span>`;
  b.addEventListener("click", openCasualPicker);
  menu.appendChild(b);
}
function openCasualPicker() {
  openPicker(t("pickerCasualTitle"));
  syncNavCurrent("dailylife");
  const body = $("pickerBody");
  const counts = new Map();
  CASUAL_SENTENCES.forEach(s => counts.set(s.c, (counts.get(s.c) || 0) + 1));
  const cats = Array.from(counts.keys()).sort((a, b) => casualCatLabel(a).localeCompare(casualCatLabel(b), LOCALE()));
  const list = document.createElement("div");
  list.className = "picker-list";
  list.appendChild(pickerOption(t("allCasual"), t("wordsCount", { n: num(CASUAL_SENTENCES.length) }), () => showCasualSentences("all"), "chat"));
  cats.forEach(cat => {
    list.appendChild(pickerOption(casualCatLabel(cat), t("wordsCount", { n: num(counts.get(cat)) }), () => showCasualSentences(cat), casualIcon(cat)));
  });
  body.appendChild(list);
}
function showCasualSentences(cat) {
  syncNavCurrent("dailylife");
  navPush("casual:" + cat, navCurrentRestore());
  resetViewState();
  closeQuiz();
  todayMode = false;
  sentenceMode = true;
  reviewMode = false;
  categoryMode = false;
  grammarMode = false;
  storyMode = false;
  activeCategory = "all";
  query = "";
  $("searchInput").value = "";
  const list = cat === "all" ? CASUAL_SENTENCES.slice() : CASUAL_SENTENCES.filter(s => s.c === cat);
  activeLevel = {
    number: 0,
    title: cat === "all" ? t("casualSentences") : casualCatLabel(cat),
    subtitle: t("sentencesCount", { n: num(list.length) }),
    color: "gray",
    words: list
  };
  document.querySelectorAll(".level-tile").forEach(t => t.classList.remove("active"));
  const qb = $("levelQuizBtn");
  if (qb) qb.style.display = "none";
  buildChips();
  applyFilters();
  closeSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openHelp() {
  navPush("help", navHide("helpOverlay"));
  syncNavCurrent("help");
  const help = document.querySelector("#helpOverlay .help-body");
  if (help) {
    help.innerHTML = t("helpHtml") + (typeof TOUR2_helpHtml === "function" ? TOUR2_helpHtml(settings.lang === "en" ? "en" : "fa") : "");
    const tb = document.createElement("button");
    tb.type = "button";
    tb.className = "quiz-btn";
    tb.textContent = t("tourTitle");
    tb.addEventListener("click", () => { $("helpOverlay").hidden = true; startTour(); });
    help.appendChild(tb);
  }
  $("helpOverlay").hidden = false;
  recordLastView("help");
  closeSidebar();
}

const PROFILE_KEY = "de-profile-v1";
const ACH_KEY = "de-achievements-v1";
const AVATAR_COLORS = ["#7c3aed", "#4f46e5", "#0e7490", "#15803d", "#c2410c", "#db2777", "#a16207", "#64748b"];
const PROFILE_BANNERS = ["", "radial-gradient(circle at 85% 15%, rgba(255, 255, 255, 0.30), transparent 45%), linear-gradient(120deg, #3a4c64, #446b5a)", "repeating-linear-gradient(115deg, rgba(255, 255, 255, 0.10) 0 2px, transparent 2px 18px), linear-gradient(120deg, #583987, #774cc1 55%, #b54074)", "radial-gradient(circle at 12% 20%, rgba(255, 255, 255, 0.32), transparent 42%), linear-gradient(120deg, #793939, #9c5c2c 60%, #c68d2e)", "repeating-linear-gradient(35deg, rgba(255, 255, 255, 0.10) 0 2px, transparent 2px 20px), linear-gradient(120deg, #30736e, #2a9db0 60%, #3092be)", "radial-gradient(circle at 80% 85%, rgba(255, 255, 255, 0.26), transparent 48%), linear-gradient(120deg, #3b414a, #575e67 55%, #8c9098)", "repeating-linear-gradient(160deg, rgba(255, 255, 255, 0.10) 0 2px, transparent 2px 16px), linear-gradient(120deg, #345c44, #356848 50%, #68902f)"];
const PROFILE_BANNER_STOPS = [null, ["#3a4c64", "#446b5a"], ["#583987", "#b54074"], ["#793939", "#c68d2e"], ["#30736e", "#3092be"], ["#3b414a", "#8c9098"], ["#345c44", "#68902f"]];
function profileHasBanner(p) { return !!(p && (p.bannerPhoto || (p.banner > 0 && PROFILE_BANNERS[p.banner]))); }
function profileBannerStyle(p) {
  if (p && p.bannerPhoto) return "background-image: url(" + p.bannerPhoto + ")";
  if (p && p.banner > 0 && PROFILE_BANNERS[p.banner]) return "background: " + PROFILE_BANNERS[p.banner];
  return "";
}
function profileBannerHtml(p, id) {
  if (!profileHasBanner(p)) return "";
  return `<div class="profile-banner${p.bannerPhoto ? " profile-banner-photo" : ""}"${id ? ` id="${id}"` : ""} style="${profileBannerStyle(p)}"></div>`;
}
const RANKS = [
  { min: 0, fa: "تازه‌کار", en: "Beginner" },
  { min: 100, fa: "زبان‌آموز", en: "Learner" },
  { min: 300, fa: "ماجراجو", en: "Adventurer" },
  { min: 600, fa: "حرفه‌ای", en: "Professional" },
  { min: 1000, fa: "استاد", en: "Master" },
  { min: 2000, fa: "افسانه آلمانی", en: "German Legend" }
];
function rankName(r) { return settings.lang === "en" ? r.en : r.fa; }
function loadProfile() {
  try {
    const o = JSON.parse(localStorage.getItem(PROFILE_KEY) || "{}");
    return {
      name: typeof o.name === "string" && o.name.trim() ? o.name.trim().slice(0, 30) : t("defaultName"),
      color: (typeof o.color === "number" && o.color >= 0 && o.color < AVATAR_COLORS.length) ? o.color : (AVATAR_COLORS.indexOf(o.color) !== -1 ? AVATAR_COLORS.indexOf(o.color) : 0),
      photo: typeof o.photo === "string" && o.photo.indexOf("data:image/") === 0 ? o.photo : null,
      banner: (typeof o.banner === "number" && o.banner >= 0 && o.banner < PROFILE_BANNERS.length) ? o.banner : 0,
      bannerPhoto: typeof o.bannerPhoto === "string" && o.bannerPhoto.indexOf("data:image/") === 0 ? o.bannerPhoto : null
    };
  } catch (e) { return { name: t("defaultName"), color: 0, photo: null, banner: 0, bannerPhoto: null }; }
}
function saveProfile(p) {
  try { localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); } catch (e) {}
}

const XP_KEY = "de-xp-v1";
const GEMS_KEY = "de-gems-v1";
const QUESTS_KEY = "de-quests-v1";
const BADGES_REWARDED_KEY = "de-badges-rewarded-v1";
let xpCache = null;
let gemsCache = null;
let questsCache = null;
let xpDirty = false;
let xpSaveTimer = null;
function loadXp() {
  if (xpCache) return xpCache;
  try {
    const o = JSON.parse(localStorage.getItem(XP_KEY) || "{}");
    xpCache = (o && typeof o === "object") ? o : {};
  } catch (e) { xpCache = {}; }
  if (typeof xpCache.total !== "number") xpCache.total = 0;
  if (typeof xpCache.today !== "number") xpCache.today = 0;
  if (!xpCache.byDay || typeof xpCache.byDay !== "object") xpCache.byDay = {};
  if (typeof xpCache.bestWeek !== "number") xpCache.bestWeek = 0;
  return xpCache;
}
function flushXpSave() {
  if (xpSaveTimer) { clearTimeout(xpSaveTimer); xpSaveTimer = null; }
  if (!xpDirty) return;
  xpDirty = false;
  try { localStorage.setItem(XP_KEY, JSON.stringify(xpCache || {})); } catch (e) {}
  try { localStorage.setItem(GEMS_KEY, JSON.stringify(gemsCache || {})); } catch (e) {}
  try { localStorage.setItem(QUESTS_KEY, JSON.stringify(questsCache || {})); } catch (e) {}
}
function scheduleXpSave() {
  xpDirty = true;
  if (xpSaveTimer) return;
  xpSaveTimer = setTimeout(flushXpSave, 5000);
}
const FREEZE_PRICE = 10;
const FREEZE_MAX = 2;
const FREEZE_FREE_WEEKLY = 2;
function isoWeekKey(d) {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  const week = Math.ceil(((date - yearStart) / 86400000 + 1) / 7);
  return date.getUTCFullYear() + "-W" + String(week).padStart(2, "0");
}
function grantWeeklyFreeFreezes(gems) {
  if (!gems || typeof gems !== "object") return gems;
  if (typeof gems.freezes !== "number") gems.freezes = 0;
  if (typeof gems.freeFreezeWeek !== "string") gems.freeFreezeWeek = "";
  if (typeof gems.freeFreezeGranted !== "number") gems.freeFreezeGranted = 0;
  if (typeof gems.freeFreezeLeft !== "number") gems.freeFreezeLeft = 0;
  if (typeof gems.freeFreezeGrantedDate !== "string") gems.freeFreezeGrantedDate = "";
  const week = isoWeekKey(new Date());
  if (gems.freeFreezeWeek === week) return gems;
  const grant = Math.max(0, Math.min(FREEZE_FREE_WEEKLY, FREEZE_MAX - gems.freezes));
  gems.freezes = gems.freezes + grant;
  gems.freeFreezeWeek = week;
  gems.freeFreezeGranted = grant;
  gems.freeFreezeLeft = grant;
  gems.freeFreezeGrantedDate = grant > 0 ? fmtDate(new Date()) : "";
  scheduleXpSave();
  return gems;
}
function loadGems() {
  if (gemsCache) return grantWeeklyFreeFreezes(gemsCache);
  try {
    const o = JSON.parse(localStorage.getItem(GEMS_KEY) || "{}");
    gemsCache = (o && typeof o === "object") ? o : {};
  } catch (e) { gemsCache = {}; }
  if (typeof gemsCache.balance !== "number") gemsCache.balance = 0;
  if (typeof gemsCache.freezes !== "number") gemsCache.freezes = 0;
  if (typeof gemsCache.lastFreezeUsed !== "string") gemsCache.lastFreezeUsed = "";
  grantWeeklyFreeFreezes(gemsCache);
  return gemsCache;
}
function saveGems(g) {
  gemsCache = g;
  scheduleXpSave();
}
function loadQuestState() {
  if (questsCache) {
    const today = fmtDate(new Date());
    if (questsCache.date === today) return questsCache;
  }
  try {
    const o = JSON.parse(localStorage.getItem(QUESTS_KEY) || "{}");
    questsCache = (o && typeof o === "object") ? o : {};
  } catch (e) { questsCache = {}; }
  const today = fmtDate(new Date());
  if (questsCache.date !== today) {
    questsCache = { date: today, done: [], counts: {} };
  }
  if (!Array.isArray(questsCache.done)) questsCache.done = [];
  if (!questsCache.counts || typeof questsCache.counts !== "object") questsCache.counts = {};
  return questsCache;
}
function weekXp() {
  const xp = loadXp();
  const today = fsrsDay();
  let thisWeek = 0;
  let lastWeek = 0;
  for (let i = 0; i < 7; i++) {
    const d = window.FSRS ? window.FSRS.dateStr(today - i) : "";
    thisWeek += xp.byDay[d] || 0;
  }
  for (let i = 7; i < 14; i++) {
    const d = window.FSRS ? window.FSRS.dateStr(today - i) : "";
    lastWeek += xp.byDay[d] || 0;
  }
  return { thisWeek: thisWeek, lastWeek: lastWeek, bestWeek: xp.bestWeek || 0 };
}
function awardAction(action) {
  if (!window.FSRS) return { xp: 0, gems: 0 };
  const r = window.FSRS.awardXp(action);
  if (r.xp > 0) {
    const xp = loadXp();
    const today = window.FSRS.dateStr(fsrsDay());
    xp.total += r.xp;
    xp.today = (xp.byDay[today] || 0) + r.xp;
    xp.byDay[today] = xp.today;
    const week = weekXp();
    if (week.thisWeek > xp.bestWeek) xp.bestWeek = week.thisWeek;
  }
  if (r.gems > 0) {
    const gems = loadGems();
    gems.balance += r.gems;
  }
  scheduleXpSave();
  return r;
}
function questCount(event) {
  if (!window.FSRS) return;
  const st = loadQuestState();
  const map = { review: "qReview20", new: "qNew5", conv: "qConv1", quizPerfect: "qQuizPerfect", dict: "qDict10", write: "qWrite5", story: "qStory1", flash: "qFlash10", speed: "qSpeed1", grammar: "qGrammar1", goal: "qGoal", hard: "qHard5" };
  const qid = map[event];
  if (!qid) return;
  st.counts[qid] = (st.counts[qid] || 0) + 1;
  const qs = window.FSRS.dailyQuests(st.date);
  const q = qs.find(x => x.id === qid);
  if (q && st.done.indexOf(qid) === -1 && st.counts[qid] >= q.target) {
    st.done.push(qid);
    awardAction("questComplete");
    flushXpSave();
  }
  scheduleXpSave();
}
function buyFreeze() {
  const gems = loadGems();
  if (gems.freezes >= FREEZE_MAX) return { ok: false, reason: "max" };
  if (gems.balance < FREEZE_PRICE) return { ok: false, reason: "poor" };
  gems.balance -= FREEZE_PRICE;
  gems.freezes += 1;
  scheduleXpSave();
  return { ok: true };
}
const FREEZE_REPAIR_WINDOW = 7;
function freezeRepairInfo() {
  maybeConsumeFreeze();
  const gems = loadGems();
  const arr = getActivity();
  if (!arr.length) return { missed: 0, fillable: 0, cost: 0, canRepair: false, reason: "noGap", days: [] };
  const sorted = arr.slice().sort();
  const lastDay = window.FSRS ? window.FSRS.dayNum(sorted[sorted.length - 1]) : 0;
  const today = fsrsDay();
  const missed = today - lastDay - 1;
  if (missed <= 0) return { missed: 0, fillable: 0, cost: 0, canRepair: false, reason: "noGap", days: [] };
  if (missed > FREEZE_REPAIR_WINDOW) return { missed: missed, fillable: 0, cost: 0, canRepair: false, reason: "tooOld", days: [] };
  const oldest = today - FREEZE_REPAIR_WINDOW;
  const days = [];
  for (let d = today - 1; d > lastDay && d >= oldest; d--) {
    days.push(window.FSRS ? window.FSRS.dateStr(d) : fmtDate(new Date(d * 86400000)));
  }
  const fillable = Math.min(days.length, gems.freezes || 0);
  if (fillable <= 0) return { missed: missed, fillable: 0, cost: 0, canRepair: false, reason: "noFreeze", days: days };
  return { missed: missed, fillable: fillable, cost: fillable, canRepair: true, reason: "ok", days: days.slice(0, fillable) };
}
function repairStreakWithFreeze() {
  const info = freezeRepairInfo();
  if (!info.canRepair) return { ok: false, reason: info.reason };
  const gems = loadGems();
  const arr = getActivity();
  gems.freezes = gems.freezes - info.cost;
  if (typeof gems.freeFreezeLeft === "number" && gems.freeFreezeLeft > 0) gems.freeFreezeLeft = Math.max(0, gems.freeFreezeLeft - info.cost);
  info.days.forEach(ds => { if (arr.indexOf(ds) === -1) arr.push(ds); });
  localStorage.setItem(ACTIVITY_KEY, JSON.stringify(arr));
  gems.lastFreezeUsed = fmtDate(new Date());
  if (typeof saveGems === "function") saveGems(gems);
  updateStreakBadge();
  return { ok: true, cost: info.cost, streak: getStreak() };
}
function rewardNewBadges() {
  const badges = badgeList();
  let rewarded = [];
  try { rewarded = JSON.parse(localStorage.getItem(BADGES_REWARDED_KEY) || "[]"); } catch (e) { rewarded = []; }
  if (!Array.isArray(rewarded)) rewarded = [];
  const newly = badges.filter(b => b.earned && rewarded.indexOf(b.id) === -1);
  if (!newly.length) return;
  newly.forEach(b => { rewarded.push(b.id); awardAction("badge"); });
  try { localStorage.setItem(BADGES_REWARDED_KEY, JSON.stringify(rewarded)); } catch (e) {}
}
function loadAchievements() {
  try {
    const o = JSON.parse(localStorage.getItem(ACH_KEY) || "{}");
    return {
      quizzes: o.quizzes || 0,
      correctAnswers: o.correctAnswers || 0,
      dictCorrect: o.dictCorrect || 0,
      flashKnown: o.flashKnown || 0,
      perfectQuiz: !!o.perfectQuiz,
      grammarQuizzes: o.grammarQuizzes || 0,
      grammarPerfect: !!o.grammarPerfect,
      storyQuizzes: o.storyQuizzes || 0,
      storyPerfect: !!o.storyPerfect,
      dailyQuizzes: o.dailyQuizzes || 0,
      storiesDone: Array.isArray(o.storiesDone) ? o.storiesDone : [],
      convDone: o.convDone || 0,
      convPerfect: !!o.convPerfect,
      shadowLines: o.shadowLines || 0,
      writingCorrect: o.writingCorrect || 0,
      writingAttempts: o.writingAttempts || 0,
      speedBest: o.speedBest || 0,
      prodCorrect: o.prodCorrect || 0,
      prodRounds: o.prodRounds || 0,
      placement: (o.placement && typeof o.placement === "object") ? o.placement : null
    };
  } catch (e) { return { quizzes: 0, correctAnswers: 0, dictCorrect: 0, flashKnown: 0, perfectQuiz: false, grammarQuizzes: 0, grammarPerfect: false, storyQuizzes: 0, storyPerfect: false, dailyQuizzes: 0, storiesDone: [], convDone: 0, convPerfect: false, shadowLines: 0, writingCorrect: 0, writingAttempts: 0, speedBest: 0, prodCorrect: 0, prodRounds: 0, placement: null }; }
}
function saveAchievements(a) {
  try { localStorage.setItem(ACH_KEY, JSON.stringify(a)); } catch (e) {}
}
function rankFor(n) {
  let cur = RANKS[0];
  let next = null;
  for (let i = 0; i < RANKS.length; i++) {
    if (n >= RANKS[i].min) cur = RANKS[i];
    else { next = RANKS[i]; break; }
  }
  const pct = next ? Math.min(100, Math.round(((n - cur.min) / (next.min - cur.min)) * 100)) : 100;
  return { name: rankName(cur), next: next ? rankName(next) : null, nextMin: next ? next.min : null, pct };
}
function bestDayCount() {
  const dates = loadLearnedDates();
  const counts = {};
  Object.keys(dates).forEach(d => { counts[dates[d]] = (counts[dates[d]] || 0) + 1; });
  return Math.max.apply(null, [0].concat(Object.keys(counts).map(k => counts[k])));
}
function badgeCat(id) {
  if (id === "day20") return "words";
  if (id === "perfect") return "gold";
  if (id === "first" || id.charAt(0) === "w") return "words";
  if (id === "gFirst" || id === "g5" || id === "gPerfect") return "grammar";
  if (id === "sFirst" || id === "s10" || id === "sPerfect") return "story";
  if (id.charAt(0) === "s") return "streak";
  if (id === "cFirst" || id === "c10" || id === "cPerfect") return "conv";
  if (id.charAt(0) === "q" || id.charAt(0) === "c") return "quiz";
  if (id.charAt(0) === "d") return "dict";
  if (id.charAt(0) === "f") return "flash";
  return "gold";
}
function badgeList() {
  const ach = loadAchievements();
  const n = learned.size;
  const streak = getStreak();
  const best = bestDayCount();
  const en = settings.lang === "en";
  const B = (fa, enT, faD, enD) => ({ title: en ? enT : fa, desc: en ? enD : faD });
  return [
    { id: "first", ...B("اولین قدم", "First Step", "اولین کلمه را علامت بزن", "Mark your first word"), earned: n >= 1 },
    { id: "w100", ...B("صدتایی", "Century", "۱۰۰ کلمه یاد بگیر", "Learn 100 words"), earned: n >= 100 },
    { id: "w500", ...B("پانصدتایی", "Five Hundred", "۵۰۰ کلمه یاد بگیر", "Learn 500 words"), earned: n >= 500 },
    { id: "w1000", ...B("هزارتایی", "Thousand", "۱۰۰۰ کلمه یاد بگیر", "Learn 1000 words"), earned: n >= 1000 },
    { id: "s3", ...B("۳ روز متوالی", "3-Day Streak", "۳ روز پشت سر هم فعال باش", "Be active 3 days in a row"), earned: streak >= 3 },
    { id: "s7", ...B("هفته آتشین", "Fiery Week", "۷ روز پشت سر هم فعال باش", "Be active 7 days in a row"), earned: streak >= 7 },
    { id: "s30", ...B("ماه آتشین", "Fiery Month", "۳۰ روز پشت سر هم فعال باش", "Be active 30 days in a row"), earned: streak >= 30 },
    { id: "q10", ...B("آزمون‌باز", "Quizzer", "۱۰ آزمون کامل بده", "Finish 10 quizzes"), earned: ach.quizzes >= 10 },
    { id: "c100", ...B("تیزهوش", "Sharp Mind", "۱۰۰ پاسخ صحیح در آزمون", "100 correct quiz answers"), earned: ach.correctAnswers >= 100 },
    { id: "d50", ...B("دیکته‌نویس", "Dictation Master", "۵۰ دیکته درست بنویس", "Write 50 correct dictations"), earned: ach.dictCorrect >= 50 },
    { id: "f100", ...B("فلش‌باز", "Flash Master", "۱۰۰ فلش‌کارت را بلد باش", "Know 100 flashcards"), earned: ach.flashKnown >= 100 },
    { id: "day20", ...B("پرکار روز", "Busy Day", "در یک روز ۲۰ کلمه یاد بگیر", "Learn 20 words in one day"), earned: best >= 20 },
    { id: "perfect", ...B("بی‌نقص", "Flawless", "یک آزمون را با نمره کامل بده", "Get a perfect quiz score"), earned: ach.perfectQuiz },
    { id: "gFirst", ...B(t("badgeGFirst"), t("badgeGFirst"), t("badgeGFirstD"), t("badgeGFirstD")), earned: (ach.grammarQuizzes || 0) >= 1 },
    { id: "g5", ...B(t("badgeG5"), t("badgeG5"), t("badgeG5D"), t("badgeG5D")), earned: (ach.grammarQuizzes || 0) >= 5 },
    { id: "gPerfect", ...B(t("badgeGPerfect"), t("badgeGPerfect"), t("badgeGPerfectD"), t("badgeGPerfectD")), earned: !!ach.grammarPerfect },
    { id: "sFirst", ...B(t("badgeSFirst"), t("badgeSFirst"), t("badgeSFirstD"), t("badgeSFirstD")), earned: (ach.storyQuizzes || 0) >= 1 },
    { id: "s10", ...B(t("badgeS10"), t("badgeS10"), t("badgeS10D"), t("badgeS10D")), earned: (ach.storyQuizzes || 0) >= 10 },
    { id: "sPerfect", ...B(t("badgeSPerfect"), t("badgeSPerfect"), t("badgeSPerfectD"), t("badgeSPerfectD")), earned: !!ach.storyPerfect },
    { id: "cFirst", ...B(t("badgeCFirst"), t("badgeCFirst"), t("badgeCFirstD"), t("badgeCFirstD")), earned: (ach.convDone || 0) >= 1 },
    { id: "c10", ...B(t("badgeC10"), t("badgeC10"), t("badgeC10D"), t("badgeC10D")), earned: (ach.convDone || 0) >= 10 },
    { id: "cPerfect", ...B(t("badgeCPerfect"), t("badgeCPerfect"), t("badgeCPerfectD"), t("badgeCPerfectD")), earned: !!ach.convPerfect }
  ];
}
function avatarInner(p) {
  if (p.photo) return `<img src="${p.photo}" alt="${t("avatarAlt")}">`;
  const fallback = settings.lang === "en" ? "L" : "ز";
  const ch = (p.name || fallback).trim().charAt(0) || fallback;
  return escapeHtml(ch);
}
function updateAvatarDisplays() {
  const p = loadProfile();
  const color = AVATAR_COLORS[p.color] || AVATAR_COLORS[0];
  const mini = $("avatarMini");
  if (mini) {
    mini.innerHTML = avatarInner(p);
    mini.style.background = p.photo ? "transparent" : color;
  }
  const side = $("sidebarAvatar");
  if (side) {
    side.innerHTML = avatarInner(p);
    side.style.background = p.photo ? "transparent" : color;
  }
  const nm = $("sidebarProfileName");
  if (nm) nm.textContent = p.name;
  const rk = $("sidebarProfileRank");
  if (rk) rk.textContent = rankFor(loadXpSafe().total).name;
  const spb = $("sidebarProfileBtn");
  if (spb) {
    spb.style.removeProperty("background-size");
    spb.style.removeProperty("background-position");
    spb.style.backgroundImage = "";
    spb.style.background = (!p.bannerPhoto && p.banner > 0 && PROFILE_BANNERS[p.banner]) ? PROFILE_BANNERS[p.banner] : "";
    if (p.bannerPhoto) {
      spb.style.backgroundImage = "url(" + p.bannerPhoto + ")";
      spb.style.backgroundSize = "cover";
      spb.style.backgroundPosition = "center";
    }
    spb.style.color = profileHasBanner(p) ? "#fff" : "";
  }
}
function openProfile(edit) {
  syncNavCurrent("profile");
  germanScore();
  navPush("profile", navHide("profileOverlay"), ["share"]);
  const so = $("shareOverlay");
  if (so) so.hidden = true;
  const p = loadProfile();
  const ach = loadAchievements();
  const n = learned.size;
  const xp = loadXpSafe();
  const rank = rankFor(xp.total);
  const streak = getStreak();
  rewardNewBadges();
  recordLastView("profile");
  const xpInfo = window.FSRS ? window.FSRS.xpLevel(xp.total) : { level: 1, cur: 0, next: 100, pct: 0, toNext: 100 };
  const gems = loadGemsSafe();
  const week = weekXp();
  const badges = badgeList();
  const earnedCount = badges.filter(b => b.earned).length;
  const body = $("profileBody");
  const freeLeft = (typeof gems.freeFreezeLeft === "number") ? gems.freeFreezeLeft : 0;
  const freeGranted = (typeof gems.freeFreezeGranted === "number") ? gems.freeFreezeGranted : 0;
  const freeGrantedDate = (typeof gems.freeFreezeGrantedDate === "string") ? gems.freeFreezeGrantedDate : "";
  let freeInfo = "";
  if (freeGranted > 0) {
    freeInfo = t("freezeFree", { a: num(freeLeft), b: num(FREEZE_FREE_WEEKLY) }) + " · " + t("freezeFreeDate", { a: dateText(freeGrantedDate) });
    if (freeLeft <= 0) freeInfo = freeInfo + " · " + t("freezeFreeNone");
  } else {
    freeInfo = t("freezeFreeHeld");
  }
  const repair = freezeRepairInfo();
  const buyBlocked = gems.freezes >= FREEZE_MAX ? "max" : (gems.balance < FREEZE_PRICE ? "poor" : "");
  let repairHtml = "";
  if (repair.canRepair) {
    repairHtml = `<div class="profile-xp-row"><button class="quiz-btn profile-freeze-btn" type="button" id="profileRepairBtn">${t("freezeRepair")}</button><span class="stat-sub">${repair.fillable < repair.missed ? t("freezeRepairPartial", { a: num(repair.missed), b: num(repair.fillable) }) : t("freezeRepairHint")}</span></div>`;
  } else if (repair.reason === "noFreeze" && repair.missed > 0) {
    repairHtml = `<div class="stat-sub">${t("freezeRepairNoFreeze")}</div>`;
  } else if (repair.reason === "tooOld") {
    repairHtml = `<div class="stat-sub">${t("freezeRepairTooOld")}</div>`;
  }
  const statsHtml = `
    <div class="profile-rank">
      <div class="stat-sub">${rank.next ? t("rankNext", { c: num(rank.nextMin - xp.total), n: rank.next }) : t("rankMax")}</div>
    </div>
    <div class="stat-bar"><div class="stat-fill" style="width: ${rank.pct}%"></div></div>
    <div class="profile-xp">
      <div class="profile-xp-head"><span>${t("xpRank")}: ${t("xpLevel", { a: num(xpInfo.level) })}</span><span>${num(xp.total)} ${t("xp")}</span></div>
      <div class="stat-bar"><div class="stat-fill" style="width: ${xpInfo.pct}%"></div></div>
      <div class="stat-sub">${xpInfo.next === null ? t("rankMax") : t("xpToNext", { a: num(xpInfo.toNext) })}</div>
      <div class="profile-xp-row">
        <span class="profile-gems">${t("gems")}: ${num(gems.balance)}</span> <span class="profile-freeze-count">${t("freeze")}: ${num(gems.freezes)}</span>
        <button class="quiz-btn profile-freeze-btn" type="button" id="profileFreezeBtn"${buyBlocked ? " disabled" : ""}>${t("freezeBuy")}</button>
      </div>
      <div class="profile-xp-row">
        <span>${t("weekXp", { a: num(week.thisWeek) })}</span> <span>${t("weekXpVs", { a: num(week.lastWeek) })}</span> <span>${t("weekBest", { a: num(week.bestWeek) })}</span>
      </div>
      <div class="stat-sub" id="profileFreezeFree">${freeInfo}</div>
      <div class="profile-xp-msg" id="profileFreezeMsg"${buyBlocked ? "" : " hidden"}>${buyBlocked ? (buyBlocked === "max" ? t("freezeMax") : t("freezeNotEnough")) : ""}</div>
      ${repairHtml}
    </div>
    ${germanScoreHtml()}
    ${skillProgressHtml()}
    <div class="stat-summary">
      <div class="stat-box"><div class="stat-num">${num(n)}</div><div class="stat-cap">${t("statLearned")}</div></div>
      <div class="stat-box"><div class="stat-num">${num(streak)}</div><div class="stat-cap">${t("statStreak")}</div></div>
      <div class="stat-box"><div class="stat-num">${num(ach.quizzes)}</div><div class="stat-cap">${t("statQuizzes")}</div></div>
      <div class="stat-box"><div class="stat-num">${num(ach.correctAnswers)}</div><div class="stat-cap">${t("statCorrect")}</div></div>
      <div class="stat-box"><div class="stat-num">${num(ach.dictCorrect)}</div><div class="stat-cap">${t("statDict")}</div></div>
      <div class="stat-box"><div class="stat-num">${num(bestDayCount())}</div><div class="stat-cap">${t("statBestDay")}</div></div>
      <div class="stat-box"><div class="stat-num">${num(ach.grammarQuizzes || 0)}</div><div class="stat-cap">${t("statGrammar")}</div></div>
      <div class="stat-box"><div class="stat-num">${num(Array.isArray(ach.storiesDone) ? ach.storiesDone.length : 0)}</div><div class="stat-cap">${t("statStories")}</div></div>
      <div class="stat-box"><div class="stat-num">${num(ach.convDone || 0)}</div><div class="stat-cap">${t("statConv")}</div></div>
      <div class="stat-box"><div class="stat-num">${placementLabel()}</div><div class="stat-cap">${t("statPlacement")}</div></div>
    </div>
    <div class="profile-badges-title">${t("badgesTitle")} — ${num(earnedCount)} ${t("badgesOf")} ${num(badges.length)}</div>
    <div class="badge-grid">
      ${badges.map(b => `
      <div class="badge-card badge-cat-${badgeCat(b.id)}${b.earned ? " earned" : ""}">
        <div class="badge-icon">${b.earned ? svgIcon("award") : svgIcon("lock")}</div>
        <div class="badge-title">${b.title}</div>
        <div class="badge-desc">${b.desc}</div>
      </div>`).join("")}
    </div>
  `;
  if (!edit) {
    body.innerHTML = `
    <div class="profile-top profile-view profile-head-center${profileHasBanner(p) ? " has-banner" : ""}">
      ${profileBannerHtml(p)}
      <div class="profile-avatar-big" id="profileAvatarBig" style="background: ${p.photo ? "transparent" : (AVATAR_COLORS[p.color] || AVATAR_COLORS[0])}">${avatarInner(p)}</div>
      <div class="profile-view-name">${escapeHtml(p.name)}</div>
      <div class="profile-view-rank">${t("rankLabel")} ${rank.name}</div>
    </div>
    ${statsHtml}
    <div class="profile-actions">
      <button class="quiz-btn profile-share-btn" type="button" id="profileShareBtn">${t("shareTitle")}</button>
      <button class="quiz-btn profile-edit-btn" type="button" id="profileEditBtn">${t("editProfile")}</button>
      <button class="quiz-btn profile-edit-btn" type="button" id="profileSettingsBtn">${t("settings")}</button>
    </div>
    `;
    const psb = $("profileShareBtn");
    if (psb) psb.addEventListener("click", openShareProfile);
    const eb = $("profileEditBtn");
    if (eb) eb.addEventListener("click", () => openProfile(true));
    const stb = $("profileSettingsBtn");
    if (stb) stb.addEventListener("click", () => openSettings());
    const fzb = $("profileFreezeBtn");
    if (fzb) fzb.addEventListener("click", () => {
      const r = buyFreeze();
      if (r.ok) {
        openProfile(false);
      } else {
        const msg = $("profileFreezeMsg");
        if (msg) {
          msg.hidden = false;
          msg.textContent = r.reason === "max" ? t("freezeMax") : t("freezeNotEnough");
        }
      }
    });
    const rpb = $("profileRepairBtn");
    if (rpb) rpb.addEventListener("click", () => {
      const r = repairStreakWithFreeze();
      if (r.ok) {
        openProfile(false);
        const msg = $("profileFreezeMsg");
        if (msg) {
          msg.hidden = false;
          msg.textContent = t("freezeRepairDone", { a: num(r.cost), b: num(r.streak) });
        }
      } else {
        const msg = $("profileFreezeMsg");
        if (msg) {
          msg.hidden = false;
          msg.textContent = r.reason === "noFreeze" ? t("freezeRepairNoFreeze") : (r.reason === "tooOld" ? t("freezeRepairTooOld") : t("freezeRepairHint"));
        }
      }
    });
  } else {
    let draftColor = p.color;
    let draftPhoto = p.photo;
    let draftBanner = p.banner;
    let draftBannerPhoto = p.bannerPhoto || null;
    const renderDraftAvatar = () => {
      const av = $("profileAvatarBig");
      if (!av) return;
      const nm = ($("profileNameInput") && $("profileNameInput").value.trim()) || p.name;
      av.style.background = draftPhoto ? "transparent" : (AVATAR_COLORS[draftColor] || AVATAR_COLORS[0]);
      av.innerHTML = avatarInner({ name: nm, color: draftColor, photo: draftPhoto });
    };
    body.innerHTML = `
    <div class="profile-top${(draftBanner > 0 || draftBannerPhoto) ? " has-banner" : ""}" id="profileTopEdit">
      <div class="profile-banner${draftBannerPhoto ? " profile-banner-photo" : ""}" id="profileBannerPreview" style="${profileBannerStyle({ banner: draftBanner, bannerPhoto: draftBannerPhoto }) || "background: " + PROFILE_BANNERS[1]}"${(draftBanner > 0 || draftBannerPhoto) ? "" : " hidden"}></div>
      <div class="profile-avatar-big" id="profileAvatarBig" style="background: ${draftPhoto ? "transparent" : (AVATAR_COLORS[draftColor] || AVATAR_COLORS[0])}">${avatarInner(p)}</div>
      <div class="profile-name-row">
        <input type="text" id="profileNameInput" class="profile-name-input" maxlength="30" value="${escapeHtml(p.name)}" placeholder="${escapeHtml(t("profileNamePh"))}">
      </div>
      <div class="profile-colors" id="profileColors">
        ${AVATAR_COLORS.map((c, i) => `<button type="button" class="profile-color${i === draftColor ? " selected" : ""}" data-color="${i}" style="background: ${c}" aria-label="${escapeHtml(t("colorN", { n: num(i + 1) }))}"></button>`).join("")}
      </div>
      <div class="profile-photo-row">
        <label class="danger-btn" for="profilePhotoInput">${t("choosePhoto")}</label>
        <input type="file" id="profilePhotoInput" accept="image/*" hidden>
        <button class="danger-btn" type="button" id="profileRemovePhotoBtn">${t("removePhoto")}</button>
      </div>
      <div class="profile-banner-pick">
        <div class="profile-banner-label">${t("bannerTitle")}</div>
        <div class="banner-pick" id="profileBannerPick">
          <button type="button" class="banner-swatch banner-none${draftBanner === 0 && !draftBannerPhoto ? " selected" : ""}" data-banner="0">${t("bannerNone")}</button>
          ${[1, 2, 3, 4, 5, 6].map(i => `<button type="button" class="banner-swatch${draftBanner === i && !draftBannerPhoto ? " selected" : ""}" data-banner="${i}" style="background: ${PROFILE_BANNERS[i]}" aria-label="${t("bannerTitle")} ${num(i)}"></button>`).join("")}
          <button type="button" class="banner-swatch banner-custom${draftBannerPhoto ? " selected banner-custom-preview" : ""}" data-banner="custom"${draftBannerPhoto ? ` style="background-image: url(${draftBannerPhoto})"` : ""}>${t("bannerCustom")}</button>
          <input type="file" id="profileBannerInput" accept="image/*" hidden>
        </div>
      </div>
    </div>
    <div class="profile-actions">
      <button class="quiz-btn" type="button" id="profileSaveBtn">${t("saveProfile")}</button>
      <button class="quiz-btn profile-back-btn" type="button" id="profileBackBtn">${t("back")}</button>
    </div>
    `;
    const nameInput = $("profileNameInput");
    if (nameInput) nameInput.addEventListener("input", renderDraftAvatar);
    body.querySelectorAll(".profile-color").forEach(btn => {
      btn.addEventListener("click", () => {
        draftColor = parseInt(btn.dataset.color, 10);
        draftPhoto = null;
        body.querySelectorAll(".profile-color").forEach(b => b.classList.toggle("selected", b === btn));
        renderDraftAvatar();
      });
    });
    const photoInput = $("profilePhotoInput");
    if (photoInput) photoInput.addEventListener("change", () => {
      const file = photoInput.files && photoInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const img = new Image();
          img.onload = () => {
            try {
              const canvas = document.createElement("canvas");
              canvas.width = 128;
              canvas.height = 128;
              const ctx = canvas.getContext("2d");
              const side = Math.min(img.width, img.height);
              ctx.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 128, 128);
              draftPhoto = canvas.toDataURL("image/jpeg", 0.8);
              renderDraftAvatar();
            } catch (e) {}
          };
          img.src = reader.result;
        } catch (e) {}
      };
      reader.readAsDataURL(file);
    });
    const rm = $("profileRemovePhotoBtn");
    if (rm) rm.addEventListener("click", () => {
      draftPhoto = null;
      renderDraftAvatar();
    });
    const refreshBannerPreview = () => {
      const pv = $("profileBannerPreview");
      const pt = $("profileTopEdit");
      const has = draftBanner > 0 || !!draftBannerPhoto;
      if (pv) {
        pv.hidden = !has;
        pv.classList.toggle("profile-banner-photo", !!draftBannerPhoto);
        pv.style.backgroundImage = "";
        pv.style.background = draftBannerPhoto ? "" : (draftBanner > 0 ? PROFILE_BANNERS[draftBanner] : "");
        if (draftBannerPhoto) pv.style.backgroundImage = "url(" + draftBannerPhoto + ")";
      }
      if (pt) pt.classList.toggle("has-banner", has);
      body.querySelectorAll("#profileBannerPick .banner-swatch").forEach(b => {
        const sel = b.dataset.banner === "custom" ? !!draftBannerPhoto : (!draftBannerPhoto && parseInt(b.dataset.banner, 10) === draftBanner);
        b.classList.toggle("selected", sel);
        if (b.dataset.banner === "custom") {
          b.classList.toggle("banner-custom-preview", !!draftBannerPhoto);
          b.style.backgroundImage = draftBannerPhoto ? "url(" + draftBannerPhoto + ")" : "";
        }
      });
    };
    body.querySelectorAll("#profileBannerPick .banner-swatch").forEach(btn => {
      btn.addEventListener("click", () => {
        if (btn.dataset.banner === "custom") {
          const bi = $("profileBannerInput");
          if (bi) bi.click();
          return;
        }
        draftBanner = parseInt(btn.dataset.banner, 10);
        draftBannerPhoto = null;
        refreshBannerPreview();
      });
    });
    const bannerInput = $("profileBannerInput");
    if (bannerInput) bannerInput.addEventListener("change", () => {
      const file = bannerInput.files && bannerInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const img = new Image();
          img.onload = () => {
            try {
              const canvas = document.createElement("canvas");
              canvas.width = 900;
              canvas.height = 300;
              const ctx = canvas.getContext("2d");
              const scale = Math.max(900 / img.width, 300 / img.height);
              const w = img.width * scale;
              const h = img.height * scale;
              ctx.drawImage(img, (900 - w) / 2, (300 - h) / 2, w, h);
              draftBannerPhoto = canvas.toDataURL("image/jpeg", 0.82);
              refreshBannerPreview();
            } catch (e) {}
          };
          img.src = reader.result;
        } catch (e) {}
      };
      reader.readAsDataURL(file);
    });
    const sv = $("profileSaveBtn");
    if (sv) sv.addEventListener("click", () => {
      const v = (nameInput && nameInput.value || "").trim();
      const prof = loadProfile();
      prof.name = v ? v.slice(0, 30) : t("defaultName");
      prof.color = draftColor;
      prof.photo = draftPhoto;
      prof.banner = draftBanner;
      prof.bannerPhoto = draftBannerPhoto;
      saveProfile(prof);
      updateAvatarDisplays();
      openProfile(false);
    });
    const bk = $("profileBackBtn");
    if (bk) bk.addEventListener("click", () => openProfile(false));
  }
  $("profileOverlay").hidden = false;
  closeSidebar();
}
function updateWelcomeStats() {
  const el = $("welcomeStats");
  if (!el) return;
  const streak = getStreak();
  const today = learnedTodayCount();
  const goal = settings.dailyGoal || 10;
  const rank = rankFor(loadXpSafe().total);
  el.innerHTML = `<span class="welcome-stat">${t("streakStat", { n: num(streak) })}</span><span class="welcome-stat">${t("todayStat", { a: num(today), g: num(goal) })}</span><span class="welcome-stat">${t("rankStat", { r: rank.name })}</span>`;
}
function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function shareFont() {
  return settings.lang === "en" ? "Inter" : "Vazirmatn";
}
function cf(w, s) {
  return w + " " + s + "px " + shareFont() + (settings.lang === "en" ? ", Segoe UI, sans-serif" : ", Tahoma, sans-serif");
}
const shareFontsLoaded = {};
async function ensureShareFonts() {
  const fam = shareFont();
  if (shareFontsLoaded[fam]) return;
  shareFontsLoaded[fam] = true;
  try {
    const file = fam === "Vazirmatn" ? "vazirmatn-arabic" : "inter-latin";
    await Promise.all([400, 700, 800].map(async (w) => {
      const face = new FontFace(fam, "url(fonts/" + file + "-" + w + ".woff2)", { weight: String(w) });
      document.fonts.add(face);
      await face.load();
    }));
  } catch (e) {}
}
function drawShareCard(img, logoImg, bannerImg) {
  const p = loadProfile();
  const ach = loadAchievements();
  const rank = rankFor(loadXpSafe().total);
  const badges = badgeList().filter(b => b.earned);
  const en = settings.lang === "en";
  const W = 1080;
  const perRow = badges.length > 6 ? 3 : 2;
  const cw = perRow === 3 ? 300 : 460, ch = perRow === 3 ? 66 : 74, cgap = 20, rgap = 14;
  const rows = Math.ceil(badges.length / perRow);
  const badgesTitleY = 1110;
  const chipsStartY = 1140;
  const H = chipsStartY + Math.max(1, rows) * (ch + rgap) + 140;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  const cx = W / 2;
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#0f172a");
  bg.addColorStop(0.55, "#1e1b4b");
  bg.addColorStop(1, "#312e81");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(cx, 300, 50, cx, 300, 640);
  glow.addColorStop(0, "rgba(212, 175, 55, 0.30)");
  glow.addColorStop(1, "rgba(212, 175, 55, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "#d4af37";
  ctx.lineWidth = 6;
  ctx.strokeRect(28, 28, W - 56, H - 56);
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 48, W - 96, H - 96);
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  if (logoImg) {
    ctx.save();
    roundRectPath(ctx, cx - 65, 15, 130, 130, 24);
    ctx.clip();
    ctx.drawImage(logoImg, cx - 65, 15, 130, 130);
    ctx.restore();
    ctx.strokeStyle = "#d4af37";
    ctx.lineWidth = 4;
    roundRectPath(ctx, cx - 65, 15, 130, 130, 24);
    ctx.stroke();
  } else {
    ctx.fillStyle = "#d4af37";
    ctx.font = cf(800, 56);
    ctx.fillText("DeVoc", cx, 120);
  }
  ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
  ctx.font = cf(700, 30);
  ctx.fillText(en ? "German Vocabulary" : "واژه‌نامه آلمانی", cx, 172);
  const bannerStops = PROFILE_BANNER_STOPS[p.banner];
  if (bannerImg || bannerStops) {
    ctx.save();
    roundRectPath(ctx, 70, 196, W - 140, 196, 28);
    ctx.clip();
    if (bannerImg) {
      const bScale = Math.max((W - 140) / bannerImg.width, 196 / bannerImg.height);
      const bw2 = bannerImg.width * bScale;
      const bh2 = bannerImg.height * bScale;
      ctx.drawImage(bannerImg, cx - bw2 / 2, 196 + (196 - bh2) / 2, bw2, bh2);
    } else {
      const bGrad = ctx.createLinearGradient(70, 196, W - 70, 392);
      bGrad.addColorStop(0, bannerStops[0]);
      bGrad.addColorStop(1, bannerStops[1]);
      ctx.fillStyle = bGrad;
      ctx.fillRect(70, 196, W - 140, 196);
      ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
      for (let dx = 96; dx < W - 80; dx += 34) {
        for (let dy = 220; dy < 384; dy += 34) {
          ctx.beginPath();
          ctx.arc(dx, dy, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();
    ctx.strokeStyle = "rgba(212, 175, 55, 0.65)";
    ctx.lineWidth = 2;
    roundRectPath(ctx, 70, 196, W - 140, 196, 28);
    ctx.stroke();
  }
  const ay = 310, ar = 130;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, ay, ar, 0, Math.PI * 2);
  ctx.clip();
  if (img) {
    const side = Math.min(img.width, img.height);
    ctx.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, cx - ar, ay - ar, ar * 2, ar * 2);
  } else {
    ctx.fillStyle = AVATAR_COLORS[p.color] || AVATAR_COLORS[0];
    ctx.fillRect(cx - ar, ay - ar, ar * 2, ar * 2);
    ctx.fillStyle = "#ffffff";
    ctx.font = cf(800, 130);
    ctx.textBaseline = "middle";
    const fallback = en ? "L" : "ز";
    const ch = (p.name || fallback).trim().charAt(0) || fallback;
    ctx.fillText(ch, cx, ay + 8);
    ctx.textBaseline = "alphabetic";
  }
  ctx.restore();
  ctx.strokeStyle = "#d4af37";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(cx, ay, ar, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.font = cf(800, 62);
  ctx.fillText(p.name, cx, 530);
  ctx.fillStyle = "#d4af37";
  ctx.font = cf(700, 40);
  ctx.fillText((en ? "Rank: " : "درجه: ") + rank.name, cx, 600);
  ctx.strokeStyle = "rgba(212,175,55,0.6)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 220, 650);
  ctx.lineTo(cx + 220, 650);
  ctx.stroke();
  const starPts = [[90, 250], [990, 240], [70, 700], [1010, 700], [90, 950], [990, 950], [120, H - 73], [960, H - 73]];
  ctx.fillStyle = "rgba(212,175,55,0.55)";
  starPts.forEach(pt => {
    ctx.beginPath();
    ctx.moveTo(pt[0], pt[1] - 10);
    ctx.lineTo(pt[0] + 4, pt[1] - 4);
    ctx.lineTo(pt[0] + 10, pt[1]);
    ctx.lineTo(pt[0] + 4, pt[1] + 4);
    ctx.lineTo(pt[0], pt[1] + 10);
    ctx.lineTo(pt[0] - 4, pt[1] + 4);
    ctx.lineTo(pt[0] - 10, pt[1]);
    ctx.lineTo(pt[0] - 4, pt[1] - 4);
    ctx.closePath();
    ctx.fill();
  });
  const barW = 520, barH = 18, barX = cx - barW / 2, barY = 678;
  ctx.fillStyle = "rgba(255,255,255,0.14)";
  roundRectPath(ctx, barX, barY, barW, barH, 9);
  ctx.fill();
  if (rank.pct > 0) {
    ctx.fillStyle = "#d4af37";
    roundRectPath(ctx, barX, barY, Math.max(barW * rank.pct / 100, barH), barH, 9);
    ctx.fill();
  }
  ctx.fillStyle = "#e2e8f0";
  ctx.font = cf(400, 26);
  ctx.fillText(rank.next ? t("rankNext", { c: num(rank.nextMin - loadXpSafe().total), n: rank.next }) : t("rankMax"), cx, 730);
  const stats = [
    { v: num(learned.size), l: t("shareStatWords") },
    { v: num(getStreak()), l: t("shareStatStreak") },
    { v: num(ach.quizzes), l: t("shareStatQuizzes") },
    { v: num(ach.correctAnswers), l: t("shareStatCorrect") }
  ];
  const bw = 230, bh = 150, gap = 20;
  const x0 = cx - (bw * 4 + gap * 3) / 2, y0 = 750;
  stats.forEach((s, i) => {
    const x = x0 + i * (bw + gap);
    ctx.fillStyle = "rgba(255,255,255,0.10)";
    roundRectPath(ctx, x, y0, bw, bh, 22);
    ctx.fill();
    ctx.strokeStyle = "rgba(212,175,55,0.5)";
    ctx.lineWidth = 2;
    roundRectPath(ctx, x, y0, bw, bh, 22);
    ctx.stroke();
    ctx.fillStyle = "#d4af37";
    ctx.font = cf(800, 52);
    ctx.fillText(s.v, x + bw / 2, y0 + 68);
    ctx.fillStyle = "#e2e8f0";
    ctx.font = cf(400, 26);
    ctx.fillText(s.l, x + bw / 2, y0 + 118);
  });
  const stats2 = [
    { v: num(ach.grammarQuizzes || 0), l: t("grammar") },
    { v: num(Array.isArray(ach.storiesDone) ? ach.storiesDone.length : 0), l: t("stories") },
    { v: num(ach.convDone || 0), l: t("conv") },
    { v: placementLabel(), l: t("convPlacement") }
  ];
  const x02 = cx - (bw * 4 + gap * 3) / 2, y02 = y0 + bh + 20;
  stats2.forEach((s2, i) => {
    const x = x02 + i * (bw + gap);
    ctx.fillStyle = "rgba(255,255,255,0.10)";
    roundRectPath(ctx, x, y02, bw, bh, 22);
    ctx.fill();
    ctx.strokeStyle = "rgba(212,175,55,0.5)";
    ctx.lineWidth = 2;
    roundRectPath(ctx, x, y02, bw, bh, 22);
    ctx.stroke();
    ctx.fillStyle = "#d4af37";
    ctx.font = cf(800, 52);
    ctx.fillText(s2.v, x + bw / 2, y02 + 68);
    ctx.fillStyle = "#e2e8f0";
    ctx.font = cf(400, 26);
    ctx.fillText(s2.l, x + bw / 2, y02 + 118);
  });
  let by = badgesTitleY;
  ctx.fillStyle = "#d4af37";
  ctx.font = cf(700, 36);
  ctx.fillText(t("badgesTitle"), cx, by);
  by += 26;
  if (badges.length === 0) {
    ctx.fillStyle = "#cbd5e1";
    ctx.font = cf(400, 30);
    ctx.fillText(t("shareNoBadges"), cx, by + 40);
  } else {
    let y = by + 20;
    for (let r = 0; r < rows; r++) {
      const rowBadges = badges.slice(r * perRow, r * perRow + perRow);
      const rowW = rowBadges.length * cw + (rowBadges.length - 1) * cgap;
      let x = cx - rowW / 2;
      rowBadges.forEach(b => {
        ctx.fillStyle = "rgba(212,175,55,0.16)";
        roundRectPath(ctx, x, y, cw, ch, 33);
        ctx.fill();
        ctx.strokeStyle = "#d4af37";
        ctx.lineWidth = 2;
        roundRectPath(ctx, x, y, cw, ch, 33);
        ctx.stroke();
        ctx.fillStyle = "#d4af37";
        ctx.beginPath();
        const sx = x + cw / 2, sy = y + 17;
        ctx.moveTo(sx, sy - 9);
        ctx.lineTo(sx + 3, sy - 3);
        ctx.lineTo(sx + 9, sy);
        ctx.lineTo(sx + 3, sy + 3);
        ctx.lineTo(sx, sy + 9);
        ctx.lineTo(sx - 3, sy + 3);
        ctx.lineTo(sx - 9, sy);
        ctx.lineTo(sx - 3, sy - 3);
        ctx.closePath();
        ctx.fill();
        let fs = perRow === 3 ? 28 : 34;
        ctx.font = cf(800, fs);
        while (ctx.measureText(b.title).width > cw - 30 && fs > 18) {
          fs -= 2;
          ctx.font = cf(800, fs);
        }
        ctx.fillStyle = "#d4af37";
        ctx.fillText(b.title, x + cw / 2, y + (perRow === 3 ? 52 : 58));
        x += cw + cgap;
      });
      y += ch + rgap;
    }
  }
  ctx.fillStyle = "#94a3b8";
  ctx.font = cf(400, 30);
  ctx.fillText(en ? "Learn German, step by step" : "یادگیری آلمانی، قدم به قدم", cx, H - 110);
  ctx.fillStyle = "#d4af37";
  ctx.font = cf(700, 32);
  ctx.fillText("t.me/DeVocab", cx, H - 60);
  return canvas;
}
function openShareProfile() {
  navPush("share", function () { const ov = $("shareOverlay"); if (ov) ov.hidden = true; openProfile(false); }, ["profile"]);
  const ov = $("shareOverlay");
  const body = $("shareBody");
  if (!ov || !body) return;
  body.innerHTML = `<div class="share-loading">${t("shareGenerating")}</div>`;
  ov.hidden = false;
  const scb = ov.querySelector(".overlay-close");
  if (scb) scb.onclick = () => { ov.hidden = true; openProfile(false); };
  const po = $("profileOverlay");
  if (po) po.hidden = true;
  closeSidebar();
  const p = loadProfile();
  const shareImageFile = (cv) => new Promise(resolve => {
    try {
      cv.toBlob(async (blob) => {
        if (!blob) { resolve(false); return; }
        const file = new File([blob], "devoc-profile.png", { type: "image/png" });
        try {
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({ files: [file], title: t("shareTitle"), text: t("shareText") });
            resolve(true);
            return;
          }
          if (!navigator.canShare && navigator.share) {
            await navigator.share({ files: [file], title: t("shareTitle"), text: t("shareText") });
            resolve(true);
            return;
          }
        } catch (e) {}
        resolve(false);
      }, "image/png");
    } catch (e) { resolve(false); }
  });
  const showShareFull = (url, canvas) => {
    body.innerHTML = `
      <div class="share-full"><img src="${url}" alt="${escapeHtml(t("shareTitle"))}"></div>
      <div class="share-note">${t("shareShotNote")}</div>
    `;
  };
  const loadLogoImage = () => new Promise(resolve => {
    try {
      const im = new Image();
      let done = false;
      const fin = (v) => { if (!done) { done = true; resolve(v); } };
      im.onload = () => fin(im);
      im.onerror = () => fin(null);
      im.src = (typeof window !== "undefined" && window.DEVOC_LOGO_DATA_URL) ? window.DEVOC_LOGO_DATA_URL : "assets/devoc-logo.jpg";
      setTimeout(() => fin(null), 2500);
    } catch (e) { resolve(null); }
  });
  const draw = async (img, bannerImg) => {
    await ensureShareFonts();
    const logoImg = await loadLogoImage();
    let url = "";
    let canvas = null;
    try {
      canvas = drawShareCard(img, logoImg, bannerImg);
      url = canvas.toDataURL("image/png");
    } catch (e) {}
    if ((!url || !canvas) && logoImg) {
      try {
        canvas = drawShareCard(img, null, bannerImg);
        url = canvas.toDataURL("image/png");
      } catch (e) {}
    }
    if (!url || !canvas) {
      body.innerHTML = `<div class="share-loading">${t("shareError")}</div>`;
      return;
    }
    if (isAndroidWebView()) {
      showShareFull(url, canvas);
      return;
    }
    body.innerHTML = `
      <div class="share-preview"><img src="${url}" alt="${escapeHtml(t("shareTitle"))}"></div>
      <div class="share-actions">
        <button class="quiz-btn" type="button" id="shareBtn">${t("shareNow")}</button>
        <button class="quiz-btn" type="button" id="shareTextBtn">${t("shareTextOnly")}</button>
        <button class="quiz-btn" type="button" id="shareDownloadBtn">${t("shareDownload")}</button>
      </div>
      <div class="share-status" id="shareStatus"></div>
      <div class="share-note">${t("shareNote")}</div>
    `;
    const setStatus = (key) => { const st = $("shareStatus"); if (st) st.textContent = key ? t(key) : ""; };
    const dl = $("shareDownloadBtn");
    if (dl) dl.addEventListener("click", async () => {
      const a = document.createElement("a");
      a.href = url;
      a.download = "devoc-profile.png";
      document.body.appendChild(a);
      a.click();
      a.remove();
    });
    const shareFile = () => shareImageFile(canvas);
    const sb = $("shareBtn");
    const stb = $("shareTextBtn");
    if (!navigator.share) {
      if (sb) sb.style.display = "none";
      if (stb) stb.style.display = "none";
      setStatus("shareFailed");
    } else {
      if (sb) sb.addEventListener("click", async () => {
        setStatus("sharePreparing");
        const ok = await shareFile();
        if (ok) { setStatus("shareDone"); return; }
        setStatus("shareFailed");
        showShareFull(url, canvas);
      });
      if (stb) stb.addEventListener("click", async () => {
        setStatus("sharePreparing");
        try {
          await navigator.share({ title: t("shareTitle"), text: t("shareText") + " — https://t.me/DeVocab" });
          setStatus("shareDone");
        } catch (e) { setStatus("shareFailed"); }
      });
    }
  };
  const loadDataImage = (src) => new Promise(resolve => {
    if (!src) { resolve(null); return; }
    const im = new Image();
    im.onload = () => resolve(im);
    im.onerror = () => resolve(null);
    im.src = src;
  });
  Promise.all([loadDataImage(p.photo), loadDataImage(p.bannerPhoto)]).then(imgs => draw(imgs[0], imgs[1]));
}
function buildBackup() {
  const perLevel = {};
  let topLevel = 0;
  LEVELS.forEach(l => {
    const c = l.words.filter(w => learned.has(w.d)).length;
    perLevel[l.number] = c;
    if (c > 0) topLevel = Math.max(topLevel, l.number);
  });
  const ach = loadAchievements();
  const badges = badgeList().filter(b => b.earned).map(b => b.id);
  const prof = loadProfile();
  return JSON.stringify({
    version: 3,
    exportedAt: new Date().toISOString(),
    name: prof.name,
    color: prof.color,
    banner: prof.banner,
    level: topLevel,
    levels: perLevel,
    badges: badges,
    learned: Array.from(learned),
    flagged: Array.from(flagged),
    learnedDates: loadLearnedDates(),
    fsrs: loadFsrs(),
    xp: loadXp(),
    gems: loadGems(),
    quests: loadQuestState(),
    quizStats: loadQuizStats(),
    path: loadPathStore(),
    activity: getActivity(),
    reviewWrong: getReviewWrong(),
    convDone: loadConvDone(),
    writing: loadWriting(),
    placement: loadPlacement(),
    mistakes: (window.DeVocMistakes && typeof window.DeVocMistakes.exportData === "function" ? window.DeVocMistakes.exportData() : null),
    prod: (typeof PROD_loadStats === "function" ? PROD_loadStats() : null),
    achievements: {
      quizzes: ach.quizzes || 0,
      correctAnswers: ach.correctAnswers || 0,
      dictCorrect: ach.dictCorrect || 0,
      flashKnown: ach.flashKnown || 0,
      perfectQuiz: !!ach.perfectQuiz,
      grammarQuizzes: ach.grammarQuizzes || 0,
      grammarPerfect: !!ach.grammarPerfect,
      storyQuizzes: ach.storyQuizzes || 0,
      storyPerfect: !!ach.storyPerfect,
      dailyQuizzes: ach.dailyQuizzes || 0,
      storiesDone: Array.isArray(ach.storiesDone) ? ach.storiesDone : [],
      convDone: ach.convDone || 0,
      convPerfect: !!ach.convPerfect,
      shadowLines: ach.shadowLines || 0,
      writingCorrect: ach.writingCorrect || 0,
      writingAttempts: ach.writingAttempts || 0,
      placement: ach.placement || null,
      speedBest: ach.speedBest || 0,
      prodCorrect: ach.prodCorrect || 0,
      prodRounds: ach.prodRounds || 0
    },
    settings: settings
  });
}
function isAndroidWebView() {
  const ua = (navigator.userAgent || "");
  const isAndroid = /Android/i.test(ua);
  return isAndroid && (/wv/i.test(ua) || !/Chrome\/\d/.test(ua));
}
function copyTextFallback(text, done) {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.top = "0";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    if (done) done();
  } catch (e) {}
}
function restoreBackup(data) {
  try {
    const o = typeof data === "string" ? JSON.parse(data) : data;
    if (!o || typeof o !== "object") return false;
    if (o.version === 3) {
      if (o.learned !== undefined && !Array.isArray(o.learned)) return false;
      if (o.flagged !== undefined && !Array.isArray(o.flagged)) return false;
      if (o.learnedDates !== undefined && (typeof o.learnedDates !== "object" || o.learnedDates === null || Array.isArray(o.learnedDates))) return false;
      if (o.quizStats !== undefined && (typeof o.quizStats !== "object" || o.quizStats === null || Array.isArray(o.quizStats))) return false;
      if (Array.isArray(o.learned)) {
        learned = new Set(o.learned.filter(x => typeof x === "string"));
        saveLearned();
      }
      if (Array.isArray(o.flagged)) {
        flagged = new Set(o.flagged.filter(x => typeof x === "string"));
        saveFlagged();
      }
      if (o.learnedDates) saveLearnedDates(o.learnedDates);
      if (o.fsrs && typeof o.fsrs === "object") {
        fsrsCache = o.fsrs;
        fsrsDirty = true;
        flushFsrsSave();
      }
      if (o.xp && typeof o.xp === "object") xpCache = o.xp;
      if (o.gems && typeof o.gems === "object") gemsCache = o.gems;
      if (o.quests && typeof o.quests === "object") questsCache = o.quests;
      xpDirty = true;
      flushXpSave();
      if (o.quizStats) saveQuizStats(o.quizStats);
    if (o.path && typeof o.path === "object") savePathStore(o.path);
      if (o.path && typeof o.path === "object") savePathStore(o.path);
      if (Array.isArray(o.activity)) {
        try { localStorage.setItem(ACTIVITY_KEY, JSON.stringify(o.activity)); } catch (e) {}
      }
      if (Array.isArray(o.reviewWrong)) saveReviewWrong(o.reviewWrong);
      if (o.convDone && typeof o.convDone === "object") saveConvDone(o.convDone);
      if (o.writing && typeof o.writing === "object") saveWriting(o.writing);
      if (o.placement && typeof o.placement === "object") savePlacement(o.placement);
      if (o.mistakes && window.DeVocMistakes && typeof window.DeVocMistakes.importData === "function") window.DeVocMistakes.importData(o.mistakes);
      if (o.prod && typeof o.prod === "object" && typeof PROD_saveStats === "function") PROD_saveStats(o.prod);
      if (o.achievements) saveAchievements(Object.assign({}, loadAchievements(), o.achievements));
      if (o.settings) {
        settings = Object.assign({}, DEFAULT_SETTINGS, o.settings);
        settings.theme = normalizeThemeValue(settings.theme);
        saveSettings();
        applySettings();
      }
      if (typeof o.name === "string" || typeof o.color === "number" || typeof o.banner === "number") {
        const prof = loadProfile();
        if (typeof o.name === "string" && o.name.trim()) prof.name = o.name.trim().slice(0, 30);
        if (typeof o.color === "number" && o.color >= 0 && o.color < AVATAR_COLORS.length) prof.color = o.color;
        if (typeof o.banner === "number" && o.banner >= 0 && o.banner < PROFILE_BANNERS.length) prof.banner = o.banner;
        saveProfile(prof);
      }
      updateReviewCount();
      updateStreakBadge();
      updateAvatarDisplays();
      applyFilters();
      return true;
    }
    if (o.version === 2) {
      if (!o.levels || typeof o.levels !== "object" || Array.isArray(o.levels)) return false;
      const counts = o.levels;
      const newLearned = new Set();
      const dates = {};
      const today = fmtDate(new Date());
      LEVELS.forEach(l => {
        const raw = counts[l.number] !== undefined ? counts[l.number] : counts[String(l.number)];
        const c = Math.max(0, Math.min(l.words.length, parseInt(raw || 0, 10) || 0));
        l.words.slice(0, c).forEach(w => { newLearned.add(w.d); dates[w.d] = today; });
      });
      learned = newLearned;
      saveLearned();
      saveLearnedDates(dates);
      rebuildFsrsForLearned();
      if (typeof o.xpTotal === "number") {
        const xp = loadXp();
        xp.total = Math.max(xp.total || 0, o.xpTotal);
        scheduleXpSave();
      }
      if (o.achievements) saveAchievements(Object.assign({ quizzes: 0, correctAnswers: 0, dictCorrect: 0, flashKnown: 0, perfectQuiz: false }, o.achievements));
      if (o.convDone && typeof o.convDone === "object") saveConvDone(o.convDone);
      if (o.writing && typeof o.writing === "object") saveWriting(o.writing);
      if (o.placement && typeof o.placement === "object") savePlacement(o.placement);
      if (o.settings) {
        settings = Object.assign({}, DEFAULT_SETTINGS, o.settings);
        settings.theme = normalizeThemeValue(settings.theme);
        saveSettings();
        applySettings();
      }
      if (typeof o.name === "string" || typeof o.color === "number" || typeof o.banner === "number") {
        const prof = loadProfile();
        if (typeof o.name === "string" && o.name.trim()) prof.name = o.name.trim().slice(0, 30);
        if (typeof o.color === "number" && o.color >= 0 && o.color < AVATAR_COLORS.length) prof.color = o.color;
        if (typeof o.banner === "number" && o.banner >= 0 && o.banner < PROFILE_BANNERS.length) prof.banner = o.banner;
        saveProfile(prof);
      }
      updateReviewCount();
      updateStreakBadge();
      updateAvatarDisplays();
      applyFilters();
      return true;
    }
    if (o.version !== undefined && o.version !== 1 && o.version !== 2 && o.version !== 3) return false;
    const hasLegacy = Array.isArray(o.learned) || o.srs || o.quizStats || Array.isArray(o.activity) || Array.isArray(o.reviewWrong) || o.quizBest || o.settings || o.profile || o.achievements || o.learnedDates;
    if (!hasLegacy) return false;
    if (Array.isArray(o.learned)) {
      learned = new Set(o.learned.filter(x => typeof x === "string"));
      saveLearned();
    }
    if (o.learnedDates) saveLearnedDates(o.learnedDates);
    if (o.srs) saveSrs(o.srs);
    if (o.quizStats) saveQuizStats(o.quizStats);
    if (Array.isArray(o.activity)) {
      try { localStorage.setItem(ACTIVITY_KEY, JSON.stringify(o.activity)); } catch (e) {}
    }
    if (Array.isArray(o.reviewWrong)) saveReviewWrong(o.reviewWrong);
    if (o.quizBest) {
      try { Object.keys(o.quizBest).forEach(k => localStorage.setItem(k, o.quizBest[k])); } catch (e) {}
    }
    if (o.settings) {
      settings = Object.assign({}, DEFAULT_SETTINGS, o.settings);
        settings.theme = normalizeThemeValue(settings.theme);
      saveSettings();
      applySettings();
    }
    if (o.profile) saveProfile(Object.assign({}, loadProfile(), o.profile));
    if (o.achievements) saveAchievements(Object.assign({}, loadAchievements(), o.achievements));
    migrateFsrs();
    rebuildFsrsForLearned();
    updateReviewCount();
    updateStreakBadge();
    updateAvatarDisplays();
    applyFilters();
    return true;
  } catch (e) { return false; }
}
function buildTransfer() {
  const perLevel = {};
  let topLevel = 0;
  LEVELS.forEach(l => {
    const c = l.words.filter(w => learned.has(w.d)).length;
    perLevel[l.number] = c;
    if (c > 0) topLevel = Math.max(topLevel, l.number);
  });
  const prof = loadProfile();
  const xp = loadXpSafe();
  return {
    version: 2,
    name: prof.name,
    color: prof.color,
    banner: prof.banner,
    level: topLevel,
    levels: perLevel,
    badges: badgeList().filter(b => b.earned).map(b => b.id),
    xpTotal: xp.total || 0
  };
}
function expandTransfer(o) {
  if (o && o.version === 2) return o;
  if (o && o.v === 1 && Array.isArray(o.l)) {
    const learnedArr = Array.isArray(o.l) ? o.l : [];
    const dates = {};
    const dl = Array.isArray(o.dl) ? o.dl : [];
    const dc = typeof o.dc === "string" ? o.dc : "";
    learnedArr.forEach((w, i) => {
      const ch = dc.charAt(i);
      const di = ch ? parseInt(ch, 36) : 0;
      if (dl[di]) dates[w] = dl[di];
    });
    const srs = {};
    (Array.isArray(o.s) ? o.s : []).forEach(g => {
      const box = g[0], due = g[1];
      (Array.isArray(g[2]) ? g[2] : []).forEach(idx => {
        const w = learnedArr[idx];
        if (w) srs[w] = { box: box, due: due };
      });
    });
    return {
      version: 1,
      learned: learnedArr,
      learnedDates: dates,
      srs: srs,
      quizStats: o.q || {},
      quizBest: o.b || {},
      activity: Array.isArray(o.a) ? o.a : [],
      reviewWrong: Array.isArray(o.r) ? o.r : [],
      settings: o.t || null,
      profile: o.p ? { name: o.p.n, color: o.p.c } : null,
      achievements: o.c || null
    };
  }
  return null;
}
function drawQr(canvas, text) {
  if (typeof qrcode !== "function" || !canvas) return false;
  try {
    qrcode.stringToBytes = qrcode.stringToBytesFuncs["UTF-8"];
    const qr = qrcode(0, "L");
    qr.addData(text, "Byte");
    qr.make();
    const n = qr.getModuleCount();
    const quiet = 4;
    const scale = Math.max(2, Math.floor(320 / (n + quiet * 2)));
    const size = (n + quiet * 2) * scale;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = "#000000";
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (qr.isDark(r, c)) ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
      }
    }
    return true;
  } catch (e) { return false; }
}
function readQrFromImage(file, done) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const img = new Image();
      img.onload = () => {
        try {
          const maxSide = 1000;
          const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          const data = ctx.getImageData(0, 0, w, h);
          const out = (typeof jsQR === "function") ? jsQR(data.data, w, h) : null;
          done(out && out.data ? out.data : null);
        } catch (e) { done(null); }
      };
      img.onerror = () => done(null);
      img.src = reader.result;
    } catch (e) { done(null); }
  };
  reader.onerror = () => done(null);
  reader.readAsDataURL(file);
}

function applyRail() {
  let rail = false;
  try { rail = localStorage.getItem("devoc-rail") === "1"; } catch (e) {}
  document.documentElement.classList.toggle("rail", rail);
  const btn = $("hamburgerBtn");
  if (btn) btn.setAttribute("aria-expanded", rail ? "false" : "true");
}
function toggleRail() {
  const rail = !document.documentElement.classList.contains("rail");
  document.documentElement.classList.toggle("rail", rail);
  try { localStorage.setItem("devoc-rail", rail ? "1" : "0"); } catch (e) {}
  const btn = $("hamburgerBtn");
  if (btn) btn.setAttribute("aria-expanded", rail ? "false" : "true");
}
function toggleSidebar() {
  if (window.matchMedia && window.matchMedia("(min-width: 1025px)").matches) { toggleRail(); return; }
  const sb = $("sidebar");
  const bd = $("backdrop");
  const btn = $("hamburgerBtn");
  const open = !sb.classList.contains("open");
  sb.classList.toggle("open", open);
  bd.classList.toggle("open", open);
  if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
}
let swipeStartX = null;
let swipeStartY = null;
function initSidebarSwipe() {
  const sb = $("sidebar");
  const bd = $("backdrop");
  const dh = $("drawerHandle");
  if (!sb || sb.dataset.swipeBound) return;
  sb.dataset.swipeBound = "1";
  const reduced = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobile = () => (window.innerWidth || 9999) <= 1024;
  let drag = null;
  function dragStart(mode, x, y) {
    if (!mobile()) return;
    if (mode === "close" && !sb.classList.contains("open")) return;
    if (mode === "open" && (sb.classList.contains("open") || sidebarOpenBlocked())) return;
    drag = { mode: mode, x0: x, y0: y, x: x, t0: Date.now(), active: false, w: sb.getBoundingClientRect().width || 300 };
  }
  function dragMove(x, y, ev) {
    if (!drag) return;
    const dx = x - drag.x0;
    const dy = y - drag.y0;
    if (!drag.active) {
      if (Math.abs(dx) < 10 || Math.abs(dx) <= Math.abs(dy)) { if (Math.abs(dy) > 24) drag = null; return; }
      drag.active = true;
      sb.classList.add("dragging");
      if (bd) bd.classList.add("dragging");
      if (drag.mode === "open") { sb.classList.add("open"); if (bd) bd.classList.add("open"); }
    }
    if (ev && ev.cancelable) ev.preventDefault();
    drag.x = x;
    const rtl = document.documentElement.dir === "rtl";
    let shift = drag.mode === "close" ? (rtl ? dx : -dx) : (rtl ? -dx : dx);
    if (drag.mode === "open") shift = drag.w - shift;
    shift = Math.max(0, Math.min(drag.w, shift));
    drag.shift = shift;
    const sign = rtl ? 1 : -1;
    sb.style.transform = "translateX(" + (sign * shift) + "px)";
    if (bd) bd.style.opacity = String(Math.max(0, 1 - shift / drag.w));
  }
  function dragEnd() {
    if (!drag) return;
    const d = drag;
    drag = null;
    if (!d.active) return;
    const dt = Math.max(1, Date.now() - d.t0);
    const rtl = document.documentElement.dir === "rtl";
    const moved = d.mode === "close" ? (rtl ? d.x - d.x0 : d.x0 - d.x) : (rtl ? d.x0 - d.x : d.x - d.x0);
    const velocity = moved / dt;
    sb.classList.remove("dragging");
    if (bd) bd.classList.remove("dragging");
    sb.style.transform = "";
    if (bd) bd.style.opacity = "";
    const shouldClose = d.mode === "close" ? (d.shift > d.w * 0.35 || velocity > 0.5) : (d.shift > d.w * 0.65 && velocity <= 0.5);
    if (shouldClose) closeSidebar();
    else openSidebar();
    if (dh && d.mode === "open") { dh.dataset.dragged = "1"; setTimeout(() => { delete dh.dataset.dragged; }, 350); }
  }
  sb.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && e.button !== 0) return; dragStart("close", e.clientX, e.clientY); });
  if (dh) dh.addEventListener("pointerdown", e => { if (e.pointerType === "mouse" && e.button !== 0) return; dragStart("open", e.clientX, e.clientY); });
  document.addEventListener("pointermove", e => dragMove(e.clientX, e.clientY, e), { passive: false });
  document.addEventListener("pointerup", dragEnd);
  document.addEventListener("pointercancel", dragEnd);
}

let openSwipeStartX = null;
let openSwipeStartY = null;
let sidebarOpenSwipeBound = false;
function sidebarOpenBlocked() {
  if (document.querySelector(".overlay:not([hidden])")) return true;
  const qs = $("quizSection");
  if (qs && !qs.hidden) return true;
  return false;
}
function initSidebarOpenSwipe() {
  if (sidebarOpenSwipeBound) return;
  sidebarOpenSwipeBound = true;
  document.addEventListener("touchstart", e => {
    const sb = $("sidebar");
    if (!sb || sb.classList.contains("open")) return;
    if (sidebarOpenBlocked()) return;
    const t = e.changedTouches && e.changedTouches[0];
    if (!t) return;
    if (e.target && e.target.closest && e.target.closest(".chips, .grammar-table-wrap, input, textarea, select")) return;
    const rtl = document.documentElement.dir === "rtl";
    const edgeDist = rtl ? window.innerWidth - t.clientX : t.clientX;
    const inEdge = edgeDist <= 110;
    if (!inEdge) return;
    openSwipeStartX = t.clientX;
    openSwipeStartY = t.clientY;
  }, { passive: true });
  document.addEventListener("touchend", e => {
    const t = e.changedTouches && e.changedTouches[0];
    if (!t || openSwipeStartX === null || openSwipeStartY === null) return;
    const dx = t.clientX - openSwipeStartX;
    const dy = t.clientY - openSwipeStartY;
    openSwipeStartX = null;
    openSwipeStartY = null;
    if (Math.abs(dy) > 40) return;
    const sb = $("sidebar");
    if (!sb || sb.classList.contains("open")) return;
    if (sidebarOpenBlocked()) return;
    const rtl = document.documentElement.dir === "rtl";
    const opening = rtl ? dx < -60 : dx > 60;
    if (opening) toggleSidebar();
  }, { passive: true });
}

function openSidebar() {
  const sb = $("sidebar");
  const bd = $("backdrop");
  const btn = $("hamburgerBtn");
  sb.classList.add("open");
  bd.classList.add("open");
  if (btn) btn.setAttribute("aria-expanded", "true");
}

function closeSidebar() {
  const sb = $("sidebar");
  const bd = $("backdrop");
  const btn = $("hamburgerBtn");
  sb.classList.remove("open");
  bd.classList.remove("open");
  if (btn) btn.setAttribute("aria-expanded", "false");
}

let searchTimer = null;
function bindEvents() {
  const hb = $("hamburgerBtn");
  const tb = $("themeBtn");
  const bd = $("backdrop");
  const si = $("searchInput");
  const lqb = $("levelQuizBtn");
  const scb = $("settingsCloseBtn");
  const so = $("settingsOverlay");
  const wo = $("welcomeOverlay");
  const wcb = $("welcomeCloseBtn");
  const wab = $("welcomeAboutBackBtn");
  const rpb = $("reviewPickerBtn");
  if (rpb) rpb.addEventListener("click", () => openReviewCenter());
  const rcb = $("reviewCenterBtn");
  if (rcb) rcb.addEventListener("click", () => openReviewCenter());
  document.querySelectorAll("[data-bottom-go]").forEach(btn => {
    btn.addEventListener("click", () => {
      const dest = btn.dataset.bottomGo;
      if (dest === "menu") {
        if (!sidebarOpenBlocked()) openSidebar();
        return;
      }
      if (dest === "words") {
        const saved = loadLastView();
        const m = String(saved || "").match(/^words:(\d+)$/);
        if (m) { switchLevel(parseInt(m[1], 10)); return; }
      }
      welcomeGo(dest);
    });
  });
  const hmb = $("homeBtn");
  const cb = $("calBtn");
  const fob = $("flashOpenBtn");
  const mob = $("matchingOpenBtn");
  if (mob) mob.addEventListener("click", () => { syncNavCurrent("matching"); if (window.DeVocMatching) window.DeVocMatching.open({ onBack: openReviewCenter }); });
  const dob = $("dictOpenBtn");
  const stb = $("statsOpenBtn");
  const hpb = $("helpOpenBtn");
  const pfb = $("profileBtn");
  const spb = $("sidebarProfileBtn");
  if (hb) hb.addEventListener("click", toggleSidebar);
  window.addEventListener("scroll", updatePathBackButton, { passive: true });
  window.addEventListener("resize", () => { updatePathBackButton();
    if (window.matchMedia && window.matchMedia("(min-width: 1025px)").matches) closeSidebar();
  });
  const dh = $("drawerHandle");
  if (dh) dh.addEventListener("click", () => {
    const sb = $("sidebar");
    if (dh.dataset.dragged) return;
    if (sb && !sb.classList.contains("open") && !sidebarOpenBlocked()) openSidebar();
  });
  if (tb) tb.addEventListener("click", toggleTheme);
  if (bd) bd.addEventListener("click", toggleSidebar);
  if (hmb) hmb.addEventListener("click", openHome);
  if (cb) cb.addEventListener("click", openCalendar);
  if (fob) fob.addEventListener("click", openFlashcards);
  const qsb = $("quizSideBtn");
  if (qsb) qsb.addEventListener("click", openQuizPicker);
  const csb = $("catSideBtn");
  if (csb) csb.addEventListener("click", openCategoryPicker);
  const cvb = $("convSideBtn");
  if (cvb) cvb.addEventListener("click", openConvPicker);
  document.querySelectorAll("[data-cases-open]").forEach(b => {
    b.addEventListener("click", () => {
      homeMode = false;
      reviewCenterMode = false;
      if (typeof openCases === "function") openCases(b.dataset.casesOpen);
      syncNavCurrent("cases:" + b.dataset.casesOpen);
    });
  });
  const dfb = $("difficultOpenBtn");
  if (dfb) dfb.addEventListener("click", openDifficult);
  const spd = $("speedOpenBtn");
  if (spd) spd.addEventListener("click", openSpeedReview);
  const wrb = $("writeOpenBtn");
  if (wrb) wrb.addEventListener("click", openWriting);
  const stob = $("storiesOpenBtn");
  if (stob) stob.addEventListener("click", () => { openStoryPicker(); syncNavCurrent("stories"); });
  if (dob) dob.addEventListener("click", openDictation);
  if (stb) stb.addEventListener("click", openStats);
  if (hpb) hpb.addEventListener("click", openHelp);
  const ab = $("aboutOpenBtn");
  if (ab) ab.addEventListener("click", () => { syncNavCurrent("about"); showWelcome(); welcomeGo("about"); closeSidebar(); });
  const tgb = $("telegramCopyBox");
  if (tgb) tgb.addEventListener("click", () => {
    const id = "t.me/DeVocab";
    const done = () => {
      const toast = $("telegramToast");
      if (toast) {
        toast.hidden = false;
        setTimeout(() => { toast.hidden = true; }, 2000);
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(id).then(done).catch(() => copyTextFallback(id, done));
    } else {
      copyTextFallback(id, done);
    }
  });
  if (pfb) pfb.addEventListener("click", () => openProfile(false));
  if (spb) spb.addEventListener("click", () => openProfile(false));
  const tsb = $("tourSkipBtn");
  if (tsb) tsb.addEventListener("click", closeTour);
  const tcb = $("tourCloseBtn");
  if (tcb) tcb.addEventListener("click", closeTour);
  const tnb = $("tourNextBtn");
  if (tnb) tnb.addEventListener("click", advanceTour);
  const cob = $("contactOpenBtn");
  if (cob) cob.addEventListener("click", () => { syncNavCurrent("contact"); const co = $("contactOverlay"); if (co) co.hidden = false; closeSidebar(); });
  const ctb = $("contactTelegramBtn");
  if (ctb) ctb.addEventListener("click", () => {
    const link = "https://t.me/DeVocab";
    const done = () => {
      const toast = $("contactToast");
      if (toast) {
        toast.hidden = false;
        setTimeout(() => { toast.hidden = true; }, 2000);
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(link).then(done).catch(() => copyTextFallback(link, done));
    } else {
      copyTextFallback(link, done);
    }
  });
  ["flashOverlay", "dictOverlay", "writeOverlay", "statsOverlay", "calOverlay", "helpOverlay", "profileOverlay", "shareOverlay", "pickerOverlay", "contactOverlay", "tourOverlay"].forEach(id => {
    const ov = $(id);
    if (ov) ov.addEventListener("click", e => { if (e.target === ov) { ov.hidden = true; navDrop(navKeyForOverlay(id)); } });
  });
  if (si) si.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(applyFilters, 150);
  });
  if (lqb) lqb.addEventListener("click", () => {
    if (reviewMode) startReviewQuiz();
    else if (categoryMode) startCategoryQuiz();
    else if (activeLevel) startQuiz(activeLevel.number);
  });
  const lcb = $("levelCatsBtn");
  if (lcb) lcb.addEventListener("click", openLevelCats);
  const lfb = $("levelFlashBtn");
  if (lfb) lfb.addEventListener("click", () => openLevelFlashcards());
  const qbObs = $("levelQuizBtn");
  if (qbObs && typeof MutationObserver !== "undefined") new MutationObserver(() => syncLevelCatsBtn()).observe(qbObs, { attributes: true, attributeFilter: ["style"] });
  if (scb) scb.addEventListener("click", closeSettings);
  if (so) so.addEventListener("click", e => { if (e.target === so) closeSettings(); });
  if (wo) wo.addEventListener("click", e => { if (e.target === wo) closeWelcome(); });
  if (wcb) wcb.addEventListener("click", closeWelcome);
  if (wab) wab.addEventListener("click", showWelcome);
  document.querySelectorAll(".lang-btn").forEach(b => {
    b.addEventListener("click", () => chooseLanguage(b.dataset.lang));
  });
  bindTelegramBtn();
  document.querySelectorAll(".welcome-btn").forEach(b => {
    b.addEventListener("click", () => welcomeGo(b.dataset.go));
  });
  document.addEventListener("click", function (e) {
    const closer = e.target.closest ? e.target.closest("[data-close]") : null;
    if (closer) {
      const ov = $(closer.dataset.close);
      if (ov) { ov.hidden = true; navDrop(navKeyForOverlay(closer.dataset.close)); }
      return;
    }
    const btn = e.target.closest ? e.target.closest(".audio-btn") : null;
    if (btn && btn.dataset.say) {
      e.preventDefault();
      const rate = btn.dataset.rate ? parseFloat(btn.dataset.rate) : undefined;
      if (btn.dataset.convSp) { playConvLine(btn.dataset.say, btn.dataset.convSp, btn, rate); return; }
      if (btn.classList.contains("case-audio-btn")) { playAudioFile(btn.dataset.say, btn, null, rate); return; }
      speakGerman(btn.dataset.say, btn, rate, btn.dataset.art || undefined);
      return;
    }
    const fbb = e.target.closest ? e.target.closest(".flag-btn") : null;
    if (fbb && fbb.dataset.flag) {
      e.preventDefault();
      toggleFlagReview(fbb.dataset.flag);
      return;
    }
    const kbb = e.target.closest ? e.target.closest(".known-btn") : null;
    if (kbb && kbb.dataset.known) {
      e.preventDefault();
      toggleKnown(kbb.dataset.known);
      return;
    }
    const lb = e.target.closest ? e.target.closest(".learn-btn") : null;
    if (lb && lb.dataset.learn) {
      e.preventDefault();
      toggleLearned(lb.dataset.learn, lb);
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      const pkEl = $("pickerOverlay");
      const soEl = $("settingsOverlay");
      const woEl = $("welcomeOverlay");
      if (pkEl && !pkEl.hidden) { closePicker(); return; }
      if (soEl && !soEl.hidden) { closeSettings(); return; }
      if (woEl && !woEl.hidden) { closeWelcome(); return; }
      if (quiz) closeQuiz();
      else closeSidebar();
      return;
    }
    if (!quiz) return;
    const q = quiz.questions[quiz.index];
    if (q.chosen === null && ["1", "2", "3", "4"].indexOf(e.key) !== -1) {
      const idx = parseInt(e.key, 10) - 1;
      if (idx < q.options.length) answerQuiz(idx);
    } else if (q.chosen !== null && e.key === "Enter") {
      nextQuizQuestion();
    }
  });
  if ("speechSynthesis" in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }
}

function finishBoot() {
  const loading = $("bootLoading");
  if (loading) loading.remove();
  document.documentElement.classList.remove("booting", "pre-dark", "pre-amoled", "pre-light");
  document.body.classList.remove("booting");
  const main = document.querySelector("main.main");
  if (main) main.removeAttribute("aria-busy");
}
function init() {
  applySettings();
  buildSidebar();
  migrateFsrs();
  scheduleGlobalSearchIndex();
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flushFsrsSave(); });
  window.addEventListener("pagehide", flushFsrsSave);
  updateStreakBadge();
  updateAvatarDisplays();
  initSidebarSwipe();
  initSidebarOpenSwipe();
  const firstWithData = LEVELS.find(l => l.words.length > 0) || LEVELS[0];
  lastViewPaused = true;
  switchLevel(firstWithData.number);
  lastViewPaused = false;
  bindEvents();
  if (window.PROD) PROD_init();
  normalizeProdRow();
  normalizeSearchFields();
  normalizeDialogHeads();
  startSearchObserver();
  if (!settings.lang) {
    const ov = $("langOverlay");
    if (ov) ov.hidden = false;
    finishBoot();
    return;
  }
  applyLanguage();
  openHome(true);
  finishBoot();
}

let homeMode = false;
let reviewCenterMode = false;
let reviewFilter = "all";
let reviewCenterItems = [];
function mistakesApi() {
  return (typeof window !== "undefined" && window.DeVocMistakes && typeof window.DeVocMistakes.list === "function") ? window.DeVocMistakes : null;
}
function mistakesList() {
  const api = mistakesApi();
  if (!api) return [];
  try {
    const out = api.list();
    return Array.isArray(out) ? out.filter(x => x && typeof x === "object") : [];
  } catch (e) { return []; }
}
function mistakesCounts() {
  const api = mistakesApi();
  const list = mistakesList();
  let total = list.length;
  if (api && typeof api.counts === "function") {
    try {
      const c = api.counts();
      if (typeof c === "number") total = c;
      else if (c && typeof c.active === "number") total = c.active;
      else if (c && typeof c.due === "number") total = c.due;
      else if (c && typeof c.total === "number") total = c.total;
      else if (c && typeof c.count === "number") total = c.count;
    } catch (e) {}
  }
  const bySource = {};
  const bySkill = {};
  list.forEach(m => {
    const s = String(m.source || "quiz");
    const k = String(m.skill || "words");
    bySource[s] = (bySource[s] || 0) + 1;
    bySkill[k] = (bySkill[k] || 0) + 1;
  });
  return { total: total, bySource: bySource, bySkill: bySkill, list: list };
}
function mistakeHash(s) {
  let h = 7;
  const str = String(s || "");
  for (let i = 0; i < str.length; i++) h = ((h * 31) + str.charCodeAt(i)) >>> 0;
  return h.toString(36);
}
function recordMistake(entry) {
  if (!entry || typeof entry !== "object") return null;
  const source = String(entry.source || "quiz");
  const skill = String(entry.skill || "words");
  const key = String(entry.key || entry.audioKey || entry.correct || entry.prompt || "");
  const prompt = String(entry.prompt || "");
  const correct = String(entry.correct || "");
  if (!prompt && !correct && !key) return null;
  const normalized = {
    id: String(entry.id || (source + ":" + mistakeHash(source + "|" + skill + "|" + key + "|" + prompt + "|" + correct))),
    source: source,
    key: key,
    prompt: prompt,
    chosen: String(entry.chosen == null ? "" : entry.chosen),
    correct: correct,
    explanationFa: String(entry.explanationFa || entry.explanation_fa || ""),
    explanationEn: String(entry.explanationEn || entry.explanation_en || ""),
    audioKey: String(entry.audioKey || (key && typeof audioFileFor === "function" && audioFileFor(key) ? key : "")),
    skill: skill
  };
  const api = mistakesApi();
  let saved = normalized;
  if (api && typeof api.record === "function") {
    try { saved = api.record(normalized) || normalized; } catch (e) {}
  }
  updateReviewBadge();
  return saved;
}
window.DeVocRecordMistake = recordMistake;
window.DeVocCasesGate = casesGate;
function updateReviewBadge() {
  const n = srsDueWords().length + mistakesCounts().total;
  ["reviewCenterBadge", "bottomReviewBadge"].forEach(id => {
    const badge = $(id);
    if (!badge) return;
    badge.hidden = n === 0;
    badge.textContent = n ? num(n) : "";
  });
}
let currentNavDest = "";
let navDestBeforeSettings = "";
function bottomDestForNav(target) {
  const head = String(target || "").split(":")[0];
  if (head === "home" || head === "today" || head === "grammar" || head === "cases" || head === "settings") return head;
  if (head === "words" || head === "levelcats" || head === "categories" || head === "cat") return "words";
  if (head === "grammar-ch" || head === "grammar-micro") return "grammar";
  if (head === "plant") return "today";
  return "";
}
function syncNavCurrent(dest) {
  const target = String(dest || "");
  if (target === "settings" && currentNavDest && currentNavDest !== "settings") navDestBeforeSettings = currentNavDest;
  if (target) currentNavDest = target;
  document.querySelectorAll("[data-nav]").forEach(el => {
    const on = el.dataset.nav === target;
    el.classList.toggle("active", on);
    if (on) el.setAttribute("aria-current", "page");
    else el.removeAttribute("aria-current");
  });
  document.querySelectorAll(".level-tile[data-level]").forEach(el => {
    const on = target === "words:" + el.dataset.level || target === "levelcats:" + el.dataset.level;
    el.classList.toggle("active", on);
    if (on) el.setAttribute("aria-current", "page");
    else el.removeAttribute("aria-current");
  });
  document.querySelectorAll("[data-grammar-menu-progress]").forEach(el => {
    const on = target === "grammar:" + el.dataset.grammarMenuProgress;
    el.classList.toggle("active", on);
    if (on) el.setAttribute("aria-current", "page");
    else el.removeAttribute("aria-current");
  });
  document.querySelectorAll("[data-grammar-sublevel]").forEach(el => {
    const on = target === "grammar:" + el.dataset.grammarSublevel;
    el.classList.toggle("active", on);
    el.setAttribute("aria-pressed", on ? "true" : "false");
    if (on) el.setAttribute("aria-current", "page");
    else el.removeAttribute("aria-current");
  });
  const sectionFor = { difficult: "review", matching: "practice", stats: "practice", flashcards: "practice", dictation: "practice", speed: "practice", writing: "practice", prod: "practice", dailylife: "dailylife", sentences: "dailylife", casual: "dailylife", swear: "dailylife", catch: "dailylife", categories: "levels", cat: "levels" };
  const head = target.split(":")[0];
  let section = sectionFor[head] || "";
  if (head === "words" || head === "levelcats") section = "levels";
  if (head === "grammar" || head === "grammar-ch" || head === "grammar-micro") section = "grammar";
  if (head === "cases") section = "cases";
  if (section && typeof setSectionOpen === "function") setSectionOpen(section, true);
  const bottomTarget = bottomDestForNav(target);
  document.querySelectorAll("[data-bottom-go]").forEach(el => {
    const on = !!bottomTarget && el.dataset.bottomGo === bottomTarget;
    el.classList.toggle("active", on);
    if (on) el.setAttribute("aria-current", "page");
    else el.removeAttribute("aria-current");
  });
  updateReviewBadge();
}
function restoreNavAfterSettings() {
  const back = navDestBeforeSettings && navDestBeforeSettings !== "settings" ? navDestBeforeSettings : "";
  navDestBeforeSettings = "";
  if (back) { syncNavCurrent(back); return; }
  if (homeMode) syncNavCurrent("home");
  else if (todayMode) syncNavCurrent("today");
  else if (typeof casesMode !== "undefined" && casesMode) syncNavCurrent("cases:" + (typeof casesPartId === "function" ? casesPartId() : "teach"));
  else if (grammarMode && activeGrammar) syncNavCurrent("grammar:" + activeGrammar.lv);
  else if (activeLevel && activeLevel.number) syncNavCurrent("words:" + activeLevel.number);
  else syncNavCurrent("home");
}
function decorateSidebar() {
  document.querySelectorAll(".side-section").forEach(sec => sec.classList.add("side-group"));
  document.querySelectorAll("#sidebar .side-btn, #sidebar .side-settings-btn, #sidebar .cat-menu-btn, #sidebar .quiz-menu-btn, #sidebar .level-tile, #sidebar .side-about-btn").forEach(el => {
    el.classList.add("side-subrow");
    const label = (el.textContent || "").replace(/\s+/g, " ").trim();
    if (label) el.setAttribute("title", label);
    const ic = el.querySelector(".icon");
    if (ic) ic.classList.add("side-subicon", "side-row-icon");
    el.querySelectorAll(":scope > span:not(.icon):not(.cat-count):not(.side-badge):not(.level-num):not(.level-info)").forEach(sp => sp.classList.add("side-row-label"));
    el.querySelectorAll(".cat-count").forEach(c => c.classList.add("side-badge"));
  });
  document.querySelectorAll(".level-tile[data-level]").forEach(el => { el.dataset.nav = "words:" + el.dataset.level; });
  document.querySelectorAll("[data-grammar-menu-progress]").forEach(el => { el.dataset.nav = "grammar:" + el.dataset.grammarMenuProgress; });
  const examIcons = ["award", "target", "book", "file", "message", "chat", "zap"];
  document.querySelectorAll("#examWrap .side-btn").forEach((el, idx) => {
    el.classList.add("side-subrow");
    if (!el.dataset.nav) el.dataset.nav = "exam:" + idx;
    if (!el.querySelector(".icon")) {
      const span = document.createElement("span");
      span.innerHTML = icon(examIcons[idx] || "award", "nav-icon side-subicon side-row-icon");
      el.prepend(span.firstChild);
    } else {
      el.querySelector(".icon").classList.add("side-row-icon");
    }
    el.querySelectorAll(":scope > span:not(.icon)").forEach(sp => sp.classList.add("side-row-label"));
  });
  document.querySelectorAll("#practiceWrap .side-btn, #dailyLifeWrap .cat-menu-btn, #reviewWrap .side-btn, #casesMenuWrap .side-btn").forEach(el => {
    el.classList.add("side-subrow");
    const ic = el.querySelector(".icon");
    if (ic) ic.classList.add("side-subicon", "side-row-icon");
    el.querySelectorAll(":scope > span:not(.icon):not(.cat-count):not(.side-badge)").forEach(sp => sp.classList.add("side-row-label"));
  });
  syncTopbarLabels();
}
function syncTopbarLabels() {
  const pairs = [["homeBtn", t("homeTitle")], ["profileBtn", t("goProfile")], ["calBtn", t("navCalendar")], ["themeBtn", t("navTheme")], ["hamburgerBtn", t("navMenu")]];
  pairs.forEach(pair => {
    const el = $(pair[0]);
    if (!el) return;
    el.setAttribute("aria-label", pair[1]);
    el.setAttribute("title", pair[1]);
  });
  const dh = $("drawerHandle");
  if (dh) dh.setAttribute("aria-label", t("navMenu"));
  const bn = $("bottomNav");
  if (bn) bn.setAttribute("aria-label", t("primaryNav"));
  const sb = $("sidebar");
  if (sb) sb.setAttribute("aria-label", t("navMenu"));
  document.querySelectorAll(".overlay").forEach(ov => ov.classList.add("dialog-backdrop", "dialog-opaque"));
  document.querySelectorAll(".overlay-panel").forEach(panel => panel.classList.add("dialog-panel"));
}
const PATH_STORE_KEY = "de-path-v1";
const PATH_PENDING_KEY = "de-path-pending-v1";
function pathMigrateUnitIndex(oldIndex) {
  const oldCounts = [17, 12, 11, 8, 10, 11, 6, 5, 5, 4];
  const newCounts = (window.CURRICULUM && window.CURRICULUM.pathSectionUnits) || oldCounts;
  let rest = oldIndex;
  for (let s = 0; s < oldCounts.length; s++) {
    if (rest < oldCounts[s]) {
      const newStart = newCounts.slice(0, s).reduce((a, b) => a + b, 0);
      if (rest === oldCounts[s] - 1) return newStart + newCounts[s] - 1;
      return newStart + Math.min(newCounts[s] - 1, Math.floor(rest / oldCounts[s] * newCounts[s]));
    }
    rest -= oldCounts[s];
  }
  return oldIndex;
}
let pathStoreCacheRaw = null;
let pathStoreCacheObj = null;
function loadPathStore() {
  try {
    const raw = localStorage.getItem(PATH_STORE_KEY) || "{}";
    if (pathStoreCacheObj && raw === pathStoreCacheRaw) return pathStoreCacheObj;
    const o = JSON.parse(raw);
    if (o && typeof o === "object") {
      const store = { v: 2, done: o.done && typeof o.done === "object" ? o.done : {}, xpAwarded: o.xpAwarded && typeof o.xpAwarded === "object" ? o.xpAwarded : {}, ex: o.ex && typeof o.ex === "object" ? o.ex : {}, parts: o.parts && typeof o.parts === "object" ? o.parts : {}, baseline: o.baseline ? 1 : 0, verifiedThrough: typeof o.verifiedThrough === "number" ? o.verifiedThrough : -1 };
      if (o.v !== 2) {
        const remap = bag => {
          const out = {};
          Object.keys(bag).forEach(k => {
            const m = /^u(\d+)-(\d+)$/.exec(k);
            out[m ? "u" + pathMigrateUnitIndex(parseInt(m[1], 10)) + "-" + m[2] : k] = bag[k];
          });
          return out;
        };
        store.done = remap(store.done);
        store.parts = remap(store.parts);
        store.xpAwarded = remap(store.xpAwarded);
        if (store.verifiedThrough >= 0) store.verifiedThrough = pathMigrateUnitIndex(store.verifiedThrough);
      }
      pathStoreCacheRaw = raw;
      pathStoreCacheObj = store;
      return store;
    }
  } catch (e) {}
  return { v: 2, done: {}, xpAwarded: {}, ex: {}, baseline: 0, verifiedThrough: -1 };
}
function savePathStore(o) {
  try {
    const raw = JSON.stringify(o);
    localStorage.setItem(PATH_STORE_KEY, raw);
    pathStoreCacheRaw = raw;
    pathStoreCacheObj = o;
  } catch (e) {}
}
function loadPathPending() {
  try {
    const o = JSON.parse(localStorage.getItem(PATH_PENDING_KEY) || "null");
    if (o && typeof o === "object" && o.nodeId) return o;
  } catch (e) {}
  return null;
}
function savePathPending(o) {
  try {
    if (o) localStorage.setItem(PATH_PENDING_KEY, JSON.stringify(o));
    else localStorage.removeItem(PATH_PENDING_KEY);
  } catch (e) {}
}
function pathClamp01(x) { return Math.max(0, Math.min(1, x || 0)); }
function pathScoreText(x) {
  const v = Math.round((x || 0) * 10) / 10;
  return num(v);
}
function pathLessonTitle(unit) {
  const names = (window.CURRICULUM && window.CURRICULUM.lessonNames) || [];
  const pair = names[unit.index] || [];
  return settings.lang === "en" ? (pair[1] || "") : (pair[0] || "");
}
function pathLessonName(unit) {
  return t("pathLesson", { a: num(unit.index + 1), b: pathLessonTitle(unit) });
}
function pathGoalKey(section) {
  const map = { 1: "pathGoalA11", 2: "pathGoalA12", 3: "pathGoalA21", 4: "pathGoalA22", 5: "pathGoalB11", 6: "pathGoalB12", 7: "pathGoalB21", 8: "pathGoalB22", 9: "pathGoalC11", 10: "pathGoalC12" };
  return map[section] || "pathGoalA11";
}
function pathCaseFor(unit) {
  if (unit.section === 1 && unit.unitInSection === 0) return "nominativ";
  if (unit.section === 1 && unit.final) return "akkusativ";
  if (unit.section === 2 && unit.unitInSection === 0) return "dativ";
  if (unit.section === 5 && unit.unitInSection === 0) return "genitiv";
  if (unit.section >= 5 && unit.unitInSection % 3 === 2) return "drill";
  return "";
}
function pathContext() {
  const learnedByVol = {};
  LEVELS.forEach(l => { learnedByVol[l.number] = l.words.filter(w => learned.has(w.d)).length; });
  const convDone = loadConvDone();
  const ach = loadAchievements();
  const storiesDone = new Set(Array.isArray(ach.storiesDone) ? ach.storiesDone : []);
  const examStore = EXAM_loadStore();
  const readingDoneByBand = {};
  ["A1", "A2", "B1", "B2", "C1"].forEach(band => {
    const texts = EXAM_readingTexts().filter(tx => tx.level === band);
    const stories = STORIES.filter(s => s.level === band);
    let n = 0;
    texts.forEach(tx => { if (typeof examStore.reading[tx.id] === "number") n++; });
    stories.forEach(s => { if (storiesDone.has(s.id)) n++; });
    readingDoneByBand[band.toLowerCase()] = n;
  });
  return {
    learnedByVol: learnedByVol,
    convDone: convDone,
    ach: ach,
    storiesDone: storiesDone,
    quizStats: loadQuizStats(),
    readingDoneByBand: readingDoneByBand,
    due: srsDueWords().length,
    mistakes: mistakesCounts().total
  };
}
function pathConvPool(band) {
  const convs = CONVERSATIONS.filter(c => c.level === band).map(c => ({ kind: "conv", id: c.id, title: convTitle(c) }));
  const stories = STORIES.filter(s => s.level === band.toUpperCase()).map(s => ({ kind: "story", id: s.id, title: settings.lang === "en" ? s.title_en : s.title_fa }));
  return convs.concat(stories);
}
function pathNodes() {
  const store = loadPathStore();
  const ctx = pathContext();
  const units = window.CURRICULUM && window.CURRICULUM.pathUnits ? window.CURRICULUM.pathUnits() : [];
  const xpTable = (window.CURRICULUM && window.CURRICULUM.pathXp) || {};
  const nodes = [];
  units.forEach(unit => {
    const convEntry = pathConvAssignment()[unit.index];
    const convItem = convEntry ? { kind: "conv", id: convEntry.conv.id, title: convTitle(convEntry.conv), generated: !!convEntry.conv.generated } : null;
    for (let slot = 0; slot < 10; slot++) {
      let type = ["words", "grammar", "conv", "matching", "flash", "reading", "writing", "speaking", "review", "exam"][slot];
      if (slot === 5 && unit.index % 2 === 1) type = "dictation";
      if (slot === 7) {
        const kase = pathCaseFor(unit);
        if (kase) type = "cases";
        else if (unit.index % 2 === 1) type = "listening";
      }
      const id = "u" + unit.index + "-" + slot;
      let fraction = 0;
      if (type === "words") {
        fraction = pathCoverageFraction(unit, 0);
      } else if (type === "grammar") {
        const dose = unit.dose;
        if (doseDone(dose)) fraction = 1;
        else {
          const found = grammarChapterById(dose.chapter);
          const total = found ? grammarChapterBlockCount(found.ch) : 0;
          const step = total ? Math.max(0, Math.min(total, parseInt(loadMicro().grammar[dose.chapter], 10) || 0)) : 0;
          const f = total ? step / total : 0;
          fraction = pathClamp01((f - (dose.dose - 1) / dose.doses) * dose.doses);
        }
      } else if (type === "conv") {
        if (convItem && !convItem.generated) fraction = ctx.convDone[convItem.id] ? 1 : 0;
      } else if (type === "matching") {
        fraction = pathCoverageFraction(unit, slot);
      } else if (type === "flash") {
        fraction = Math.max(pathCoverageFraction(unit, slot), Math.min(0.99, pathClamp01(((ctx.ach.flashKnown || 0) - unit.index * 5) / 5)));
      } else if (type === "reading") {
        fraction = 0;
      } else if (type === "dictation" || type === "listening") {
        fraction = Math.max(pathCoverageFraction(unit, slot), Math.min(0.99, pathClamp01(((ctx.ach.dictCorrect || 0) - unit.index * 5) / 5)));
      } else if (type === "writing") {
        fraction = Math.min(0.99, pathClamp01(((ctx.ach.writingCorrect || 0) - unit.index * 3) / 3));
      } else if (type === "review") {
        fraction = ctx.due === 0 && ctx.mistakes === 0 && learned.size > 0 && pathCoverageFraction(unit, 0) > 0 ? 1 : 0;
      } else if (type === "exam") {
        const st = ctx.quizStats["path-exam-u" + unit.index];
        if (st && (parseInt(st.total, 10) || 0) > 0) fraction = (parseInt(st.best, 10) || 0) / (parseInt(st.total, 10) || 1) >= 0.6 ? 1 : 0;
      }
      if (store.done[id] || unit.index <= store.verifiedThrough) fraction = 1;
      const xp = type === "exam" && unit.final ? (xpTable.sectionExam || 50) : (xpTable[type] || 10);
      nodes.push({
        id: id, unit: unit, slot: slot, type: type, xp: xp, fraction: fraction,
        done: fraction >= 1, convItem: type === "conv" ? convItem : null,
        kase: type === "cases" ? pathCaseFor(unit) : "", state: "locked"
      });
    }
  });
  const pl = loadPlacement();
  const startSection = pl && pl.level ? pl.level : 1;
  let current = nodes.find(n => !n.done && n.unit.section >= startSection) || nodes.find(n => !n.done) || null;
  nodes.forEach(n => {
    if (n.done) n.state = "done";
    else if (current && n.id === current.id) n.state = "current";
    else if (current && n.unit.index < current.unit.index) n.state = "available";
    else if (current && n.unit.index === current.unit.index && n.type !== "exam") n.state = "available";
    else if (current && n.unit.index === current.unit.index && n.type === "exam" && nodes.filter(x => x.unit.index === n.unit.index && x.type !== "exam").every(x => x.done)) n.state = "available";
    else n.state = "locked";
  });
  let storeChanged = false;
  if (!store.baseline) {
    nodes.forEach(n => { if (n.done && !store.xpAwarded[n.id]) { store.xpAwarded[n.id] = 1; storeChanged = true; } });
    store.baseline = 1;
    storeChanged = true;
  } else {
    nodes.forEach(n => {
      if (n.done && !store.xpAwarded[n.id]) {
        store.xpAwarded[n.id] = 1;
        storeChanged = true;
        awardPathXp(n.xp);
      }
    });
  }
  if (storeChanged) savePathStore(store);
  return { nodes: nodes, units: units, current: current, store: store };
}
function awardPathXp(amount) {
  const xp = loadXp();
  const today = window.FSRS ? window.FSRS.dateStr(fsrsDay()) : fmtDate(new Date());
  xp.total = (xp.total || 0) + amount;
  xp.today = (xp.byDay[today] || 0) + amount;
  xp.byDay[today] = xp.today;
  const week = weekXp();
  if (week.thisWeek > (xp.bestWeek || 0)) xp.bestWeek = week.thisWeek;
  scheduleXpSave();
  if (typeof recordActivity === "function") recordActivity();
}
function germanScore() {
  const p = pathNodes();
  let weightedDone = 0;
  let weightedTotal = 0;
  let done = 0;
  p.nodes.forEach(n => {
    weightedDone += n.unit.weight * n.fraction;
    weightedTotal += n.unit.weight;
    if (n.done) done++;
  });
  const score = weightedTotal ? Math.round((weightedDone / weightedTotal) * 1000) / 10 : 0;
  const current = p.current;
  return {
    score: Math.min(100, score), done: done, total: p.nodes.length,
    current: current, level: current ? current.unit.index + 1 : p.units.length,
    code: current ? current.unit.code : "C1.2", units: p.units, nodes: p.nodes
  };
}
function pathNodeTitle(node) {
  if (node.type === "exam" && node.unit.final) return t("pathTypeSectionExam");
  const map = { words: "pathTypeWords", grammar: "pathTypeGrammar", conv: "pathTypeConv", matching: "pathTypeMatching", flash: "pathTypeFlash", reading: "pathTypeReading", dictation: "pathTypeDictation", writing: "pathTypeWriting", speaking: "pathTypeSpeaking", listening: "pathTypeListening", cases: "pathTypeCases", review: "pathTypeReview", exam: "pathTypeExam" };
  return t(map[node.type] || "pathTypeWords");
}
function pathNodeTeach(node) {
  const en = settings.lang === "en";
  if (node.type === "grammar") {
    const found = grammarChapterById(node.unit.dose.chapter);
    return t("pathTeachGrammar", { a: found ? (en ? found.ch.title_en : found.ch.title_fa) : "" });
  }
  if (node.type === "conv" && node.convItem) {
    return t("pathTeachConv", { a: node.convItem.title || "" });
  }
  if (node.type === "words" || node.type === "flash" || node.type === "matching" || node.type === "dictation" || node.type === "listening") {
    const slot = node.type === "words" ? 0 : node.slot;
    const chunk = pathChunkWords(node.unit);
    const doneCount = Math.round(pathCoverageFraction(node.unit, slot) * chunk.length);
    const map2 = { words: "pathTeachWords", matching: "pathTeachMatching", flash: "pathTeachFlash", dictation: "pathTeachDictation", listening: "pathTeachListening" };
    return t(map2[node.type]) + " " + t("pathSessionInfo", { a: num(doneCount), b: num(chunk.length), c: num(pathSessionCount(node.unit)), d: num(pathSessionSize(node.unit)) });
  }
  if (node.type === "cases") {
    const map = { nominativ: "pathCaseNom", akkusativ: "pathCaseAkk", dativ: "pathCaseDat", genitiv: "pathCaseGen", drill: "pathCaseDrill" };
    return t("pathTeachCases", { a: t(map[node.kase] || "pathCaseDrill") });
  }
  if (node.type === "exam") return t(node.unit.final ? "pathTeachSectionExam" : "pathTeachExam") + " " + t("pathExamPass", { a: num(60) });
  const map = { words: "pathTeachWords", matching: "pathTeachMatching", flash: "pathTeachFlash", reading: "pathTeachReading", dictation: "pathTeachDictation", writing: "pathTeachWriting", speaking: "pathTeachSpeaking", listening: "pathTeachListening", review: "pathTeachReview" };
  return t(map[node.type] || "pathTeachWords");
}
function pathNodeIcon(node) {
  const map = { words: "book", grammar: "type", conv: "chat", matching: "shuffle", flash: "cards", reading: "bookOpen", dictation: "headphones", writing: "pen", speaking: "mic", listening: "headphones", cases: "scale", review: "review", exam: "trophy" };
  return map[node.type] || "book";
}
function pathNodeStateClass(node) {
  if (node.done) return "is-done is-shining";
  if (node.state === "current") return "is-current";
  if (node.state === "locked") return "is-upcoming is-muted";
  return "is-available";
}
function pathRecordParts(nodeId, doneParts, totalParts) {
  if (!nodeId || !totalParts) return;
  const store = loadPathStore();
  if (!store.parts) store.parts = {};
  const prev = store.parts[nodeId] || {};
  const total = Math.max(1, parseInt(totalParts, 10) || 1);
  const done = Math.max(0, Math.min(total, parseInt(doneParts, 10) || 0));
  store.parts[nodeId] = { done: Math.max(done, Math.min(total, parseInt(prev.done, 10) || 0)), total: total };
  savePathStore(store);
}
function pathNodeParts(node) {
  const unit = node.unit;
  const stored = (loadPathStore().parts || {})[node.id] || {};
  let total = 1;
  let derived = 0;
  if (node.type === "words" || node.type === "matching" || node.type === "flash" || node.type === "dictation" || node.type === "listening") {
    total = pathSessionCount(unit);
    derived = Math.floor(pathClamp01(node.fraction) * total);
  } else if (node.type === "grammar") {
    const dose = unit.dose;
    const found = grammarChapterById(dose.chapter);
    const blocks = found ? grammarChapterBlockCount(found.ch) : 0;
    const startStep = Math.floor(blocks * (dose.dose - 1) / dose.doses);
    const endStep = Math.max(startStep + 1, Math.ceil(blocks * dose.dose / dose.doses));
    total = Math.max(1, endStep - startStep);
    const storedStep = Math.max(0, Math.min(blocks, parseInt(loadMicro().grammar[dose.chapter], 10) || 0));
    derived = Math.max(0, Math.min(total, storedStep - startStep));
    if (typeof grammarDoseSession !== "undefined" && grammarDoseSession && grammarDoseSession.doseId === dose.id) {
      derived = Math.max(derived, Math.min(total, grammarDoseSession.answered || 0));
    }
    if (doseDone(dose)) derived = total;
  } else if (node.type === "conv") {
    const conv = pathConvForUnit(unit);
    total = conv ? Math.max(1, conv.steps.filter(st => st.choice).length) : 1;
  } else if (node.type === "reading") {
    const sentences = pathReadingCount(unit);
    total = sentences + Math.min(2, sentences);
  } else if (node.type === "writing") {
    total = pathWritingCount(unit);
  } else if (node.type === "cases") {
    total = typeof casesPathQuestionCount === "function" ? casesPathQuestionCount(unit) : Math.max(6, Math.min(12, Math.round(pathChunkWords(unit).length / 9)));
  } else if (node.type === "review") {
    const mistakes = mistakesCounts().total;
    total = mistakes > 0 ? Math.min(8, mistakes) : 5;
  } else if (node.type === "exam") {
    total = Math.max(10, Math.min(14, Math.round(pathChunkWords(unit).length / 8) + 4));
  } else {
    total = 1;
  }
  if (stored.total && (node.type === "reading" || node.type === "review" || node.type === "exam" || node.type === "conv" || node.type === "cases" || node.type === "writing")) {
    total = Math.max(1, parseInt(stored.total, 10) || total);
  }
  let done = Math.max(derived, Math.min(total, parseInt(stored.done, 10) || 0));
  if (node.done) done = total;
  done = Math.max(0, Math.min(total, done));
  return { done: done, total: total };
}
function pathPartsText(node) {
  const parts = pathNodeParts(node);
  return t("pathParts", { a: num(parts.done), b: num(parts.total) });
}
function pathNodeRingHtml(node) {
  const parts = pathNodeParts(node);
  const total = parts.total;
  const radius = 35;
  const circumference = 2 * Math.PI * radius;
  const gap = total > 1 ? Math.min(5, circumference / total * 0.18) : 0;
  const segment = circumference / total;
  let circles = "";
  for (let i = 0; i < total; i++) {
    const state = i < parts.done ? "done" : (i === parts.done && !node.done && node.state !== "locked" ? "current" : "todo");
    const length = Math.max(1, segment - gap);
    circles += "<circle class=\"path-ring-seg " + state + "\" cx=\"40\" cy=\"40\" r=\"" + radius + "\" stroke-dasharray=\"" + length.toFixed(2) + " " + (circumference - length).toFixed(2) + "\" stroke-dashoffset=\"" + (-i * segment).toFixed(2) + "\"></circle>";
  }
  return "<span class=\"path-node-ring\" data-parts-done=\"" + parts.done + "\" data-parts-total=\"" + total + "\" aria-hidden=\"true\"><svg viewBox=\"0 0 80 80\" focusable=\"false\">" + circles + "</svg></span>";
}
function pathSnapshot() {
  const ach = loadAchievements();
  return {
    xp: loadXpSafe().total || 0, learned: learned.size,
    flashKnown: ach.flashKnown || 0, dictCorrect: ach.dictCorrect || 0,
    writingCorrect: ach.writingCorrect || 0, correctAnswers: ach.correctAnswers || 0,
    convDone: Object.keys(loadConvDone()).length,
    due: srsDueWords().length, mistakes: mistakesCounts().total
  };
}
function pathMarkDone(nodeId) {
  const store = loadPathStore();
  if (!store.done[nodeId]) {
    store.done[nodeId] = Date.now();
    savePathStore(store);
  }
}
function pathCheckPending() {
  const pending = loadPathPending();
  if (!pending) return;
  const p = pathNodes();
  const node = p.nodes.find(n => n.id === pending.nodeId);
  if (!node) { savePathPending(null); return; }
  if (node.done) {
    if (pending.gateThrough !== undefined && pending.gateThrough !== null && node.type === "exam") {
      const store = loadPathStore();
      if (pending.gateThrough > store.verifiedThrough) {
        store.verifiedThrough = pending.gateThrough;
        p.nodes.forEach(n => { if (n.unit.index <= pending.gateThrough) store.xpAwarded[n.id] = 1; });
        savePathStore(store);
      }
    }
    savePathPending(null);
    return;
  }
  const snap = pending.snapshot || {};
  const now = pathSnapshot();
  let complete = false;
  if (node.type === "matching" || node.type === "flash" || node.type === "dictation" || node.type === "listening") complete = pathCoverageFraction(node.unit, node.slot) >= 1;
  else if (node.type === "words") complete = pathCoverageFraction(node.unit, 0) >= 1;
  else if (node.type === "speaking") complete = true;
  else if (node.type === "review") complete = (now.due + now.mistakes) < ((snap.due || 0) + (snap.mistakes || 0)) || (now.due === 0 && now.mistakes === 0);
  else if (node.type === "exam") {
    const st = loadQuizStats()["path-exam-u" + node.unit.index];
    const attempts = st ? (parseInt(st.attempts, 10) || 0) : 0;
    if (attempts > (pending.examAttempts || 0)) { savePathPending(null); return; }
  }
  if (complete) {
    pathMarkDone(node.id);
    savePathPending(null);
  }
}
function buildPathExamQuestions(unit) {
  const chunk = pathChunkWords(unit);
  const qs = [];
  const wordCount = Math.max(3, Math.min(6, Math.round(chunk.length / 18)));
  pathTargetWords(unit, wordCount).forEach(w => {
    const ds = [];
    const seenMeaning = new Set([w.f, w.e]);
    pathSeededShuffle(chunk.filter(x => x.d !== w.d), unit.index + "-exam-" + w.d).forEach(x => {
      if (ds.length >= 3 || seenMeaning.has(x.f) || seenMeaning.has(x.e)) return;
      seenMeaning.add(x.f); seenMeaning.add(x.e); ds.push(x);
    });
    if (ds.length < 3) return;
    const options = shuffle([w].concat(ds)).map(x => settings.lang === "en" ? x.e : x.f);
    const correctText = settings.lang === "en" ? w.e : w.f;
    qs.push({ kind: "de2fa", prompt: wordDisplay(w), options: options, correctIndex: options.indexOf(correctText), word: w, chosen: null, explain_fa: "«" + wordDisplay(w) + "» به معنای «" + w.f + "» است. (English: " + w.e + ")", explain_en: "“" + wordDisplay(w) + "” means “" + w.e + "”. (Persian: " + w.f + ")" });
  });
  const found = grammarChapterById(unit.dose.chapter);
  if (found) {
    grammarQuestionsForChapter(found.lv.id, unit.dose.chapter).slice(0, 3).forEach(q => qs.push(q));
  }
  const reading = pathReadingData(unit);
  reading.sentences.slice(0, 2).forEach(function (x, xi) {
    const correctText = settings.lang === "en" ? x.e : x.f;
    const others = pathSeededShuffle(reading.sentences.filter(y => y !== x), unit.index + "-exam-rd-" + xi).slice(0, 3);
    const options = shuffle([correctText].concat(others.map(y => settings.lang === "en" ? y.e : y.f)));
    const glossHint = x.unknown.map(u => { const g = pathGlossFor(u); return g ? u.raw + " = " + g.fa + " / " + g.en : ""; }).filter(Boolean).join("؛ ");
    qs.push({ kind: "reading", prompt: t("pathReadingQ", { a: x.d }) + (glossHint ? " (" + glossHint + ")" : ""), options: options, correctIndex: options.indexOf(correctText), word: x.word, chosen: null, explain_fa: "«" + x.d + "» یعنی «" + x.f + "». (English: " + x.e + ")", explain_en: "“" + x.d + "” means “" + x.e + "”. (Persian: " + x.f + ")" });
  });
  const conv = pathConvForUnit(unit);
  if (conv) {
    const stepIdx = conv.steps.findIndex(st => st.choice && st.options && st.options.some(o => o.correct));
    if (stepIdx >= 0) {
      const step = conv.steps[stepIdx];
      const right = step.options.find(o => o.correct);
      const prev = stepIdx > 0 && !conv.steps[stepIdx - 1].choice ? conv.steps[stepIdx - 1] : null;
      const options = shuffle(step.options.map(o => o.d));
      const context = prev ? " «" + prev.d + "» (" + prev.f + " / " + prev.e + ")" : "";
      qs.push({ kind: "conv", prompt: t("pathExamConvQ") + context, options: options, correctIndex: options.indexOf(right.d), chosen: null, explain_fa: step.explain_fa || ("پاسخ درست: «" + right.d + "» — " + right.f), explain_en: step.explain_en || ("Correct answer: “" + right.d + "” — " + right.e) });
    }
  }
  if (unit.index > 0) {
    const prevUnit = pathUnitsAll()[unit.index - 1];
    if (prevUnit) {
      pathTargetWords(prevUnit, 2).forEach(function (w) {
        const prevChunk = pathChunkWords(prevUnit);
        const ds = [];
        const seenMeaning2 = new Set([w.f, w.e]);
        pathSeededShuffle(prevChunk.filter(x => x.d !== w.d), unit.index + "-exam-prev-" + w.d).forEach(x => {
          if (ds.length >= 3 || seenMeaning2.has(x.f) || seenMeaning2.has(x.e)) return;
          seenMeaning2.add(x.f); seenMeaning2.add(x.e); ds.push(x);
        });
        if (ds.length < 3) return;
        const correctText = settings.lang === "en" ? w.e : w.f;
        const options = shuffle([w].concat(ds)).map(x => settings.lang === "en" ? x.e : x.f);
        qs.push({ kind: "review", prompt: wordDisplay(w), options: options, correctIndex: options.indexOf(correctText), word: w, chosen: null, explain_fa: "«" + wordDisplay(w) + "» به معنای «" + w.f + "» است. (English: " + w.e + ")", explain_en: "“" + wordDisplay(w) + "” means “" + w.e + "”. (Persian: " + w.f + ")" });
      });
    }
  }
  const cap = Math.max(10, Math.min(14, Math.round(chunk.length / 8) + 4));
  return shuffle(qs).slice(0, cap);
}
function startPathExam(unit, gateThrough) {
  const qs = buildPathExamQuestions(unit);
  if (!qs.length) return;
  const st = loadQuizStats()["path-exam-u" + unit.index];
  savePathPending({
    nodeId: "u" + unit.index + "-9", snapshot: pathSnapshot(),
    examAttempts: st ? (parseInt(st.attempts, 10) || 0) : 0,
    gateThrough: gateThrough === undefined ? null : gateThrough
  });
  startQuiz({ id: "path-exam-u" + unit.index, title: t("pathTypeExam") + " — " + t("pathUnit", { a: num(unit.index + 1) }), questions: qs }, undefined, true);
}
let pathChunkCache = {};
function pathLessonWords(unit) {
  const cacheKey = unit.section + "-" + unit.unitInSection + "-" + (unit.unitsInSection || 1);
  if (pathChunkCache[cacheKey]) return pathChunkCache[cacheKey];
  const levelObj = LEVELS.find(l => l.number === unit.section) || LEVELS[0];
  const ordered = coreOrderedWords(levelObj.words);
  const unitsInSection = unit.unitsInSection || 1;
  const start = Math.floor(unit.unitInSection * ordered.length / unitsInSection);
  const end = Math.floor((unit.unitInSection + 1) * ordered.length / unitsInSection);
  const chunk = ordered.slice(start, end);
  pathChunkCache[cacheKey] = chunk;
  return chunk;
}
function pathUnitWords(unit, count) {
  const chunk = pathLessonWords(unit);
  const fresh = chunk.filter(w => !learned.has(w.d));
  const known = chunk.filter(w => learned.has(w.d));
  const rot = known.length ? known.length % known.length : 0;
  const ordered = fresh.concat(known.slice(rot), known.slice(0, rot));
  return ordered.slice(0, count || 10);
}
function openPathFlashcards(unit) {
  navPush("flashcards", navHide("flashOverlay"));
  syncNavCurrent("flashcards");
  const body = $("flashBody");
  body.innerHTML = "<div id=\"flashCard\" hidden></div>";
  recordLastView("flash");
  $("flashOverlay").hidden = false;
  closeSidebar();
  beginFlashcards(pathNextSessionWords(unit, 4), function () { openPathFlashcards(unit); });
  if (typeof flash !== "undefined" && flash) flash.pathUnit = unit;
}
function openPathDictation(unit) {
  navPush("dictation", navHide("dictOverlay"));
  syncNavCurrent("dictation");
  const body = $("dictBody");
  body.innerHTML = "<div id=\"dictCard\" hidden></div>";
  recordLastView("dict");
  $("dictOverlay").hidden = false;
  closeSidebar();
  const slot = unit.index % 2 === 1 ? 5 : 7;
  dict = { words: shuffle(pathNextSessionWords(unit, slot).slice()), index: 0, correct: 0, revealed: 0, answered: false, pathUnit: unit, pathSlot: slot };
  renderDictCard();
}
function openPathWriting(unit) {
  writingPathUnit = unit;
  navPush("writing", navHide("writeOverlay"));
  syncNavCurrent("writing");
  writingLevel = unit.section <= 2 ? "a1" : unit.section <= 4 ? "a2" : unit.section <= 6 ? "b1" : unit.section <= 8 ? "b2" : "c1";
  const body = $("writeBody");
  body.innerHTML = "<div id=\"writeCard\" hidden></div>";
  recordLastView("writing");
  $("writeOverlay").hidden = false;
  const writePanel = document.querySelector("#writeOverlay .overlay-panel");
  if (writePanel) writePanel.scrollTop = 0;
  closeSidebar();
  startWriting();
}
const PATH_BAND_ORDER = ["a1", "a2", "b1", "b2", "c1"];
const PATH_NAMES = new Set("amir lara berlin münchen hamburg köln frankfurt stuttgart düsseldorf leipzig dresden hannover nürnberg wien zürich deutschland österreich schweiz europa iran teheran persien whatsapp instagram google youtube facebook".split(" "));
const PATH_FRAME_GLOSS = {
  "wort": ["واژه", "word"], "wörter": ["واژه‌ها", "words"], "verb": ["فعل", "verb"],
  "lernen": ["یاد گرفتن", "to learn"], "lerne": ["یاد می‌گیرم", "I learn"], "lernst": ["یاد می‌گیری", "you learn"],
  "lernt": ["یاد می‌گیرد", "learns"], "kennen": ["شناختن", "to know"], "kenne": ["می‌شناسم", "I know"],
  "kennst": ["می‌شناسی", "you know"], "wichtig": ["مهم", "important"], "wichtiges": ["مهم", "important"],
  "neu": ["تازه", "new"], "neue": ["تازه", "new"], "gut": ["خوب", "good"], "genau": ["دقیقاً", "exactly"],
  "bedeutet": ["معنی می‌دهد", "means"], "lektion": ["درسنامه", "lesson"], "heute": ["امروز", "today"],
  "morgen": ["فردا", "tomorrow"], "weiter": ["ادامه", "further"], "viel": ["زیاد", "a lot"],
  "kann": ["می‌توانم", "I can"], "kannst": ["می‌توانی", "you can"], "richtig": ["درست", "correct"],
  "beispiel": ["مثال", "example"], "satz": ["جمله", "sentence"], "frage": ["سؤال", "question"],
  "antwort": ["پاسخ", "answer"], "zusammen": ["با هم", "together"], "diese": ["این", "this"],
  "dieser": ["این", "this"], "aus": ["از", "from"], "ist": ["است", "is"], "sind": ["هستند", "are"],
  "das": ["این/آن", "the/that"], "ein": ["یک", "a"], "eine": ["یک", "a"], "kein": ["هیچ", "no"],
  "keine": ["هیچ", "no"], "ich": ["من", "I"], "du": ["تو", "you"], "wir": ["ما", "we"],
  "es": ["آن", "it"], "ja": ["بله", "yes"], "nein": ["نه", "no"], "und": ["و", "and"],
  "aber": ["اما", "but"], "auch": ["هم", "also"], "sehr": ["خیلی", "very"], "was": ["چه", "what"],
  "wie": ["چطور", "how"], "hallo": ["سلام", "hello"], "danke": ["ممنون", "thank you"],
  "weil": ["چون", "because"], "gestern": ["دیروز", "yesterday"], "habe": ["دارم", "I have"],
  "gelernt": ["یاد گرفته‌ام", "learned"], "oft": ["اغلب", "often"], "gern": ["با میل", "gladly"],
  "der": ["حرف تعریف مذکر", "the (masculine)"], "die": ["حرف تعریف مؤنث", "the (feminine)"],
  "den": ["حرف تعریف مفعولی مذکر", "the (masculine accusative)"],
  "weiß": ["می‌دانم", "I know"], "alltag": ["زندگی روزمره", "everyday life"],
  "erklären": ["توضیح دادن", "to explain"], "würdest": ["می‌توانستی", "would you"],
  "geben": ["دادن", "to give"]
};
let pathScopeCache = null;
let pathManifestCache = {};
let pathConvAssignCache = null;
function pathNormTok(s) {
  return String(s || "").toLowerCase().replace(/ß/g, "ss").replace(/[^a-zäöü0-9-]/g, "");
}
function pathFoldTok(s) {
  return pathNormTok(s).replace(/äu/g, "au").replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u");
}
function pathTokens(s) {
  return String(s || "").toLowerCase().replace(/[.,!?;:„“"»«()\[\]]/g, " ").split(/\s+/).filter(Boolean);
}
function pathRawTokens(s) {
  const out = [];
  const re = /[A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)*|\d+(?:[.,]\d+)?/g;
  let m;
  let idx = 0;
  while ((m = re.exec(String(s || ""))) !== null) {
    out.push({ raw: m[0], norm: pathNormTok(m[0]), initial: idx === 0 });
    idx++;
  }
  return out;
}
function pathHash(s) {
  let h = 2166136261;
  const str = String(s || "");
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function pathSeededShuffle(arr, seed) {
  const out = arr.slice();
  let h = pathHash(seed) || 1;
  for (let i = out.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
    const j = h % (i + 1);
    const tmp = out[i]; out[i] = out[j]; out[j] = tmp;
  }
  return out;
}
function pathChapterLesson(chapter) {
  const doses = (window.CURRICULUM && window.CURRICULUM.doses) ? window.CURRICULUM.doses() : [];
  const found = doses.find(d => d.chapter === chapter);
  return found ? found.index : 116;
}
function pathUnitsAll() {
  return (window.CURRICULUM && window.CURRICULUM.pathUnits) ? window.CURRICULUM.pathUnits() : [];
}
function pathChunkWords(unit) { return pathLessonWords(unit); }
function pathSessionSize(unit) {
  const n = pathChunkWords(unit).length;
  return Math.max(8, Math.min(16, Math.round(n / 6)));
}
function pathSessionCount(unit) {
  return Math.ceil(pathChunkWords(unit).length / pathSessionSize(unit));
}
function pathExercisedSet(unit, slot) {
  const store = loadPathStore();
  const list = (store.ex && store.ex["u" + unit.index + "-" + slot]) || [];
  return new Set(list);
}
function pathMarkExercised(unit, slot, words) {
  if (!unit || !words || !words.length) return;
  const store = loadPathStore();
  if (!store.ex) store.ex = {};
  const key = "u" + unit.index + "-" + slot;
  const set = new Set(store.ex[key] || []);
  words.forEach(w => set.add(typeof w === "string" ? w : w.d));
  store.ex[key] = Array.from(set);
  savePathStore(store);
}
function pathNextSessionWords(unit, slot, count) {
  const chunk = pathChunkWords(unit);
  const size = count || pathSessionSize(unit);
  if (slot === 0) {
    const fresh = chunk.filter(w => !learned.has(w.d));
    return (fresh.length ? fresh : chunk).slice(0, size);
  }
  const done = pathExercisedSet(unit, slot);
  const fresh = chunk.filter(w => !done.has(w.d));
  return (fresh.length ? fresh : chunk).slice(0, size);
}
function pathCoverageFraction(unit, slot) {
  const chunk = pathChunkWords(unit);
  if (!chunk.length) return 0;
  if (slot === 0) return pathClamp01(chunk.filter(w => learned.has(w.d)).length / chunk.length);
  const done = pathExercisedSet(unit, slot);
  return pathClamp01(chunk.filter(w => done.has(w.d)).length / chunk.length);
}
function pathVerbForms(w, lesson, add) {
  const d = String(w.d || "").trim();
  const inflect = (typeof window !== "undefined" && window.INFLECT_VERBS) ? window.INFLECT_VERBS[d] : null;
  const pastLesson = Math.max(lesson, pathChapterLesson("g18"));
  if (inflect && inflect.forms) {
    Object.keys(inflect.forms).forEach(k => {
      const form = inflect.forms[k];
      if (typeof form !== "string") return;
      add(form, (k === "prat" || k === "part2") ? pastLesson : lesson, w);
    });
    if (inflect.sepPart) add(inflect.sepPart, lesson, w);
    return;
  }
  let base = d;
  if (base.indexOf("sich ") === 0) { add("sich", Math.max(lesson, pathChapterLesson("g14")), w); base = base.slice(5); }
  const prefixes = ["zurück", "zusammen", "vorbei", "weiter", "fern", "los", "weg", "ab", "an", "auf", "aus", "bei", "ein", "mit", "nach", "vor", "zu", "um", "über", "unter", "durch", "wieder"];
  let prefix = "";
  for (const p of prefixes) {
    if (base.indexOf(p) === 0 && base.length > p.length + 3 && /(en|n)$/.test(base.slice(p.length))) { prefix = p; base = base.slice(p.length); break; }
  }
  const stem = base.replace(/(en|n)$/, "");
  if (stem.length < 2) return;
  const eIns = /[td]$/.test(stem) ? "e" : "";
  const sibil = /[sßxz]$/.test(stem);
  [stem + "e", stem + (sibil ? "t" : eIns + "st"), stem + eIns + "t", stem + "en", stem + eIns + "t", base].forEach(f => add(f, lesson, w));
  if (prefix) add(prefix, lesson, w);
  const part2 = /ieren$/.test(base) ? stem + "t" : (prefix ? prefix + "ge" + stem + eIns + "t" : "ge" + stem + eIns + "t");
  add(part2, pastLesson, w);
  add(stem + eIns + "te", pastLesson, w);
  add(stem + eIns + "ten", pastLesson, w);
}
function pathBuildScope() {
  if (pathScopeCache) return pathScopeCache;
  const units = pathUnitsAll();
  const formMap = new Map();
  const foldMap = new Map();
  const wordLesson = new Map();
  const add = (form, lesson, word) => {
    pathRawTokens(form).forEach(tok => {
      const key = tok.norm;
      if (!key || /^\d+$/.test(key)) return;
      const prev = formMap.get(key);
      if (!prev || lesson < prev.lesson) formMap.set(key, { lesson: lesson, word: word || null });
      const fk = pathFoldTok(key);
      const fprev = foldMap.get(fk);
      if (!fprev || lesson < fprev.lesson) foldMap.set(fk, { lesson: lesson, word: word || null });
    });
  };
  const gate = (words, lesson) => words.split(" ").forEach(x => add(x, lesson, null));
  gate("der die das ein eine ich du er sie es wir ihr sie ist bin bist sind und oder aber denn nicht kein keine keinein ja nein bitte danke hallo tschüss in an auf mit von zu aus bei nach vor hinter über unter neben zwischen für gegen ohne um durch seit bis im am ans ins vom zum zur beim wie wo was wer wann warum welche welcher welchem heute morgen gestern jetzt hier dort da sehr auch nur schon noch immer oft viel wenig mehr wieder zusammen allein mein meine meinen meinem meiner meines dein deine deinen deinem deiner deines sein seine seinen seinem seiner seines ihre ihren ihrem ihrer ihres unser unsere unseren unserem euer eure euren eurem dieser diese dieses diesen diesem jeder jede jedes alle alles man etwas nichts nie niemand jemand doch mal so als dann deshalb zuerst danach später früher bald gleich sofort wirklich vielleicht leider gern gerne lieber fast kaum besonders eigentlich natürlich klar genau stimmt man", 0);
  gate("habe hast hat haben habt", 0);
  gate("den einen keinen mich dich ihn uns euch", pathChapterLesson("g07"));
  gate("dem einem keinem mir dir ihm ihnen", pathChapterLesson("g08"));
  gate("des eines keines dessen deren", pathChapterLesson("g09"));
  gate("kann kannst können könnt muss musst müssen müsst will willst wollen wollt darf darfst dürfen dürft soll sollst sollen sollt möchte möchtest möchten möchtet mag magst mögen", pathChapterLesson("g12"));
  gate("sich", pathChapterLesson("g14"));
  gate("war warst waren wart hatte hattest hatten hattet", pathChapterLesson("g18"));
  gate("weil dass wenn obwohl damit ob während bevor nachdem seitdem falls sofern", pathChapterLesson("g22"));
  gate("würde würdest würden wärt wäre wärst wären hätte hättest hätten könnte könntest könnten müsste müsstest müssten wollte wolltest wollten dürfte dürftest dürften sollte solltest sollten", pathChapterLesson("g25"));
  gate("sei seien wäre", pathChapterLesson("g26"));
  gate("werde wirst wird werden werdet", pathChapterLesson("g19"));
  gate("wurde wurdest wurden wurdet worden", pathChapterLesson("g21"));
  gate("je desto sowohl als auch entweder weder noch zwar", pathChapterLesson("g38"));
  units.forEach(unit => {
    pathChunkWords(unit).forEach(w => {
      const lesson = unit.index;
      if (!wordLesson.has(w.d)) wordLesson.set(w.d, lesson);
      add(w.d, lesson, w);
      const toks = pathRawTokens(w.d);
      const last = toks.length ? toks[toks.length - 1].raw : w.d;
      if (w.a) {
        let plural = "";
        const p = String(w.p || "").trim();
        if (p) {
          if (p.charAt(0) === "-") plural = last + p.slice(1);
          else plural = p;
          add(plural, lesson, w);
          if (!/[ns]$/.test(pathNormTok(plural))) add(plural + "n", lesson, w);
        }
        if (w.a === "der" || w.a === "das") { add(last + "s", lesson, w); add(last + "es", lesson, w); }
        if (w.a === "der" && /e$/.test(last)) add(last + "n", lesson, w);
        if (w.a === "der" && /(ent|ant|ist|oge|at)$/.test(pathNormTok(last))) { add(last + "en", lesson, w); add(last + "n", lesson, w); }
      } else if (w.t === "فعل") {
        pathVerbForms(w, lesson, add);
      } else if (w.t === "صفت") {
        const base = pathNormTok(last);
        ["e", "en", "em", "er", "es"].forEach(end => add(base + end, lesson, w));
        const compLesson = Math.max(lesson, pathChapterLesson("g29"));
        add(base + "er", compLesson, w);
        add(base + "sten", compLesson, w);
        add(base + "ste", compLesson, w);
      }
    });
  });
  pathScopeCache = { formMap: formMap, foldMap: foldMap, wordLesson: wordLesson, units: units };
  return pathScopeCache;
}
function pathTokenInfo(tok) {
  const scope = pathBuildScope();
  const norm = tok.norm;
  if (/^\d+$/.test(norm)) return { lesson: 0, word: null, kind: "number" };
  if (PATH_NAMES.has(norm)) return { lesson: 0, word: null, kind: "name" };
  const exact = scope.formMap.get(norm);
  if (exact) return { lesson: exact.lesson, word: exact.word, kind: "form" };
  const folded = scope.foldMap.get(pathFoldTok(norm));
  if (folded && pathFoldTok(norm) !== norm) return { lesson: folded.lesson, word: folded.word, kind: "fold" };
  const endings = ["ernen", "ern", "enen", "en", "em", "er", "es", "est", "et", "st", "e", "n", "s", "t"];
  for (const end of endings) {
    if (norm.length > end.length + 2 && norm.slice(-end.length) === end) {
      const stem = norm.slice(0, -end.length);
      const hit = scope.formMap.get(stem) || scope.formMap.get(stem + "en") || scope.formMap.get(stem + "e") || scope.foldMap.get(pathFoldTok(stem));
      if (hit) return { lesson: hit.lesson, word: hit.word, kind: "stem" };
    }
  }
  if (norm.length >= 8) {
    for (let cut = 3; cut <= norm.length - 4; cut++) {
      const suffix = norm.slice(cut);
      const hit = scope.formMap.get(suffix);
      if (hit && hit.word && hit.word.a) return { lesson: hit.lesson, word: hit.word, kind: "compound" };
    }
  }
  return null;
}
function pathAnalyzeText(text) {
  return pathRawTokens(text).map(tok => {
    const info = pathTokenInfo(tok);
    return { raw: tok.raw, norm: tok.norm, initial: tok.initial, lesson: info ? info.lesson : Infinity, word: info ? info.word : null, kind: info ? info.kind : "unknown" };
  });
}
function pathUnknownFor(unit, text) {
  const seen = new Set();
  const out = [];
  pathAnalyzeText(text).forEach(tok => {
    if (tok.lesson <= unit.index || seen.has(tok.norm)) return;
    seen.add(tok.norm);
    out.push({ tok: tok.norm, raw: tok.raw, word: tok.word, lesson: tok.lesson });
  });
  return out;
}
function pathScopeWords(unit) {
  const out = [];
  pathUnitsAll().forEach(u => { if (u.index <= unit.index) out.push.apply(out, pathChunkWords(u)); });
  return out;
}
function pathScopeSet(unit) {
  const set = new Set();
  pathScopeWords(unit).forEach(w => pathTokens(w.d).forEach(tok => set.add(pathNormTok(tok))));
  return set;
}
function pathUnknownTokens(unit, text) { return pathUnknownFor(unit, text); }
function pathGlossFor(unknown) {
  if (unknown.word && unknown.word.f && unknown.word.e) {
    return { tok: unknown.tok, raw: unknown.raw, word: unknown.word, fa: unknown.word.f, en: unknown.word.e };
  }
  const frame = PATH_FRAME_GLOSS[unknown.tok];
  if (frame) return { tok: unknown.tok, raw: unknown.raw, word: null, fa: frame[0], en: frame[1] };
  return null;
}
function pathCleanMeaning(s, lang) {
  let out = String(s || "").replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim();
  out = out.split(lang === "en" ? /[;,/]/ : /[؛،\/]/)[0].trim();
  if (lang === "en") out = out.replace(/^to\s+/i, "").replace(/^(the|a|an)\s+/i, "");
  return out;
}
function pathCap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
function pathAccArticle(a) { return a === "der" ? "den" : a; }
function pathTargetWords(unit, count) {
  const chunk = pathChunkWords(unit).filter(w => w.d && w.d.length <= 24 && !/[()/]/.test(w.d) && pathRawTokens(w.d).length <= 2);
  const want = count || Math.max(5, Math.min(10, 5 + Math.floor((pathChunkWords(unit).length - 54) / 18) + (unit.section >= 7 ? 1 : 0)));
  const out = [];
  const seen = new Set();
  for (let i = 0; i < want; i++) {
    let pos = Math.floor((i + 0.5) * chunk.length / want);
    let guard = 0;
    while (pos < chunk.length && seen.has(chunk[pos].d) && guard < chunk.length) { pos = (pos + 1) % chunk.length; guard++; }
    if (chunk[pos] && !seen.has(chunk[pos].d)) { seen.add(chunk[pos].d); out.push(chunk[pos]); }
  }
  return out;
}
function pathTemplateLine(w, variant, unit) {
  const fa = pathCleanMeaning(w.f, "fa");
  const en = pathCleanMeaning(w.e, "en");
  const v = variant % 4;
  if (w.a) {
    const art = w.a;
    const acc = pathAccArticle(art);
    if (v === 0) return { q: { d: "Was ist das?", f: "این چیه؟", e: "What is this?" }, a: { d: "Das ist " + art + " " + w.d + ".", f: "این «" + fa + "» است.", e: "This is the " + en + "." } };
    if (v === 1) return { q: { d: "Kennst du " + acc + " " + w.d + "?", f: "«" + fa + "» را می‌شناسی؟", e: "Do you know the " + en + "?" }, a: { d: "Ja, ich kenne " + acc + " " + w.d + " gut.", f: "بله، «" + fa + "» را خوب می‌شناسم.", e: "Yes, I know the " + en + " well." } };
    if (v === 2) {
      if (unit && unit.section >= 5) return { q: { d: "Ist " + art + " " + w.d + " wichtig?", f: "آیا «" + fa + "» مهم است؟", e: "Is the " + en + " important?" }, a: { d: "Ja, weil " + art + " " + w.d + " im Alltag wichtig ist.", f: "بله، چون «" + fa + "» در زندگی روزمره مهم است.", e: "Yes, because the " + en + " is important in everyday life." } };
      return { q: { d: "Ist " + art + " " + w.d + " wichtig?", f: "آیا «" + fa + "» مهم است؟", e: "Is the " + en + " important?" }, a: { d: "Ja, " + art + " " + w.d + " ist sehr wichtig.", f: "بله، «" + fa + "» خیلی مهم است.", e: "Yes, the " + en + " is very important." } };
    }
    if (unit && unit.section >= 9) return { q: { d: "Wie würdest du " + acc + " " + w.d + " erklären?", f: "«" + fa + "» را چطور توضیح می‌دهی؟", e: "How would you explain the " + en + "?" }, a: { d: pathCap(art) + " " + w.d + " ist ein wichtiges Wort dieser Lektion.", f: "«" + fa + "» یک واژه مهم این درسنامه است.", e: "The " + en + " is an important word of this lesson." } };
    return { q: { d: "Was bedeutet " + art + " " + w.d + " genau?", f: "«" + fa + "» دقیقاً یعنی چه؟", e: "What does the " + en + " mean exactly?" }, a: { d: pathCap(art) + " " + w.d + " ist ein wichtiges Wort. Wir lernen es heute.", f: "«" + fa + "» یک واژه مهم است. امروز آن را یاد می‌گیریم.", e: "The " + en + " is an important word. We are learning it today." } };
  }
  if (w.t === "فعل") {
    if (v === 0 || v === 2) {
      if (unit && unit.section >= 7) return { q: { d: "Kannst du " + w.d + " und ein Beispiel geben?", f: "فعل «" + fa + "» را بلدی و می‌توانی مثال بزنی؟", e: "Can you " + en + " and give an example?" }, a: { d: "Ja, ich kann " + w.d + ". Das Beispiel ist gut.", f: "بله، فعل «" + fa + "» را بلدم. مثال خوب است.", e: "Yes, I can " + en + ". The example is good." } };
      return { q: { d: "Kannst du " + w.d + "?", f: "فعل «" + fa + "» را بلدی؟", e: "Can you " + en + "?" }, a: { d: "Ja, ich kann " + w.d + ".", f: "بله، فعل «" + fa + "» را بلدم.", e: "Yes, I can " + en + "." } };
    }
    return { q: { d: "Lernst du heute das Verb „" + w.d + "“?", f: "امروز فعل «" + fa + "» را یاد می‌گیری؟", e: "Are you learning the verb “" + en + "” today?" }, a: { d: "Ja, ich lerne es heute. Es ist wichtig.", f: "بله، امروز آن را یاد می‌گیرم. مهم است.", e: "Yes, I am learning it today. It is important." } };
  }
  if (w.t === "صفت") {
    if (v === 0 || v === 2) return { q: { d: "Ist das " + w.d + "?", f: "آیا این «" + fa + "» است؟", e: "Is this " + en + "?" }, a: { d: "Ja, das ist " + w.d + ".", f: "بله، این «" + fa + "» است.", e: "Yes, this is " + en + "." } };
    return { q: { d: "Kennst du das Wort „" + w.d + "“?", f: "واژه «" + fa + "» را می‌شناسی؟", e: "Do you know the word “" + en + "”?" }, a: { d: "Ja, ich kenne es gut. Es ist wichtig.", f: "بله، آن را خوب می‌شناسم. مهم است.", e: "Yes, I know it well. It is important." } };
  }
  return { q: { d: "Kennst du das Wort „" + w.d + "“?", f: "واژه «" + fa + "» را می‌شناسی؟", e: "Do you know the word “" + en + "”?" }, a: { d: "Ja, ich kenne es gut.", f: "بله، آن را خوب می‌شناسم.", e: "Yes, I know it well." } };
}
function pathGeneratedSentence(w, variant, unit) {
  const line = pathTemplateLine(w, variant, unit || null);
  return { d: line.a.d, f: line.a.f, e: line.a.e, fp: "", word: w, generated: true };
}
function pathSentenceItems(unit) {
  const items = [];
  const seen = new Set();
  pathChunkWords(unit).forEach(w => {
    const list = (typeof EXAMPLES !== "undefined" && EXAMPLES && EXAMPLES[w.d]) || [];
    list.forEach(x => {
      const key = normWrite(x.d);
      if (!x.d || !x.f || !x.e || seen.has(key)) return;
      seen.add(key);
      const toks = pathAnalyzeText(x.d);
      const unknown = pathUnknownFor(unit, x.d);
      const hitsChunk = toks.some(tok => tok.word && tok.word.d === w.d);
      items.push({ d: x.d, f: x.f, e: x.e, fp: x.fp || "", word: w, unknown: unknown, len: toks.length, hitsChunk: hitsChunk, generated: false });
    });
  });
  return items.sort((a, b) => (a.unknown.length - b.unknown.length) || (a.len - b.len) || (pathHash(unit.index + a.d) - pathHash(unit.index + b.d)));
}
function pathConvAnalysis(conv) {
  if (conv._pathAnalysis) return conv._pathAnalysis;
  let tokens = 0;
  const toks = [];
  conv.steps.forEach(s => {
    const texts = s.choice ? s.options.map(o => o.d) : [s.d];
    texts.forEach(tx => {
      pathAnalyzeText(tx).forEach(tok => { tokens++; toks.push(tok); });
    });
  });
  conv._pathAnalysis = { tokens: tokens, toks: toks };
  return conv._pathAnalysis;
}
function pathConvFit(unit, conv) {
  const bandIdx = PATH_BAND_ORDER.indexOf(unit.band);
  const convBandIdx = PATH_BAND_ORDER.indexOf(conv.level);
  if (convBandIdx < 0 || convBandIdx > bandIdx) return null;
  const maxSteps = unit.band === "a1" || unit.band === "a2" ? 12 : unit.band === "b1" ? 14 : 16;
  if (conv.steps.length > maxSteps) return null;
  const chunkSet = new Set(pathChunkWords(unit).map(w => w.d));
  const analysis = pathConvAnalysis(conv);
  const unknownSeen = new Set();
  const unknown = [];
  const hits = new Set();
  analysis.toks.forEach(tok => {
    if (tok.word && chunkSet.has(tok.word.d)) hits.add(tok.word.d);
    if (tok.lesson > unit.index && !unknownSeen.has(tok.norm)) {
      unknownSeen.add(tok.norm);
      unknown.push({ tok: tok.norm, raw: tok.raw, word: tok.word, lesson: tok.lesson });
    }
  });
  const ratio = analysis.tokens ? unknown.length / analysis.tokens : 1;
  const glossable = unknown.every(u => !!pathGlossFor(u));
  if (!glossable || unknown.length > 3 || ratio > 0.03 || hits.size < 3) return null;
  return { conv: conv, unknown: unknown, ratio: ratio, hits: Array.from(hits), score: hits.size * 10 - unknown.length * 3 - ratio * 100 };
}
function pathGeneratedConversation(unit) {
  const targets = pathTargetWords(unit);
  const names = (window.CURRICULUM && window.CURRICULUM.lessonNames) || [];
  const pair = names[unit.index] || ["", ""];
  const steps = [];
  const push = (sp, line) => steps.push({ sp: sp, d: line.d, f: line.f, e: line.e, i: "", fp: "" });
  push("amir", { d: "Hallo, Lara!", f: "سلام لارا!", e: "Hello, Lara!" });
  push("lara", { d: "Hallo, Amir! Was lernen wir heute?", f: "سلام امیر! امروز چه یاد می‌گیریم؟", e: "Hello, Amir! What are we learning today?" });
  push("amir", { d: "Heute lernen wir neue Wörter aus dieser Lektion.", f: "امروز واژه‌های تازه‌ای از این درسنامه یاد می‌گیریم.", e: "Today we are learning new words from this lesson." });
  const choiceAt = new Set([1, Math.min(4, targets.length - 1)]);
  targets.forEach((w, i) => {
    const asker = i % 2 === 0 ? "lara" : "amir";
    const answerer = asker === "lara" ? "amir" : "lara";
    const line = pathTemplateLine(w, i + unit.index, unit);
    push(asker, line.q);
    if (choiceAt.has(i) && targets.length >= 3) {
      const other = targets[(i + 2) % targets.length];
      const fa = pathCleanMeaning(w.f, "fa");
      const en = pathCleanMeaning(w.e, "en");
      const options = [{ d: line.a.d, f: line.a.f, e: line.a.e, i: "", fp: "", correct: true }];
      const otherFa = other ? pathCleanMeaning(other.f, "fa") : "";
      const otherEn = other ? pathCleanMeaning(other.e, "en") : "";
      if (w.a) {
        const wrongArt = ["der", "die", "das"].find(a => a !== w.a) || "die";
        const wrongAcc = wrongArt === "der" ? "den" : wrongArt;
        let wrongD = line.a.d.replace(new RegExp("\\b" + w.a + " " + w.d + "\\b"), wrongArt + " " + w.d);
        if (wrongD === line.a.d) wrongD = line.a.d.replace(new RegExp("\\b" + pathAccArticle(w.a) + " " + w.d + "\\b"), wrongAcc + " " + w.d);
        if (wrongD === line.a.d) wrongD = "Das ist " + wrongArt + " " + w.d + ".";
        options.push({ d: wrongD, f: "«" + fa + "» با حرف تعریف نادرست؛ حرف تعریف درست «" + w.a + "» است.", e: "The " + en + " with the wrong article; the correct article is “" + w.a + "”.", i: "", fp: "", correct: false });
        if (other && other.a && other.d !== w.d) {
          const otherLine = pathTemplateLine(other, i + unit.index, unit);
          options.push({ d: otherLine.a.d, f: "این پاسخ درباره «" + otherFa + "» است، نه «" + fa + "».", e: "This reply is about the " + otherEn + ", not the " + en + ".", i: "", fp: "", correct: false });
        }
      } else {
        if (other && other.d !== w.d) {
          const otherLine = pathTemplateLine(other, i + unit.index, unit);
          options.push({ d: otherLine.a.d, f: "این پاسخ درباره «" + otherFa + "» است، نه «" + fa + "».", e: "This reply is about “" + otherEn + "”, not “" + en + "”.", i: "", fp: "", correct: false });
          options.push({ d: "Ja, ich kenne das Wort „" + other.d + "“ gut.", f: "بله، واژه «" + otherFa + "» را خوب می‌شناسم. (واژه دیگر)", e: "Yes, I know the word “" + otherEn + "” well. (a different word)", i: "", fp: "", correct: false });
        }
      }
      const seenOpt = new Set();
      for (let oi = 0; oi < options.length; oi++) {
        if (seenOpt.has(options[oi].d)) { options.splice(oi, 1); oi--; }
        else seenOpt.add(options[oi].d);
      }
      if (options.length < 3 && other && other.d !== w.d) {
        options.push({ d: "Das Wort „" + other.d + "“ ist wichtig.", f: "واژه «" + otherFa + "» مهم است. (واژه دیگر)", e: "The word “" + otherEn + "” is important. (a different word)", i: "", fp: "", correct: false });
      }
      steps.push({
        sp: answerer, choice: true, options: options,
        explain_fa: "پاسخ درست «" + line.a.d + "» است؛ یعنی «" + line.a.f + "» واژه این درسنامه «" + wordDisplay(w) + "» به معنای «" + w.f + "» است. گزینه‌های دیگر یا درباره واژه دیگری هستند یا حرف تعریف نادرست دارند.",
        explain_en: "The correct reply is “" + line.a.d + "”, meaning “" + line.a.e + "” The lesson word “" + wordDisplay(w) + "” means “" + w.e + "”. The other options are about a different word or use the wrong article."
      });
    } else {
      push(answerer, line.a);
    }
  });
  push("amir", { d: "Gut! Wir lernen heute viel zusammen.", f: "خوب است! امروز با هم زیاد یاد می‌گیریم.", e: "Good! We are learning a lot together today." });
  push("lara", { d: "Ja, und morgen lernen wir weiter. Danke, Amir!", f: "بله، و فردا ادامه می‌دهیم. ممنون امیر!", e: "Yes, and tomorrow we will continue learning. Thank you, Amir!" });
  return {
    id: "pathconv-u" + unit.index,
    level: unit.band,
    topic: "path",
    generated: true,
    unitIndex: unit.index,
    targetWords: targets.map(w => w.d),
    title_fa: "گفتگوی درسنامه " + (unit.index + 1) + " – " + (pair[0] || ""),
    title_en: "Lesson " + (unit.index + 1) + " conversation – " + (pair[1] || ""),
    lesson_fa: "این گفتگو فقط با واژه‌های همین درسنامه و درس‌های قبل ساخته شده است؛ ترجمه فارسی و انگلیسی هر جمله زیر آن آمده است.",
    lesson_en: "This conversation is built only from words of this lesson and earlier lessons; the Persian and English translation of every line is shown below it.",
    steps: steps
  };
}
function pathConvAssignment() {
  if (pathConvAssignCache) return pathConvAssignCache;
  const used = new Set();
  const assign = {};
  pathUnitsAll().forEach(unit => {
    let best = null;
    CONVERSATIONS.forEach(conv => {
      if (used.has(conv.id)) return;
      const fit = pathConvFit(unit, conv);
      if (fit && (!best || fit.score > best.score)) best = fit;
    });
    if (best) {
      used.add(best.conv.id);
      assign[unit.index] = { kind: "reused", conv: best.conv, unknown: best.unknown, hits: best.hits, ratio: best.ratio };
    } else {
      assign[unit.index] = { kind: "generated", conv: pathGeneratedConversation(unit), unknown: [], hits: pathTargetWords(unit).map(w => w.d), ratio: 0 };
    }
  });
  pathConvAssignCache = assign;
  return assign;
}
function pathConvForUnit(unit) {
  const entry = pathConvAssignment()[unit.index];
  return entry ? entry.conv : null;
}
function pathBandCaps(unit) {
  const map = {
    a1: { readSent: 3, readLen: 8, readUnknown: 1, writeLen: 7 },
    a2: { readSent: 4, readLen: 10, readUnknown: 2, writeLen: 9 },
    b1: { readSent: 4, readLen: 12, readUnknown: 2, writeLen: 11 },
    b2: { readSent: 5, readLen: 14, readUnknown: 3, writeLen: 13 },
    c1: { readSent: 5, readLen: 16, readUnknown: 3, writeLen: 15 }
  };
  return map[unit.band] || map.a1;
}
function pathReadingCount(unit) {
  return pathBandCaps(unit).readSent + (pathChunkWords(unit).length >= 90 ? 1 : 0);
}
function pathWritingCount(unit) {
  return 4 + (pathChunkWords(unit).length >= 70 ? 1 : 0) + (unit.section >= 7 ? 1 : 0);
}
function pathReadingData(unit) {
  const cacheKey = "reading-" + unit.index;
  if (pathManifestCache[cacheKey]) return pathManifestCache[cacheKey];
  const caps = pathBandCaps(unit);
  const want = pathReadingCount(unit);
  const pool = pathSentenceItems(unit).filter(x =>
    x.hitsChunk && x.len >= 2 && x.len <= caps.readLen && x.unknown.length <= caps.readUnknown &&
    x.unknown.every(u => !!pathGlossFor(u)));
  const sentences = [];
  const usedWords = new Set();
  const usedText = new Set();
  pool.forEach(x => {
    if (sentences.length >= want || usedText.has(normWrite(x.d))) return;
    if (usedWords.has(x.word.d) && pool.some(y => !usedWords.has(y.word.d) && !usedText.has(normWrite(y.d)))) return;
    sentences.push(x);
    usedWords.add(x.word.d);
    usedText.add(normWrite(x.d));
  });
  const chunkPos = {};
  pathChunkWords(unit).forEach((w, i) => { if (!(w.d in chunkPos)) chunkPos[w.d] = i; });
  sentences.sort((a, b) => (chunkPos[a.word.d] || 0) - (chunkPos[b.word.d] || 0));
  let created = 0;
  if (sentences.length < want) {
    pathTargetWords(unit, want + 4).forEach((w, i) => {
      if (sentences.length >= want) return;
      const gen = pathGeneratedSentence(w, i + unit.index, unit);
      if (usedText.has(normWrite(gen.d))) return;
      const unknown = pathUnknownFor(unit, gen.d);
      sentences.push({ d: gen.d, f: gen.f, e: gen.e, fp: "", word: w, unknown: unknown, len: pathRawTokens(gen.d).length, hitsChunk: true, generated: true });
      usedText.add(normWrite(gen.d));
      created++;
    });
  }
  const newWords = [];
  const seenTok = new Set();
  sentences.forEach(s => s.unknown.forEach(u => {
    if (seenTok.has(u.tok)) return;
    seenTok.add(u.tok);
    const gloss = pathGlossFor(u);
    if (gloss) newWords.push(gloss);
  }));
  const distractorPool = pool.concat(sentences);
  const questions = sentences.map(function (s, si) {
    const correctFa = s.f;
    const correctEn = s.e;
    const others = [];
    const seenOpt = new Set([correctFa, correctEn]);
    pathSeededShuffle(distractorPool, unit.index + "-rd-" + si).forEach(x => {
      if (others.length >= 3 || seenOpt.has(x.f) || seenOpt.has(x.e)) return;
      seenOpt.add(x.f); seenOpt.add(x.e);
      others.push(x);
    });
    const optionsFa = [correctFa].concat(others.map(x => x.f));
    const optionsEn = [correctEn].concat(others.map(x => x.e));
    return {
      prompt: t("pathReadingQ", { a: s.d }), promptDe: s.d, dir: "auto",
      options: settings.lang === "en" ? optionsEn : optionsFa,
      optionsFa: optionsFa, optionsEn: optionsEn, correctIndex: 0,
      explanationFa: "«" + s.d + "» یعنی «" + s.f + "» (English: " + s.e + ")",
      explanationEn: "“" + s.d + "” means “" + s.e + "” (Persian: " + s.f + ")"
    };
  });
  const wordQs = Math.min(2, sentences.length);
  for (let i = 0; i < wordQs; i++) {
    const w = sentences[i].word;
    const others = [];
    const seenMeaning = new Set([w.f, w.e]);
    pathSeededShuffle(pathChunkWords(unit).filter(x => x.d !== w.d), unit.index + "-rw-" + i).forEach(x => {
      if (others.length >= 3 || seenMeaning.has(x.f) || seenMeaning.has(x.e)) return;
      seenMeaning.add(x.f); seenMeaning.add(x.e); others.push(x);
    });
    if (others.length < 3) continue;
    const optionsFa = [w.f].concat(others.map(x => x.f));
    const optionsEn = [w.e].concat(others.map(x => x.e));
    questions.push({
      prompt: t("pathReadingWordQ", { a: wordDisplay(w) }), promptWord: wordDisplay(w), dir: "auto",
      options: settings.lang === "en" ? optionsEn : optionsFa,
      optionsFa: optionsFa, optionsEn: optionsEn, correctIndex: 0,
      explanationFa: "«" + wordDisplay(w) + "» به معنای «" + w.f + "» است. (English: " + w.e + ")",
      explanationEn: "“" + wordDisplay(w) + "” means “" + w.e + "”. (Persian: " + w.f + ")"
    });
  }
  const data = { sentences: sentences, newWords: newWords, questions: questions, created: created, reused: sentences.length - created };
  pathManifestCache[cacheKey] = data;
  return data;
}
function pathReadingTextHtml(data) {
  const newSet = new Set(data.newWords.map(u => u.tok));
  const text = data.sentences.map(function (s) {
    const html = s.d.split(/(\s+)/).map(function (part) {
      const tok = pathNormTok(part);
      if (newSet.has(tok)) return "<span class=\"path-new-word\" dir=\"ltr\">" + escapeHtml(part) + "</span>";
      return escapeHtml(part);
    }).join("");
    const audio = (typeof audioFileFor === "function" && audioFileFor(s.d)) ? " " + audioButton(s.d) : "";
    return "<span class=\"path-reading-sentence\">" + html + audio + "</span>";
  }).join(" ");
  let gloss = "";
  if (data.newWords.length) {
    gloss = "<div class=\"path-new-words\"><div class=\"today-section-title\">" + escapeHtml(t("pathNewWords")) + "</div>" +
      data.newWords.map(function (u) {
        return "<div class=\"path-new-word-row\"><span class=\"path-new-word\" dir=\"ltr\">" + escapeHtml(u.word ? wordDisplay(u.word) : u.raw) + "</span><span dir=\"rtl\">" + escapeHtml(u.fa) + "</span><span dir=\"ltr\">" + escapeHtml(u.en) + "</span></div>";
      }).join("") + "</div>";
  }
  return "<div class=\"path-reading-text\" dir=\"ltr\" lang=\"de\">" + text + "</div>" + gloss;
}
function openPathReading(unit) {
  const data = pathReadingData(unit);
  if (!data.questions.length) { openTodaySkill("reading"); return; }
  const questions = data.questions.map(q => Object.assign({}, q, {
    prompt: q.promptWord ? t("pathReadingWordQ", { a: q.promptWord }) : t("pathReadingQ", { a: q.promptDe }),
    options: settings.lang === "en" ? q.optionsEn : q.optionsFa
  }));
  pathSkillQuiz(unit, "reading", t("pathTypeReading"),
    "<p class=\"practice-note\">" + escapeHtml(t("pathReadingIntro")) + "</p>" + pathReadingTextHtml(data),
    questions);
}
function pathWritingData(unit) {
  const cacheKey = "writing-" + unit.index;
  if (pathManifestCache[cacheKey]) return pathManifestCache[cacheKey];
  const caps = pathBandCaps(unit);
  const want = pathWritingCount(unit);
  const readingTexts = new Set(pathReadingData(unit).sentences.map(s => normWrite(s.d)));
  let pool = pathSentenceItems(unit).filter(x => x.hitsChunk && x.unknown.length === 0 && x.len >= 2 && x.len <= caps.writeLen);
  const freshPool = pool.filter(x => !readingTexts.has(normWrite(x.d)));
  if (freshPool.length >= want) pool = freshPool;
  const items = [];
  const usedWords = new Set();
  const usedText = new Set();
  pool.forEach(x => {
    if (items.length >= want || usedText.has(normWrite(x.d))) return;
    if (usedWords.has(x.word.d) && pool.some(y => !usedWords.has(y.word.d) && !usedText.has(normWrite(y.d)))) return;
    items.push({ d: x.d, f: x.f, e: x.e, fp: x.fp, level: unit.band, source: "ex", word: x.word, generated: false, unknown: [] });
    usedWords.add(x.word.d);
    usedText.add(normWrite(x.d));
  });
  let created = 0;
  if (items.length < want) {
    pathTargetWords(unit, want + 6).forEach((w, i) => {
      if (items.length >= want) return;
      const gen = pathGeneratedSentence(w, i + unit.index + 1, unit);
      if (usedText.has(normWrite(gen.d))) return;
      items.push({ d: gen.d, f: gen.f, e: gen.e, fp: "", level: unit.band, source: "ex", word: w, generated: true, unknown: pathUnknownFor(unit, gen.d) });
      usedText.add(normWrite(gen.d));
      created++;
    });
  }
  const bankWords = [];
  const bankSeen = new Set();
  items.forEach(it => { if (it.word && !bankSeen.has(it.word.d)) { bankSeen.add(it.word.d); bankWords.push(it.word); } });
  pathSeededShuffle(pathChunkWords(unit), unit.index + "-bank").forEach(w => {
    if (bankWords.length >= want + 4 || bankSeen.has(w.d)) return;
    bankSeen.add(w.d);
    bankWords.push(w);
  });
  const data = { items: items, bank: pathSeededShuffle(bankWords, unit.index + "-bank-order"), created: created, reused: items.length - created };
  pathManifestCache[cacheKey] = data;
  return data;
}
function pathWritingItems(unit) { return pathWritingData(unit).items; }
function pathLessonManifest(unit) {
  const convEntry = pathConvAssignment()[unit.index];
  const reading = pathReadingData(unit);
  const writing = pathWritingData(unit);
  return {
    unit: unit,
    chunkSize: pathChunkWords(unit).length,
    sessionSize: pathSessionSize(unit),
    sessionCount: pathSessionCount(unit),
    conversation: convEntry,
    reading: reading,
    writing: writing
  };
}
function pathPassNeed(total) { return Math.max(1, Math.ceil(total * 0.6)); }
function pathCriteriaText(total) {
  return t("pathCriteria", { a: num(total), b: num(pathPassNeed(total)) });
}
function openPathSkill(title, nodeType) {
  let ov = document.getElementById("pathSkillOverlay");
  if (ov) ov.remove();
  ov = document.createElement("div");
  ov.id = "pathSkillOverlay";
  ov.className = "overlay dialog-backdrop dialog-opaque path-skill-overlay";
  ov.innerHTML = "<div class=\"overlay-panel dialog-panel path-skill-panel\" role=\"dialog\" aria-modal=\"true\">" +
    "<div class=\"dialog-head path-skill-head\"><h2 class=\"dialog-title\">" + escapeHtml(title) + "</h2>" +
    "<button class=\"dialog-close\" type=\"button\" id=\"pathSkillClose\" aria-label=\"" + escapeHtml(t("close")) + "\">×</button></div>" +
    "<div class=\"path-skill-body\" id=\"pathSkillBody\"></div></div>";
  document.body.appendChild(ov);
  document.getElementById("pathSkillClose").addEventListener("click", function () { ov.remove(); openToday(); });
  return document.getElementById("pathSkillBody");
}
function pathSkillQuiz(unit, nodeType, title, introHtml, questions) {
  const body = openPathSkill(title, nodeType);
  const total = questions.length;
  const need = pathPassNeed(total);
  let index = 0;
  let correct = 0;
  function render() {
    if (index >= total) {
      const passed = correct >= need;
      if (passed) { pathMarkDone("u" + unit.index + "-" + (nodeType === "reading" ? 5 : 8)); savePathPending(null); }
      body.innerHTML = introHtml +
        "<div class=\"practice-done\"><div class=\"practice-done-title\">" + escapeHtml(t(passed ? "pathSkillPass" : "pathSkillFail")) + "</div>" +
        "<div>" + escapeHtml(t("pathSkillScore", { a: num(correct), b: num(total), c: num(need) })) + "</div>" +
        "<button class=\"quiz-btn\" type=\"button\" id=\"pathSkillAgain\">" + escapeHtml(t("flashAgain")) + "</button>" +
        "<button class=\"quiz-close\" type=\"button\" id=\"pathSkillDone\">" + escapeHtml(t("close")) + "</button></div>";
      document.getElementById("pathSkillAgain").addEventListener("click", function () {
        if (nodeType === "reading") openPathReading(unit); else openPathMistakes(unit);
      });
      document.getElementById("pathSkillDone").addEventListener("click", function () {
        const ov = document.getElementById("pathSkillOverlay"); if (ov) ov.remove(); openToday();
      });
      return;
    }
    const q0 = questions[index];
    const order = shuffle(q0.options.map((opt, i) => i));
    const q = Object.assign({}, q0, { options: order.map(i => q0.options[i]), correctIndex: order.indexOf(q0.correctIndex) });
    body.innerHTML = introHtml +
      "<div class=\"flash-progress\">" + escapeHtml(pathCriteriaText(total)) + " · " + escapeHtml(t("pathSkillProgress", { a: num(index + 1), b: num(total), c: num(correct), d: num(need) })) + "</div>" +
      "<p class=\"path-skill-prompt\" dir=\"" + (q.dir || "auto") + "\">" + escapeHtml(q.prompt) + "</p>" +
      "<div class=\"quiz-options\">" + q.options.map(function (opt, i) {
        return "<button class=\"quiz-option\" type=\"button\" data-path-opt=\"" + i + "\" dir=\"auto\"><span class=\"quiz-option-num\">" + escapeHtml(num(i + 1)) + "</span><span>" + escapeHtml(opt) + "</span></button>";
      }).join("") + "</div>" +
      "<div class=\"micro-feedback\" id=\"pathSkillFeedback\" aria-live=\"polite\" hidden></div>" +
      "<button class=\"quiz-next\" type=\"button\" id=\"pathSkillNext\" hidden>" + escapeHtml(t("nextQuestion")) + "</button>";
    let answered = false;
    body.querySelectorAll("[data-path-opt]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (answered) return;
        answered = true;
        const chosen = parseInt(btn.dataset.pathOpt, 10);
        const ok = chosen === q.correctIndex;
        if (ok) correct++;
        pathRecordParts("u" + unit.index + "-" + (nodeType === "reading" ? 5 : 8), index + 1, total);
        playFeedback(ok ? "correct" : "wrong");
        body.querySelectorAll("[data-path-opt]").forEach(function (b, i) {
          b.classList.toggle("correct", i === q.correctIndex);
          b.classList.toggle("wrong", i === chosen && !ok);
          b.disabled = true;
        });
        const fb = document.getElementById("pathSkillFeedback");
        fb.hidden = false;
        fb.className = "micro-feedback " + (ok ? "ok" : "bad");
        fb.innerHTML = "<strong>" + escapeHtml(t(ok ? "pathSkillRight" : "pathSkillWrong")) + "</strong> " +
          escapeHtml(settings.lang === "en" ? (q.explanationEn || q.explanationFa || "") : (q.explanationFa || q.explanationEn || ""));
        const next = document.getElementById("pathSkillNext");
        next.hidden = false;
        next.textContent = index === total - 1 ? t("seeResult") : t("nextQuestion");
        if (next.scrollIntoView) next.scrollIntoView({ block: "nearest" });
      });
    });
    document.getElementById("pathSkillNext").addEventListener("click", function () { index++; render(); });
  }
  render();
}
function pathMistakeQuestions(unit) {
  const list = mistakesList().filter(m => m.correct && m.prompt);
  const questions = [];
  shuffle(list.slice()).slice(0, 8).forEach(function (m) {
    const distractors = [];
    if (m.chosen && m.chosen !== m.correct) distractors.push(m.chosen);
    shuffle(list.filter(x => x.correct && x.correct !== m.correct)).forEach(function (x) {
      if (distractors.length < 3 && distractors.indexOf(x.correct) === -1) distractors.push(x.correct);
    });
    pathUnitWords(unit, 10).forEach(function (w) {
      const v = settings.lang === "en" ? w.e : w.f;
      if (distractors.length < 3 && v !== m.correct && distractors.indexOf(v) === -1) distractors.push(v);
    });
    const options = shuffle([m.correct].concat(distractors.slice(0, 3)));
    questions.push({
      prompt: m.prompt, options: options, correctIndex: options.indexOf(m.correct),
      explanationFa: m.explanationFa || ("پاسخ درست «" + m.correct + "» است."),
      explanationEn: m.explanationEn || ("The correct answer is “" + m.correct + "”.")
    });
  });
  if (!questions.length) {
    pathUnitWords(unit, 5).forEach(function (w) {
      const correctText = settings.lang === "en" ? w.e : w.f;
      const ds = pickDistractors(LEVELS[unit.section - 1].words, w, x => settings.lang === "en" ? x.e : x.f, 3, true);
      const options = shuffle([correctText].concat(ds.map(x => settings.lang === "en" ? x.e : x.f)));
      questions.push({
        prompt: t("pathReviewFallbackQ", { a: wordDisplay(w) }), options: options,
        correctIndex: options.indexOf(correctText),
        explanationFa: "«" + wordDisplay(w) + "» به معنای «" + w.f + "» است.",
        explanationEn: "“" + wordDisplay(w) + "” means “" + w.e + "”."
      });
    });
  }
  return questions;
}
function openPathMistakes(unit) {
  const has = mistakesList().length > 0;
  pathSkillQuiz(unit, "review", t("pathTypeReview"),
    "<p class=\"practice-note\">" + escapeHtml(t(has ? "pathReviewIntro" : "pathReviewFallback")) + "</p>",
    pathMistakeQuestions(unit));
}
let writingPathUnit = null;
function pathCurrentUnit() {
  try {
    const p = pathNodes();
    if (p.current) return p.current.unit;
    const first = p.nodes.find(n => !n.done);
    return first ? first.unit : p.units[p.units.length - 1];
  } catch (e) { return null; }
}
function openLessonSection(type) {
  const unit = pathCurrentUnit();
  if (!unit) return;
  const p = pathNodes();
  const node = p.nodes.find(n => n.unit.index === unit.index && n.type === type) || p.nodes.find(n => n.unit.index === unit.index);
  if (node) launchPathNode(node);
}
function lessonEntryButtonHtml(id) {
  const unit = typeof pathCurrentUnit === "function" ? pathCurrentUnit() : null;
  if (!unit) return "";
  return '<button class="quiz-btn lesson-entry-btn" type="button" id="' + id + '">' + escapeHtml(t("lessonCurrentEntry", { a: pathLessonName(unit) })) + "</button>";
}
function launchPathNode(node) {
  savePathPending({ nodeId: node.id, snapshot: pathSnapshot(), gateThrough: null });
  const unit = node.unit;
  if (node.type === "words") {
    const fresh = pathNextSessionWords(unit, 0);
    if (fresh.some(w => !learned.has(w.d))) openPlanting(unit.section, fresh);
    else openPathFlashcards(unit);
  } else if (node.type === "grammar") {
    openGrammarMicro(unit.dose.id);
  } else if (node.type === "conv") {
    const alignedConv = pathConvForUnit(unit);
    if (alignedConv) showConversation(alignedConv.id, unit);
    else openConvPicker();
  } else if (node.type === "matching") {
    const batch = pathNextSessionWords(unit, node.slot, Math.min(20, pathSessionSize(unit) + 4));
    if (window.DeVocMatching) window.DeVocMatching.open({ mode: "custom", level: unit.section, categories: [], hidePool: true, words: batch, target: batch.length, onDone: function (result) { if (result && result.completed >= result.total) pathMarkExercised(unit, node.slot, batch); }, onBack: function () { openHome(); } });
  } else if (node.type === "flash") {
    openPathFlashcards(unit);
  } else if (node.type === "reading") {
    openPathReading(unit);
  } else if (node.type === "dictation" || node.type === "listening") {
    openPathDictation(unit);
  } else if (node.type === "writing") {
    openPathWriting(unit);
  } else if (node.type === "speaking") {
    if (typeof EXAM_openSpeakTopic === "function") EXAM_openSpeakTopic(unit.section);
    else if (typeof EXAM_openSpeakTrainer === "function") EXAM_openSpeakTrainer();
  } else if (node.type === "cases") {
    if (typeof openPathCases === "function") openPathCases(unit, node);
  } else if (node.type === "review") {
    openPathMistakes(unit);
  } else if (node.type === "exam") {
    startPathExam(unit);
  }
}
function closePathPopup() {
  const el = document.getElementById("pathPopup");
  if (el) el.remove();
  document.removeEventListener("keydown", pathPopupKey);
}
function pathPopupKey(e) {
  if (e.key === "Escape") closePathPopup();
}
function openPathPopup(nodeId) {
  const p = pathNodes();
  const node = p.nodes.find(n => n.id === nodeId);
  if (!node) return;
  closePathPopup();
  const locked = node.state === "locked";
  const currentLevel = p.current ? p.current.unit.index : p.units.length - 1;
  const gateLevel = node.unit.index - 1;
  const canGate = locked && node.unit.index > currentLevel && gateLevel >= 0;
  const prevNode = p.nodes[p.nodes.indexOf(node) - 1];
  const overlay = document.createElement("div");
  overlay.className = "path-popup-overlay";
  overlay.id = "pathPopup";
  let body = "";
  const partsLine = "<div class=\"path-popup-parts\">" + escapeHtml(pathPartsText(node)) + "</div>";
  if (canGate) {
    body = "<h2 class=\"path-popup-title\">" + escapeHtml(t("pathGateTitle", { a: num(node.unit.index + 1) })) + "</h2>" +
      "<p class=\"path-popup-teach\">" + escapeHtml(t("pathGateBody", { a: num(node.unit.index + 1), b: num(gateLevel + 1) })) + "</p>" +
      partsLine +
      "<div class=\"path-popup-xp\">" + icon("trophy") + "<span>" + escapeHtml(t("pathXpReward", { a: num(node.xp) })) + "</span></div>" +
      "<div class=\"path-popup-actions\"><button class=\"quiz-btn path-popup-start\" type=\"button\" id=\"pathGateBtn\">" + escapeHtml(t("pathGateStart", { a: num(gateLevel + 1) })) + "</button>" +
      "<button class=\"quiz-close path-popup-later\" type=\"button\" id=\"pathLaterBtn\">" + escapeHtml(t("pathLater")) + "</button></div>";
  } else if (locked) {
    body = "<h2 class=\"path-popup-title\">" + escapeHtml(t("pathLockedTitle")) + "</h2>" +
      "<p class=\"path-popup-teach\">" + escapeHtml(t("pathLockedBody", { a: prevNode ? pathNodeTitle(prevNode) : "" })) + "</p>" +
      partsLine +
      "<div class=\"path-popup-xp\">" + icon(pathNodeIcon(node)) + "<span>" + escapeHtml(t("pathXpReward", { a: num(node.xp) })) + "</span></div>" +
      "<div class=\"path-popup-actions\"><button class=\"quiz-btn path-popup-start\" type=\"button\" id=\"pathLaterBtn\">" + escapeHtml(t("pathClose")) + "</button></div>";
  } else {
    body = "<div class=\"path-popup-icon\">" + icon(pathNodeIcon(node)) + "</div>" +
      "<h2 class=\"path-popup-title\">" + escapeHtml(pathNodeTitle(node)) + "</h2>" +
      "<div class=\"path-popup-level\">" + escapeHtml(pathLessonName(node.unit)) + " · " + escapeHtml(node.unit.code) + (node.done ? " · " + escapeHtml(t("pathDone")) : node.state === "current" ? " · " + escapeHtml(t("pathCurrent")) : "") + "</div>" +
      "<p class=\"path-popup-teach\">" + escapeHtml(pathNodeTeach(node)) + "</p>" +
      partsLine +
      "<div class=\"path-popup-xp\">" + icon("zap") + "<span>" + escapeHtml(t("pathXpReward", { a: num(node.xp) })) + "</span></div>" +
      "<div class=\"path-popup-actions\"><button class=\"quiz-btn path-popup-start\" type=\"button\" id=\"pathStartBtn\">" + escapeHtml(t(node.done ? "pathReplay" : "pathStart")) + "</button>" +
      "<button class=\"quiz-close path-popup-later\" type=\"button\" id=\"pathLaterBtn\">" + escapeHtml(t("pathLater")) + "</button></div>";
  }
  overlay.innerHTML = "<div class=\"path-popup dialog-panel\" role=\"dialog\" aria-modal=\"true\" aria-label=\"" + escapeHtml(pathNodeTitle(node)) + "\"><div class=\"overlay-head dialog-head dialog-sticky-head dialog-head-close-only path-popup-head\"><button class=\"overlay-close dialog-close-sticky path-popup-close\" type=\"button\" id=\"pathPopupCloseBtn\" aria-label=\"" + escapeHtml(t("close")) + "\" title=\"" + escapeHtml(t("close")) + "\">" + svgIcon("x") + "</button></div>" + body + "</div>";
  document.body.appendChild(overlay);
  document.addEventListener("keydown", pathPopupKey);
  overlay.addEventListener("click", e => { if (e.target === overlay) closePathPopup(); });
  const popupClose = document.getElementById("pathPopupCloseBtn");
  if (popupClose) popupClose.addEventListener("click", closePathPopup);
  const later = document.getElementById("pathLaterBtn");
  if (later) later.addEventListener("click", closePathPopup);
  const start = document.getElementById("pathStartBtn");
  if (start) start.addEventListener("click", () => { closePathPopup(); launchPathNode(node); });
  const gate = document.getElementById("pathGateBtn");
  if (gate) gate.addEventListener("click", () => {
    closePathPopup();
    const gateUnit = p.units[gateLevel];
    if (gateUnit) startPathExam(gateUnit, gateLevel);
  });
  const focusBtn = start || gate || later;
  if (focusBtn) focusBtn.focus();
}

function pathBackToLevelButtonHtml(id, extraClass) {
  const label = escapeHtml(t("pathBackToLevel"));
  return "<button class=\"quiz-btn path-back-to-level " + (extraClass || "") + "\" type=\"button\" id=\"" + id + "\" hidden aria-label=\"" + label + "\" title=\"" + label + "\">" + icon("arrowUp", "nav-icon btn-icon") + "</button>";
}
function scrollToCurrentPathNode() {
  const el = document.querySelector(".path-node.current");
  if (!el) return false;
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  try { el.scrollIntoView({ block: "center", behavior: reduced ? "auto" : "smooth" }); }
  catch (e) { el.scrollIntoView(); }
  el.classList.add("path-node-flash");
  setTimeout(() => el.classList.remove("path-node-flash"), 1600);
  updatePathBackButton();
  return true;
}
function ensurePathBackButton() {
  let btn = $("pathBackFloatingBtn");
  if (!btn) {
    const holder = document.createElement("div");
    holder.innerHTML = pathBackToLevelButtonHtml("pathBackFloatingBtn", "path-back-floating");
    btn = holder.firstElementChild;
    document.body.appendChild(btn);
  } else if (btn.parentElement !== document.body) {
    document.body.appendChild(btn);
  }
  if (!btn.dataset.pathBackBound) {
    btn.dataset.pathBackBound = "1";
    btn.addEventListener("click", scrollToCurrentPathNode);
  }
  btn.setAttribute("aria-label", t("pathBackToLevel"));
  btn.setAttribute("title", t("pathBackToLevel"));
  return btn;
}
function updatePathBackButton() {
  const btn = $("pathBackFloatingBtn");
  if (!btn) return;
  const node = document.querySelector("#grid .path-node.current");
  if (!node || !homeMode) { btn.hidden = true; btn.setAttribute("aria-hidden", "true"); return; }
  const rect = node.getBoundingClientRect();
  const away = rect.bottom < 90 || rect.top > window.innerHeight - 90;
  btn.hidden = !away;
  btn.setAttribute("aria-hidden", away ? "false" : "true");
}
function bindPathBackButtons(root) {
  ensurePathBackButton();
  updatePathBackButton();
}

function pathHeaderHtml(gs) {
  const xp = loadXpSafe();
  const rank = rankFor(xp.total);
  const streak = getStreak();
  return "<section class=\"home-hero path-hero\"><h1>" + escapeHtml(t("pathTitle")) + "</h1>" +
    "<p class=\"home-hero-sub\">" + escapeHtml(t("pathSub")) + "</p>" +
    "<div class=\"path-score-card\"><div class=\"path-score-num\" dir=\"ltr\">" + escapeHtml(pathScoreText(gs.score)) + "<span class=\"path-score-max\">/100</span></div>" +
    "<div class=\"path-score-label\">" + escapeHtml(t("pathScore")) + " · " + escapeHtml(t("pathScoreLevel", { a: gs.code })) + "</div>" +
    "<div class=\"stat-bar path-score-bar\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"" + gs.score + "\" aria-label=\"" + escapeHtml(t("pathScore")) + "\"><span class=\"stat-fill\" style=\"width: " + gs.score + "%\"></span></div>" +
    "<div class=\"today-stat-line\">" + escapeHtml(t("pathNodesDone", { a: num(gs.done), b: num(gs.total) })) + "</div></div>" +
    "<div class=\"home-hero-meta\"><span class=\"home-meta-chip\">" + escapeHtml(t("homeStreakLine", { a: num(streak) })) + "</span> <span class=\"home-meta-chip\">" + escapeHtml(t("homeXpLine", { a: num(xp.total), b: rank.name })) + "</span> <span class=\"home-meta-chip\">" + escapeHtml(pathPositionText(gs)) + "</span></div>" +
    "</section>";
}
function pathNodeHtml(node, winding) {
  const offsets = [0, 36, 60, 36, 0, -36, -60, -36, 0, 36];
  const off = winding ? offsets[node.slot] : 0;
  const label = pathNodeTitle(node);
  const stateLabel = node.done ? t("pathDone") : node.state === "current" ? t("pathCurrent") : node.state === "locked" ? t("pathLocked") : t("pathAvailable");
  const parts = pathNodeParts(node);
  return "<div class=\"path-node-row\" style=\"transform: translateX(" + off + "px)\">" +
    "<button class=\"path-node " + node.state + " " + pathNodeStateClass(node) + (node.type === "exam" ? " exam" : "") + "\" type=\"button\" data-path-node=\"" + node.id + "\" data-node-type=\"" + escapeHtml(node.type) + "\" data-node-state=\"" + escapeHtml(node.done ? "done" : node.state) + "\" data-parts-done=\"" + parts.done + "\" data-parts-total=\"" + parts.total + "\" aria-label=\"" + escapeHtml(label + " — " + t("pathUnit", { a: num(node.unit.index + 1) }) + " — " + stateLabel + " — " + t("pathParts", { a: num(parts.done), b: num(parts.total) }) + " — " + t("pathXpReward", { a: num(node.xp) })) + "\"" + (node.state === "current" ? " aria-current=\"step\"" : "") + ">" +
    pathNodeRingHtml(node) +
    "<span class=\"path-node-icon " + pathNodeStateClass(node) + "\" aria-hidden=\"true\">" + svgIcon(pathNodeIcon(node)) + "</span>" +
    (node.done ? "<span class=\"path-node-done-badge\" aria-hidden=\"true\">" + svgIcon("check") + "</span>" : "") +
    (node.state === "current" ? "<span class=\"path-node-start path-start-badge\" aria-hidden=\"true\">" + escapeHtml(t("pathStartBadge")) + "</span>" : "") +
    "</button><span class=\"path-node-label\">" + escapeHtml(label) + "</span></div>";
}
function bindPathNodes(root) {
  root.querySelectorAll("[data-path-node]").forEach(btn => {
    btn.addEventListener("click", () => openPathPopup(btn.dataset.pathNode));
  });
}
function renderHomePath() {
  const grid = $("grid");
  const empty = $("empty");
  const countEl = $("count");
  if (!grid) return;
  pathCheckPending();
  if (empty) empty.style.display = "none";
  if (pageObserver) pageObserver.disconnect();
  const gs = germanScore();
  const bySection = {};
  gs.nodes.forEach(n => {
    if (!bySection[n.unit.section]) bySection[n.unit.section] = [];
    bySection[n.unit.section].push(n);
  });
  let html = pathHeaderHtml(gs);
  Object.keys(bySection).map(Number).sort((a, b) => a - b).forEach(section => {
    const secNodes = bySection[section];
    const code = secNodes[0].unit.code;
    const secDone = secNodes.filter(n => n.done).length;
    const secXpTotal = secNodes.reduce((a, n) => a + n.xp, 0);
    const secXpEarned = secNodes.filter(n => n.done).reduce((a, n) => a + n.xp, 0);
    const isCurrentSection = gs.current && gs.current.unit.section === section;
    html += "<section class=\"path-section" + (isCurrentSection ? " current" : "") + "\" data-path-section=\"" + section + "\">" +
      "<div class=\"path-section-banner\"><div class=\"path-section-code\" dir=\"ltr\">" + escapeHtml(code) + "</div>" +
      "<div class=\"path-section-text\"><div class=\"path-section-title\">" + escapeHtml(t("pathSection", { a: code })) + (isCurrentSection ? " · " + escapeHtml(t("pathTodayCurrent")) : "") + "</div>" +
      "<div class=\"path-section-goal\">" + escapeHtml(t("pathGoal", { a: t(pathGoalKey(section)) })) + "</div>" +
      "<div class=\"path-section-meta\">" + escapeHtml(t("pathSectionProgress", { a: num(secDone), b: num(secNodes.length) })) + " · " + escapeHtml(t("pathXpEarned", { a: num(secXpEarned), b: num(secXpTotal) })) + "</div></div></div>";
    let lastUnit = -1;
    secNodes.forEach(n => {
      if (n.unit.index !== lastUnit) {
        lastUnit = n.unit.index;
        const unitNodes = secNodes.filter(x => x.unit.index === lastUnit);
        const unitDone = unitNodes.filter(x => x.done).length;
        html += "<div class=\"path-level-head\" data-path-level=\"" + (lastUnit + 1) + "\"><span class=\"path-level-name\">" + escapeHtml(pathLessonName(secNodes.find(x => x.unit.index === lastUnit).unit)) + " · " + escapeHtml(code) + "</span> <span class=\"side-badge\">" + escapeHtml(fracText(unitDone, unitNodes.length)) + "</span></div>";
      }
      html += pathNodeHtml(n, true);
    });
    html += "</section>";
  });
  const wrap = document.createElement("div");
  wrap.className = "today-wrap path-wrap";
  wrap.innerHTML = html;
  grid.innerHTML = "";
  grid.appendChild(wrap);
  if (countEl) countEl.textContent = t("homeTitle");
  bindPathNodes(wrap);
  bindPathBackButtons(wrap);
}
function renderTodayLevel() {
  const grid = $("grid");
  const empty = $("empty");
  const countEl = $("count");
  if (!grid) return;
  pathCheckPending();
  if (empty) empty.style.display = "none";
  if (pageObserver) pageObserver.disconnect();
  const gs = germanScore();
  const unit = gs.current ? gs.current.unit : gs.units[gs.units.length - 1];
  const levelNodes = gs.nodes.filter(n => n.unit.index === unit.index);
  const levelDone = levelNodes.filter(n => n.done).length;
  const xp = loadXpSafe();
  const rank = rankFor(xp.total);
  const streak = getStreak();
  const quests = dailyQuestsToday();
  const due = srsDueWords().length;
  const mistakes = mistakesCounts().total;
  const wrap = document.createElement("div");
  wrap.className = "today-wrap path-today-wrap";
  wrap.innerHTML =
    "<section class=\"home-hero today-hero\"><h1>" + escapeHtml(t("todayPlan")) + "</h1>" +
    "<p class=\"home-hero-sub\">" + escapeHtml(t("pathTodaySub")) + "</p>" +
    "<div class=\"home-hero-meta\"><span class=\"home-meta-chip\">" + escapeHtml(t("homeStreakLine", { a: num(streak) })) + "</span> <span class=\"home-meta-chip\">" + escapeHtml(t("homeXpLine", { a: num(xp.total), b: rank.name })) + "</span> <span class=\"home-meta-chip\">" + escapeHtml(t("pathScore")) + ": " + escapeHtml(pathScoreText(gs.score)) + "/100</span></div></section>" +
    "<section class=\"path-section current path-today-level\" data-path-section=\"" + unit.section + "\">" +
    "<div class=\"path-section-banner\"><div class=\"path-section-code\" dir=\"ltr\">" + escapeHtml(unit.code) + "</div>" +
    "<div class=\"path-section-text\"><div class=\"path-section-title\">" + escapeHtml(t("pathTodayTitle")) + ": " + escapeHtml(pathLessonName(unit)) + " · " + escapeHtml(unit.code) + "</div>" +
    "<div class=\"path-section-goal\">" + escapeHtml(t("pathGoal", { a: t(pathGoalKey(unit.section)) })) + "</div>" +
    "<div class=\"path-section-meta\">" + escapeHtml(t("pathLevelDoneCount", { a: num(levelDone), b: num(levelNodes.length) })) + " · " + escapeHtml(pathPositionText(gs)) + "</div></div></div>" +
    "<div class=\"path-train\">" + levelNodes.map(n => pathNodeHtml(n, true)).join("") + "</div></section>" +
    "<div class=\"today-stats\"><div class=\"today-stat-line\">" + escapeHtml(t("dueToday", { n: num(due) })) + (mistakes ? " · " + escapeHtml(t("mistakesCountLine", { a: num(mistakes), b: num(Object.keys(mistakesCounts().bySource).length) })) : "") + "</div></div>" +
    "<div class=\"today-section\"><div class=\"today-section-title\">" + escapeHtml(t("quests")) + "</div>" +
    quests.map(q => "<div class=\"today-quest" + (q.done ? " done" : "") + "\"><span class=\"today-quest-icon\">" + (q.done ? icon("check") : icon("target")) + "</span><span class=\"today-quest-text\"><span class=\"today-quest-title\">" + escapeHtml(settings.lang === "en" ? q.en : q.fa) + "</span><span class=\"today-quest-sub\">" + escapeHtml((q.levelCode ? t("pathQuestLevel", { a: q.levelCode, b: num(q.levelNum) }) + " · " : "") + t("questReward", { a: plusText(q.xp), b: plusText(q.gems) })) + " · " + escapeHtml(fracText(q.prog, q.target)) + (q.done ? " · " + escapeHtml(t("questDone")) : "") + "</span></span></div>").join("") +
    "</div>";
  grid.innerHTML = "";
  grid.appendChild(wrap);
  if (countEl) countEl.textContent = t("todayPlan");
  bindPathNodes(wrap);
  bindPathBackButtons(wrap);
}
function pathPositionText(gs) {
  const cur = gs.current;
  return t("pathPosition", { a: num(gs.level), b: num(gs.units.length), c: num(cur ? cur.slot + 1 : 10), d: num(10) });
}
function positionPathCurrent(instant) {
  const el = document.querySelector(".path-node.current");
  if (!el || !el.scrollIntoView) return;
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const run = () => { try { el.scrollIntoView({ block: "center", behavior: instant || reduced ? "auto" : "smooth" }); } catch (e) { el.scrollIntoView(); } updatePathBackButton(); setTimeout(updatePathBackButton, instant || reduced ? 60 : 700); };
  if (window.requestAnimationFrame) window.requestAnimationFrame(run);
  else run();
}
function germanScoreHtml() {
  const gs = germanScore();
  return "<div class=\"profile-score-card\"><div class=\"path-score-num\" dir=\"ltr\">" + escapeHtml(pathScoreText(gs.score)) + "<span class=\"path-score-max\">/100</span></div>" +
    "<div class=\"path-score-label\">" + escapeHtml(t("pathScore")) + " · " + escapeHtml(t("pathScoreLevel", { a: gs.code })) + " · " + escapeHtml(gs.current ? pathLessonName(gs.current.unit) : pathPositionText(gs)) + "</div>" +
    "<div class=\"stat-bar path-score-bar\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"" + gs.score + "\" aria-label=\"" + escapeHtml(t("pathScore")) + "\"><span class=\"stat-fill\" style=\"width: " + gs.score + "%\"></span></div>" +
    "<div class=\"stat-sub\">" + escapeHtml(t("pathNodesDone", { a: num(gs.done), b: num(gs.total) })) + "</div>" +
    "<div class=\"stat-sub\">" + escapeHtml(t("pathScoreFormula")) + "</div></div>";
}
function openHome(isBoot) {
  if (!isBoot) navPush("home", navCurrentRestore());
  resetViewState();
  closeQuiz();
  homeMode = true;
  reviewCenterMode = false;
  todayMode = false;
  activeLevel = { number: 0, title: t("homeTitle"), subtitle: t("homeSub"), color: "gray", words: [] };
  if (!isBoot) recordLastView("home");
  renderHome();
  syncNavCurrent("home");
  closeSidebar();
  positionPathCurrent(!!isBoot);
}
function renderHome() {
  renderHomePath();
}
function openReviewCenter(focus) {
  navPush("reviewcenter", navCurrentRestore());
  resetViewState();
  closeQuiz();
  reviewCenterMode = true;
  homeMode = false;
  todayMode = false;
  activeLevel = { number: 0, title: t("reviewCenter"), subtitle: t("reviewCenterSub"), color: "gray", words: [] };
  recordLastView("reviewcenter");
  renderReviewCenter();
  syncNavCurrent("reviewcenter");
  closeSidebar();
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (focus) {
    const el = document.getElementById(focus === "weak" ? "weakSkillsSection" : "mistakesSection");
    if (el && el.scrollIntoView) el.scrollIntoView({ block: "start" });
  }
}
function mistakeSourceLabel(source) {
  const labels = {
    quiz: ["آزمون", "Quiz"], level: ["آزمون سطح", "Level quiz"], category: ["آزمون دسته‌بندی", "Category quiz"],
    comprehensive: ["آزمون جامع", "Cumulative quiz"], daily: ["آزمون روزمرگی", "Daily-life quiz"],
    review: ["مرور", "Review"], due: ["مرور سررسید", "Due review"], dictation: ["دیکته", "Dictation"],
    grammar: ["گرامر", "Grammar"], conversation: ["مکالمه", "Conversation"], story: ["داستان", "Story"],
    writing: ["نوشتار", "Writing"], cases: ["حالت‌ها", "Cases"], exam: ["آزمون رسمی", "Exam practice"],
    placement: ["تعیین سطح", "Placement"], plant: ["کاشت واژه", "Planting"], speed: ["مرور سرعتی", "Speed review"],
    flash: ["فلش‌کارت", "Flashcards"], matching: ["جفت‌های هم‌معنی", "Matching pairs"], prod: ["تولید جمله", "Production"], today: ["آزمون امروز", "Today's exam"]
  };
  const pair = labels[source] || [source, source];
  return settings.lang === "en" ? pair[1] : pair[0];
}
function mistakeSkillLabel(skill) {
  const labels = { words: t("weakWords"), listening: t("weakListening"), speaking: t("weakSpeaking"), grammar: t("weakGrammar"), writing: t("weakWriting"), reading: t("weakReading"), mistakes: t("weakMistakes") };
  return labels[skill] || skill;
}
function weakSkillRows() {
  const counts = mistakesCounts();
  const sp = skillProgress();
  const pctFor = key => {
    const found = sp.skills.find(s => s.key === key);
    return found ? found.pct : null;
  };
  const rows = [
    { id: "mistakes", icon: "target", title: t("weakMistakes"), skill: "mistakes", pct: null },
    { id: "words", icon: "book", title: t("weakWords"), skill: "words", pct: pctFor("vocab") },
    { id: "listening", icon: "message", title: t("weakListening"), skill: "listening", pct: null },
    { id: "speaking", icon: "chat", title: t("weakSpeaking"), skill: "speaking", pct: null, note: t("weakSpeakingNote") },
    { id: "grammar", icon: "type", title: t("weakGrammar"), skill: "grammar", pct: pctFor("grammar") },
    { id: "writing", icon: "file", title: t("weakWriting"), skill: "writing", pct: pctFor("writing") },
    { id: "reading", icon: "newspaper", title: t("weakReading"), skill: "reading", pct: pctFor("reading") }
  ];
  rows.forEach(row => {
    row.mistakes = row.id === "mistakes" ? counts.total : (counts.bySkill[row.skill] || 0);
  });
  return rows.sort((a, b) => (b.mistakes - a.mistakes) || ((a.pct == null ? 101 : a.pct) - (b.pct == null ? 101 : b.pct)));
}
function openWeakSkill(id) {
  if (id === "mistakes") { reviewFilter = "all"; openReviewCenter(); return; }
  if (id === "words") {
    const diff = difficultWords();
    if (diff.length >= 4) startQuiz({ id: "review-difficult", title: t("difficult"), words: diff }, quizKinds(true));
    else if (learnedWords().length >= 4) startReviewQuiz();
    else switchLevel(todayLevel());
    return;
  }
  if (id === "listening") { openDictation(); return; }
  if (id === "speaking") { if (typeof EXAM_openSpeakTrainer === "function") EXAM_openSpeakTrainer(); return; }
  if (id === "grammar") { openTodaySkill("grammar"); return; }
  if (id === "writing") { openWriting(); return; }
  if (id === "reading") { if (typeof EXAM_openReadingPicker === "function") EXAM_openReadingPicker(); else openStoryPicker(); }
}
function reviewSummaryHtml(showTitle) {
  const due = srsDueWords().length;
  const mistakes = mistakesCounts().total;
  const difficult = difficultWords().length;
  const weak = weakSkillRows().filter(r => r.mistakes > 0).length;
  const tile = (action, iconName, title, value) => "<button class=\"review-tile\" type=\"button\" data-review-action=\"" + action + "\"><span class=\"review-tile-icon\">" + icon(iconName) + "</span> <span class=\"review-tile-title\">" + escapeHtml(title) + "</span> <span class=\"review-tile-count side-badge\">" + num(value) + "</span></button>";
  return "<section class=\"review-summary home-section\">" + (showTitle === false ? "" : "<h2 class=\"today-section-title home-section-title\">" + escapeHtml(t("reviewCenter")) + "</h2> ") + "<div class=\"today-stat-line\">" + escapeHtml(t("reviewCenterSub")) + "</div><div class=\"review-grid\">" +
    tile("due", "clock", t("reviewDueTile"), due) +
    tile("mistakes", "target", t("reviewMistakesTile"), mistakes) +
    tile("difficult", "zap", t("reviewDifficultTile"), difficult) +
    tile("weak", "stats", t("reviewWeakTile"), weak) +
    tile("matching", "zap", t("matchingTitle"), due + mistakes + difficult) +
    "</div></section>";
}
function bindReviewSummary(root) {
  if (!root) return;
  root.querySelectorAll("[data-review-action]").forEach(btn => {
    btn.addEventListener("click", () => {
      const action = btn.dataset.reviewAction;
      if (action === "due") {
        if (srsDueWords().length > 0) startDueQuiz();
        else openReviewCenter();
      } else if (action === "difficult") openDifficult();
      else if (action === "weak") openReviewCenter("weak");
      else if (action === "matching") { if (window.DeVocMatching) window.DeVocMatching.open({ onBack: openReviewCenter }); }
      else openReviewCenter("mistakes");
    });
  });
}
function renderReviewCenter() {
  const grid = $("grid");
  const empty = $("empty");
  const countEl = $("count");
  if (!grid) return;
  if (empty) empty.style.display = "none";
  const toolbar = document.querySelector(".toolbar");
  if (toolbar) toolbar.style.display = "none";
  const tools = $("levelTools");
  if (tools) tools.style.display = "none";
  const qb = $("levelQuizBtn");
  if (qb) qb.style.display = "none";
  if (pageObserver) pageObserver.disconnect();
  const counts = mistakesCounts();
  const all = counts.list;
  const sources = Object.keys(counts.bySource).sort();
  const skills = Object.keys(counts.bySkill).sort();
  if (reviewFilter !== "all" && sources.indexOf(reviewFilter) === -1 && skills.indexOf(reviewFilter) === -1) reviewFilter = "all";
  const filtered = reviewFilter === "all" ? all : all.filter(m => String(m.source || "") === reviewFilter || String(m.skill || "") === reviewFilter);
  reviewCenterItems = filtered;
  const chip = (value, label, count) => "<button class=\"picker-chip" + (reviewFilter === value ? " active" : "") + "\" type=\"button\" data-mistake-filter=\"" + escapeHtml(value) + "\" aria-pressed=\"" + (reviewFilter === value ? "true" : "false") + "\">" + escapeHtml(label) + " <span class=\"side-badge\">" + num(count) + "</span></button>";
  let mistakesHtml = "";
  if (!all.length) {
    mistakesHtml = "<div class=\"today-section\"><div class=\"today-section-title\">" + escapeHtml(t("mistakesEmpty")) + "</div><div class=\"today-stat-line\">" + escapeHtml(t("mistakesEmptySub")) + "</div><button class=\"quiz-btn\" type=\"button\" id=\"mistakesQuizBtn\">" + icon("quiz", "nav-icon btn-icon") + "<span>" + escapeHtml(t("mistakesStartQuiz")) + "</span></button></div>";
  } else {
    const groups = {};
    filtered.forEach((m, idx) => {
      const source = String(m.source || "quiz");
      if (!groups[source]) groups[source] = [];
      groups[source].push({ m: m, idx: idx });
    });
    mistakesHtml = Object.keys(groups).sort().map(source => {
      const cards = groups[source].map(item => {
        const m = item.m;
        const explain = settings.lang === "en" ? (m.explanationEn || m.explanationFa || "") : (m.explanationFa || m.explanationEn || "");
        const promptDir = isFaText(m.prompt) ? "rtl" : "ltr";
        const correctDir = isFaText(m.correct) ? "rtl" : "ltr";
        const audio = m.audioKey && audioFileFor(m.audioKey) ? "<div class=\"mistake-audio\">" + audioButton(m.audioKey) + "</div>" : "";
        return "<article class=\"mistake-card\" data-mistake-idx=\"" + item.idx + "\">" +
          "<div class=\"mistake-card-head\"><span class=\"side-badge\">" + escapeHtml(mistakeSourceLabel(source)) + "</span><span class=\"side-badge\">" + escapeHtml(mistakeSkillLabel(String(m.skill || "words"))) + "</span></div>" +
          (m.prompt ? "<div class=\"mistake-prompt\" dir=\"" + promptDir + "\">" + escapeHtml(m.prompt) + "</div>" : "") +
          (m.chosen ? "<div class=\"mistake-chosen\"><span>" + escapeHtml(t("mistakesChosen")) + ": </span><span dir=\"" + (isFaText(m.chosen) ? "rtl" : "ltr") + "\">" + escapeHtml(m.chosen) + "</span></div>" : "") +
          "<div class=\"mistake-correct\"><span>" + escapeHtml(t("mistakesCorrect")) + ": </span><strong dir=\"" + correctDir + "\">" + escapeHtml(m.correct) + "</strong></div>" +
          (explain ? "<div class=\"mistake-explain grammar-explain\" dir=\"" + (isFaText(explain) ? "rtl" : "ltr") + "\">" + grammarInlineHtml(explain) + "</div>" : "") +
          audio +
          "<button class=\"quiz-btn mistake-retry-btn\" type=\"button\" data-retry-idx=\"" + item.idx + "\">" + escapeHtml(t("mistakesRetry")) + "</button>" +
          "<div class=\"mistake-retry\" hidden><input type=\"text\" class=\"dict-input mistake-retry-input\" dir=\"auto\" autocomplete=\"off\" autocapitalize=\"off\" spellcheck=\"false\" placeholder=\"" + escapeHtml(t("mistakesRetryPh")) + "\" aria-label=\"" + escapeHtml(t("mistakesRetryPh")) + "\">" +
          "<button class=\"quiz-btn mistake-retry-check\" type=\"button\" data-retry-check=\"" + item.idx + "\">" + escapeHtml(t("mistakesRetryCheck")) + "</button>" +
          "<div class=\"mistake-retry-feedback\" aria-live=\"polite\"></div></div>" +
          "</article>";
      }).join("");
      return "<div class=\"mistake-group\"><h3>" + escapeHtml(mistakeSourceLabel(source)) + " <span class=\"side-badge\">" + num(groups[source].length) + "</span></h3><div class=\"mistake-list\">" + cards + "</div></div>";
    }).join("");
  }
  const weakRows = weakSkillRows().map(row => {
    const sub = row.mistakes > 0
      ? num(row.mistakes) + " — " + t("reviewMistakesTile")
      : (row.pct == null ? t("weakNoData") : t("skillOf", { a: num(row.pct), b: num(100) }));
    return "<button class=\"weak-skill-row\" type=\"button\" data-weak-skill=\"" + row.id + "\"><span class=\"weak-skill-icon\">" + icon(row.icon) + "</span><span class=\"weak-skill-text\"><span class=\"weak-skill-title\">" + escapeHtml(row.title) + "</span> <span class=\"weak-skill-sep\" aria-hidden=\"true\">—</span> <span class=\"weak-skill-sub\">" + escapeHtml(sub) + (row.note ? " — " + escapeHtml(row.note) : "") + "</span></span><span class=\"side-badge\">" + num(row.mistakes) + "</span></button>";
  }).join("");
  const diff = difficultWords();
  grid.innerHTML = "<div class=\"review-center\">" +
    "<section class=\"home-hero\"><h1>" + escapeHtml(t("reviewCenter")) + "</h1><p>" + escapeHtml(t("reviewCenterSub")) + "</p></section>" +
    reviewSummaryHtml() +
    "<section id=\"mistakesSection\"><div class=\"today-section-title\">" + escapeHtml(t("reviewMistakesTile")) + "</div>" +
    "<div class=\"today-stat-line\">" + escapeHtml(t("mistakesCountLine", { a: num(counts.total), b: num(sources.length) })) + "</div>" +
    (all.length ? "<div class=\"picker-chip-row mistake-filters\">" + chip("all", t("mistakesAll"), all.length) + sources.map(s => chip(s, mistakeSourceLabel(s), counts.bySource[s])).join("") + skills.map(s => chip(s, mistakeSkillLabel(s), counts.bySkill[s])).join("") + "</div>" : "") +
    mistakesHtml + "</section>" +
    "<section id=\"weakSkillsSection\"><div class=\"today-section-title\">" + escapeHtml(t("weakSkillsTitle")) + "</div><div class=\"weak-skill-list\">" + weakRows + "</div></section>" +
    "<section id=\"difficultSection\"><div class=\"today-section-title\">" + escapeHtml(t("reviewDifficultTile")) + " <span class=\"side-badge\">" + num(diff.length) + "</span></div>" +
    (diff.length ? "<div class=\"today-stat-line\">" + escapeHtml(t("difficultSub")) + "</div><button class=\"quiz-btn\" type=\"button\" id=\"reviewDiffOpenBtn\">" + escapeHtml(t("reviewOpenCenter")) + "</button><div class=\"grid review-diff-grid\" id=\"reviewDiffGrid\"></div>" : "<div class=\"today-stat-line\">" + escapeHtml(t("difficultEmpty")) + "</div>") +
    "</section></div>";
  if (countEl) countEl.textContent = t("reviewCenter");
  bindReviewSummary(grid);
  const mq = $("mistakesQuizBtn");
  if (mq) mq.addEventListener("click", openQuizPicker);
  grid.querySelectorAll("[data-mistake-filter]").forEach(btn => btn.addEventListener("click", () => { reviewFilter = btn.dataset.mistakeFilter; renderReviewCenter(); }));
  grid.querySelectorAll("[data-weak-skill]").forEach(btn => btn.addEventListener("click", () => openWeakSkill(btn.dataset.weakSkill)));
  grid.querySelectorAll("[data-retry-idx]").forEach(btn => btn.addEventListener("click", () => {
    const card = btn.closest(".mistake-card");
    const box = card ? card.querySelector(".mistake-retry") : null;
    if (box) {
      box.hidden = !box.hidden;
      const input = box.querySelector(".mistake-retry-input");
      if (!box.hidden && input) input.focus();
    }
  }));
  grid.querySelectorAll("[data-retry-check]").forEach(btn => btn.addEventListener("click", () => {
    const idx = parseInt(btn.dataset.retryCheck, 10);
    const m = reviewCenterItems[idx];
    const card = btn.closest(".mistake-card");
    const input = card ? card.querySelector(".mistake-retry-input") : null;
    const feedback = card ? card.querySelector(".mistake-retry-feedback") : null;
    if (!m || !input) return;
    const ok = normWrite(input.value) === normWrite(m.correct) || dictNorm(input.value) === dictNorm(m.correct);
    const api = mistakesApi();
    if (api && typeof api.markRetry === "function") { try { api.markRetry(m.id, ok); } catch (e) {} }
    playFeedback(ok ? "correct" : "wrong");
    if (ok) {
      if (api && typeof api.clearMastered === "function") { try { api.clearMastered(m.id); } catch (e) {} }
      if (feedback) feedback.textContent = t("mistakesRetryOk");
      updateReviewBadge();
      setTimeout(() => { if (reviewCenterMode) renderReviewCenter(); }, 700);
    } else if (feedback) {
      feedback.textContent = t("mistakesRetryBad") + " " + t("mistakesCorrect") + ": " + m.correct;
    }
    if (feedback) scrollDownToFeedback(feedback, null);
  }));
  const diffGrid = $("reviewDiffGrid");
  if (diffGrid) diff.slice(0, 12).forEach(w => diffGrid.appendChild(renderCard(w)));
  const diffOpen = $("reviewDiffOpenBtn");
  if (diffOpen) diffOpen.addEventListener("click", openDifficult);
}

init();

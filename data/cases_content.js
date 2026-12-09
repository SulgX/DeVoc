window.CASES_CONTENT = {
  intro_fa: "در فارسی نقش اسم در جمله بیشتر از جای آن و حرف اضافه فهمیده می‌شود، اما در آلمانی خودِ اسم و حرف تعریفش شکل عوض می‌کنند تا نقششان معلوم شود. این تغییر شکل «حالت» (Kasus) نام دارد و چهار حالت داریم: Nominativ، Akkusativ، Dativ و Genitiv. خبر خوب این است که در بیشتر اسم‌ها خودِ اسم ثابت می‌ماند و فقط حرف تعریف تغییر می‌کند؛ پس اگر جدول حرف‌های تعریف را بلد باشید، بخش بزرگی از راه را رفته‌اید. سه جا خودِ اسم هم پسوند می‌گیرد: در Genitiv مفردِ مذکر و خنثی معمولاً -(e)s، در Dativ جمع معمولاً -n، و در اسم‌های مذکر ضعیف (N-Deklination) در همهٔ حالت‌های غیر از Nominativ مفرد پسوند -(e)n.",
  intro_en: "German marks the role of a noun in the sentence by changing its article, and sometimes the noun itself. There are four cases: Nominativ, Akkusativ, Dativ and Genitiv. Learn the article table first; then remember the three places where the noun itself takes an ending: genitive singular -(e)s for masculine and neuter nouns, dative plural -n, and -(e)n in weak masculine nouns.",
  cases: [
    {
      id: "nom",
      de: "Nominativ",
      fa: "حالت فاعلی",
      en: "Nominative",
      question_fa: "چه کسی؟ چه چیزی؟ (Wer? Was?)",
      question_en: "Who? What? (Wer? Was?)",
      body_fa: [
        "Nominativ حالتِ فاعل است؛ یعنی انجام‌دهندهٔ کار یا موضوع جمله. هر وقت می‌خواهید فاعل را پیدا کنید بپرسید: «چه کسی یا چه چیزی این کار را می‌کند؟» پاسخ همان Nominativ است: Der Lehrer erklärt die Regel. — معلم قاعده را توضیح می‌دهد؛ «چه کسی توضیح می‌دهد؟ معلم» پس der Lehrer فاعل است.",
        "بعد از فعل‌های sein (بودن)، werden (شدن) و bleiben (ماندن) هم Nominativ می‌آید، چون این فعل‌ها مفعول نمی‌گیرند و دو طرفشان یک چیز است: Er ist ein guter Lehrer. — او معلم خوبی است. اینجا ein guter Lehrer مفعول نیست، خودِ «او»ست، پس Nominativ می‌ماند.",
        "شکل پایهٔ اسم در واژه‌نامه همین Nominativ مفرد است و جنسیت اسم (der/die/das) از همین‌جا خوانده می‌شود. به همین دلیل هر اسم را همیشه با حرف تعریفش یاد بگیرید، نه تنها."
      ],
      body_en: [
        "The nominative marks the subject: who or what performs the action. Der Lehrer erklärt die Regel. — The teacher explains the rule.",
        "After sein, werden and bleiben the complement also stays nominative: Er ist ein guter Lehrer. — He is a good teacher.",
        "The dictionary form of a noun is its nominative singular, so always learn a noun together with its article."
      ]
    },
    {
      id: "akk",
      de: "Akkusativ",
      fa: "حالت مفعول مستقیم",
      en: "Accusative",
      question_fa: "چه کسی را؟ چه چیزی را؟ (Wen? Was?)",
      question_en: "Whom? What? (Wen? Was?)",
      body_fa: [
        "Akkusativ حالتِ مفعول مستقیم است؛ یعنی چیزی که کار مستقیم روی آن انجام می‌شود. بپرسید: «چه کسی را یا چه چیزی را؟» Ich sehe den Mann. — مرد را می‌بینم؛ «چه کسی را می‌بینم؟ مرد را» پس den Mann مفعول مستقیم است.",
        "تنها تغییری که در جدول می‌بینید در مذکر مفرد است: der می‌شود den. مؤنث، خنثی و جمع در Akkusativ دقیقاً مثل Nominativ می‌مانند (die، das، die). همین یک نکته نیمی از اشتباه‌های رایج را از بین می‌برد.",
        "بعضی حرف‌های اضافه همیشه Akkusativ می‌خواهند، هر معنایی که داشته باشند: für (برای)، durch (از میان/به‌وسیلهٔ)، gegen (بر ضد/به سمت)، ohne (بدون) و um (دورِ/در ساعت). این پنج‌تا را مثل یک شعر حفظ کنید: für, durch, gegen, ohne, um — همیشه Akkusativ.",
        "حرف‌های اضافهٔ دوحالته (in, an, auf, über, unter, vor, hinter, neben, zwischen) وقتی حرکت و مقصد را نشان می‌دهند Akkusativ می‌گیرند: Ich gehe in die Schule. — به مدرسه می‌روم (حرکت به سمت مقصد)."
      ],
      body_en: [
        "The accusative marks the direct object: Ich sehe den Mann. — I see the man.",
        "Only masculine singular changes: der becomes den. Feminine, neuter and plural stay die, das, die.",
        "für, durch, gegen, ohne and um always take the accusative.",
        "Two-way prepositions take the accusative for movement towards a destination: Ich gehe in die Schule."
      ]
    },
    {
      id: "dat",
      de: "Dativ",
      fa: "حالت مفعول غیرمستقیم",
      en: "Dative",
      question_fa: "به چه کسی؟ برای چه کسی؟ (Wem?)",
      question_en: "To whom? For whom? (Wem?)",
      body_fa: [
        "Dativ حالتِ مفعول غیرمستقیم است؛ یعنی گیرنده یا بهره‌مندِ کار. در جملهٔ Der Lehrer gibt dem Schüler das Buch. — معلم کتاب را به دانش‌آموز می‌دهد، کتاب مفعول مستقیم است (das Buch، Akkusativ) و دانش‌آموز گیرنده است (dem Schüler، Dativ). ترتیب معمول در جمله: اول Dativ، بعد Akkusativ.",
        "حرف‌های تعریف در Dativ این‌ها هستند: dem (مذکر)، der (مؤنث)، dem (خنثی) و den (جمع). در جمع، اگر اسم به -n یا -s ختم نشود، خودش هم یک -n می‌گیرد: den Kindern، den Lehrern. جمع‌های بیگانه با پایان -a یا -i استثنا هستند و -n نمی‌گیرند: den Praktika، den Tempi. این -n جمعِ Dativ را فراموش نکنید.",
        "بعضی حرف‌های اضافه همیشه Dativ می‌خواهند: mit (با)، bei (نزد/پیش)، nach (بعد از/به سمت)، von (از)، zu (به)، aus (از داخل/اهل) و gegenüber (روبه‌روی). gegenüber معمولاً بعد از اسم می‌آید: dem Park gegenüber.",
        "بعضی فعل‌ها هم به‌جای مفعول مستقیم، Dativ می‌گیرند و این را باید با خودِ فعل حفظ کرد: helfen (کمک کردن)، danken (تشکر کردن)، gefallen (پسندیده بودن)، gratulieren (تبریک گفتن)، antworten (پاسخ دادن) و gehören (متعلق بودن). Ich helfe dem Mann. — به مرد کمک می‌کنم، نه «مرد را کمک می‌کنم».",
        "حرف‌های اضافهٔ دوحالته وقتی مکانِ ثابت را نشان می‌دهند Dativ می‌گیرند: Ich bin in der Schule. — در مدرسه هستم (بدون حرکت)."
      ],
      body_en: [
        "The dative marks the indirect object, the receiver: Der Lehrer gibt dem Schüler das Buch.",
        "Articles: dem, der, dem, den. Plural nouns also add -n unless they already end in -n or -s: den Kindern. Retained foreign plurals in -a or -i take no -n: den Praktika, den Tempi.",
        "mit, bei, nach, von, zu, aus and gegenüber always take the dative.",
        "Some verbs govern the dative: helfen, danken, gefallen, gratulieren, antworten, gehören. Ich helfe dem Mann.",
        "Two-way prepositions take the dative for a fixed location: Ich bin in der Schule."
      ]
    },
    {
      id: "gen",
      de: "Genitiv",
      fa: "حالت ملکی و وابستگی",
      en: "Genitive",
      question_fa: "مالِ چه کسی؟ (Wessen?)",
      question_en: "Whose? (Wessen?)",
      body_fa: [
        "Genitiv بیشتر برای مالکیت و وابستگی به کار می‌رود و در فارسی همان «ـِ» اضافه است: das Auto des Mannes — ماشینِ مرد؛ die Farbe der Blume — رنگِ گل. بپرسید: «مالِ چه کسی؟»",
        "حرف‌های تعریف Genitiv: des (مذکر)، der (مؤنث)، des (خنثی) و der (جمع). اسمِ مذکر و خنثی در مفرد پسوند -(e)s می‌گیرد: des Mannes، des Kindes، des Lehrers. اسم‌های تک‌هجایی و اسم‌هایی که به صدای s ختم می‌شوند معمولاً -es می‌گیرند (des Hauses)، بقیه بیشتر -s.",
        "بعضی حرف‌های اضافه Genitiv می‌خواهند: wegen (به‌خاطر)، während (در طولِ)، trotz (با وجودِ)، statt (به‌جای) و innerhalb (در داخلِ). Wegen des Wetters bleiben wir zu Hause. — به‌خاطر هوا در خانه می‌مانیم. در گفتار روزمره بعد از wegen و trotz گاهی Dativ هم شنیده می‌شود، اما در نوشتار رسمی و آزمون، Genitiv درست است.",
        "در آلمانی امروز برای مالکیت در گفتار، von + Dativ هم زیاد به کار می‌رود: das Auto von dem Mann. اما Genitiv شکل رسمی و نوشتاری است و در آزمون‌ها همان را از شما می‌خواهند."
      ],
      body_en: [
        "The genitive expresses possession: das Auto des Mannes — the man's car.",
        "Articles: des, der, des, der. Masculine and neuter singular nouns add -(e)s: des Mannes, des Kindes.",
        "wegen, während, trotz, statt and innerhalb take the genitive: Wegen des Wetters bleiben wir zu Hause.",
        "Spoken German often uses von + dative instead, but the genitive is the formal and exam form."
      ]
    }
  ],
  article_table: [
    { case: "Nominativ", der: "der", die: "die", das: "das", plural: "die" },
    { case: "Akkusativ", der: "den", die: "die", das: "das", plural: "die" },
    { case: "Dativ", der: "dem", die: "der", das: "dem", plural: "den" },
    { case: "Genitiv", der: "des", die: "der", das: "des", plural: "der" }
  ],
  gender_intro_fa: "جنسیت اسم در آلمانی برای بیشتر اسم‌های بی‌جان از معنا فهمیده نمی‌شود؛ از پسوند اسم فهمیده می‌شود. پسوندها قاعده‌های بسیار قابل اعتمادی می‌سازند. هر جا قاعده‌ای نبود، اسم را با حرف تعریف و جمعش یک‌جا حفظ کنید: der Tisch, die Tische. جنسیت را جدا از اسم یاد گرفتن، مثل یاد گرفتن نصف کلمه است.",
  gender_intro_en: "For most inanimate nouns, gender follows the ending, not the meaning. Where no rule applies, memorise the noun together with its article and plural: der Tisch, die Tische.",
  gender: [
    {
      art: "die",
      title_fa: "مؤنث — die",
      title_en: "Feminine — die",
      rules: [
        { de: "-ung", fa: "تقریباً همیشه مؤنث: die Zeitung، die Wohnung، die Übung", en: "Almost always feminine: die Zeitung, die Wohnung" },
        { de: "-heit / -keit", fa: "همیشه مؤنث: die Freiheit، die Möglichkeit، die Gesundheit", en: "Always feminine: die Freiheit, die Möglichkeit" },
        { de: "-schaft", fa: "همیشه مؤنث: die Freundschaft، die Mannschaft", en: "Always feminine: die Freundschaft" },
        { de: "-ei / -ie", fa: "مؤنث: die Bäckerei، die Demokratie، die Familie", en: "Feminine: die Bäckerei, die Familie" },
        { de: "-ion / -tät / -ik / -ur", fa: "مؤنث: die Nation، die Universität، die Musik، die Natur", en: "Feminine: die Nation, die Universität, die Musik, die Natur" },
        { de: "-e", fa: "بیشتر اسم‌های پایان‌یافته به -e مؤنث‌اند: die Blume، die Straße، die Lampe؛ اما استثنا هم هست: der Käse، das Auge", en: "Most nouns in -e are feminine: die Blume, die Straße; exceptions: der Käse, das Auge" },
        { de: "زن‌ها و نقش‌های زنانه", fa: "die Frau، die Mutter، die Lehrerin؛ پسوند -in برای شغل زنانه همیشه مؤنث است", en: "Women and female roles: die Frau, die Lehrerin" }
      ]
    },
    {
      art: "der",
      title_fa: "مذکر — der",
      title_en: "Masculine — der",
      rules: [
        { de: "-er (انجام‌دهنده)", fa: "اسمِ فاعل و ابزار بیشتر مذکر است: der Lehrer، der Fahrer، der Computer، der Drucker؛ استثناهای معروف: die Mutter، die Tochter، das Fenster", en: "Agent and instrument nouns in -er are usually masculine: der Lehrer, der Computer; exceptions: die Mutter, das Fenster" },
        { de: "-ling / -ismus / -or", fa: "مذکر: der Frühling، der Tourismus، der Motor", en: "Masculine: der Frühling, der Tourismus, der Motor" },
        { de: "-ig / -ich", fa: "مذکر: der Honig، der Teppich", en: "Masculine: der Honig, der Teppich" },
        { de: "مردها و نقش‌های مردانه", fa: "der Mann، der Vater، der Arzt", en: "Men and male roles: der Mann, der Vater" },
        { de: "روزها، ماه‌ها، فصل‌ها", fa: "همیشه مذکر: der Montag، der Januar، der Sommer", en: "Days, months and seasons are masculine: der Montag, der Januar, der Sommer" },
        { de: "جهت‌ها و بادها", fa: "der Norden، der Süden، der Wind", en: "Compass points and winds: der Norden, der Wind" }
      ]
    },
    {
      art: "das",
      title_fa: "خنثی — das",
      title_en: "Neuter — das",
      rules: [
        { de: "-chen / -lein", fa: "همیشه خنثی، حتی برای دختر: das Mädchen، das Häuschen، das Büchlein. پسوند کوچک‌ساز جنسیت را خنثی می‌کند", en: "Always neuter, even das Mädchen. The diminutive overrides natural gender" },
        { de: "-ment / -um / -tum", fa: "بیشتر خنثی: das Dokument، das Zentrum، das Eigentum؛ استثنا: der Reichtum، der Irrtum", en: "Usually neuter: das Dokument, das Zentrum; exceptions: der Reichtum" },
        { de: "مصدرِ اسم‌شده", fa: "فعل وقتی اسم شود خنثی است: das Essen، das Lernen، das Schwimmen", en: "Nominalised infinitives are neuter: das Essen, das Lernen" },
        { de: "صفتِ اسم‌شده", fa: "das Gute، das Neue", en: "Nominalised adjectives: das Gute, das Neue" },
        { de: "بچه‌ها و جانوران جوان", fa: "das Kind، das Baby، das Lamm", en: "Children and young animals: das Kind, das Baby" },
        { de: "حروف و رنگ‌ها به‌صورت اسم", fa: "das A، das Blau", en: "Letters and colours as nouns: das A, das Blau" }
      ]
    }
  ],
  examples: [
    { de: "Der Hund schläft.", fa: "سگ می‌خوابد.", en: "The dog is sleeping.", case: "nom", why_fa: "«چه چیزی می‌خوابد؟ سگ»؛ فاعل است، پس Nominativ: der Hund.", why_en: "The dog is the subject, so nominative: der Hund." },
    { de: "Er ist ein guter Lehrer.", fa: "او معلم خوبی است.", en: "He is a good teacher.", case: "nom", why_fa: "بعد از sein مفعول نداریم؛ «معلم خوب» خودِ اوست، پس Nominativ می‌ماند.", why_en: "After sein the complement stays nominative." },
    { de: "Ich sehe den Mann.", fa: "مرد را می‌بینم.", en: "I see the man.", case: "akk", why_fa: "«چه کسی را می‌بینم؟ مرد را»؛ مفعول مستقیم مذکر است و der به den تبدیل می‌شود.", why_en: "Direct object, masculine: der becomes den." },
    { de: "Sie kauft die Blume und das Buch.", fa: "او گل و کتاب را می‌خرد.", en: "She buys the flower and the book.", case: "akk", why_fa: "هر دو مفعول مستقیم‌اند، اما مؤنث و خنثی در Akkusativ عوض نمی‌شوند: die و das می‌مانند.", why_en: "Direct objects, but feminine and neuter do not change in the accusative." },
    { de: "Der Lehrer gibt dem Schüler das Buch.", fa: "معلم کتاب را به دانش‌آموز می‌دهد.", en: "The teacher gives the pupil the book.", case: "dat", why_fa: "کتاب مفعول مستقیم است (das Buch) و دانش‌آموز گیرنده است، پس Dativ: dem Schüler. ترتیب معمول: اول گیرنده، بعد چیز.", why_en: "das Buch is the direct object; dem Schüler is the receiver, so dative." },
    { de: "Ich helfe dem Mann.", fa: "به مرد کمک می‌کنم.", en: "I help the man.", case: "dat", why_fa: "فعل helfen همیشه Dativ می‌گیرد؛ در آلمانی «به کسی کمک می‌کنی»، نه «کسی را».", why_en: "helfen always governs the dative." },
    { de: "Wir danken der Lehrerin.", fa: "از معلم (خانم) تشکر می‌کنیم.", en: "We thank the teacher.", case: "dat", why_fa: "فعل danken هم Dativ می‌خواهد: der Lehrerin. مؤنث در Dativ می‌شود der.", why_en: "danken governs the dative; feminine dative is der." },
    { de: "Das Buch gefällt dem Kind.", fa: "کتاب به مذاق بچه خوش می‌آید؛ بچه از کتاب خوشش می‌آید.", en: "The child likes the book.", case: "dat", why_fa: "در gefallen فاعل همان چیزِ پسندیده است (das Buch) و شخصِ پسندنده Dativ می‌گیرد: dem Kind.", why_en: "With gefallen the thing liked is the subject; the person is dative: dem Kind." },
    { de: "Ich fahre mit dem Bus.", fa: "با اتوبوس می‌روم.", en: "I go by bus.", case: "dat", why_fa: "mit همیشه Dativ می‌خواهد: mit dem Bus.", why_en: "mit always takes the dative." },
    { de: "Sie wohnt bei ihrem Bruder.", fa: "او پیش برادرش زندگی می‌کند.", en: "She lives with her brother.", case: "dat", why_fa: "bei همیشه Dativ می‌خواهد: bei ihrem Bruder.", why_en: "bei always takes the dative." },
    { de: "Nach dem Unterricht gehen wir nach Hause.", fa: "بعد از کلاس به خانه می‌رویم.", en: "After the lesson we go home.", case: "dat", why_fa: "nach همیشه Dativ می‌خواهد: nach dem Unterricht.", why_en: "nach always takes the dative." },
    { de: "Er kommt von der Schule.", fa: "او از مدرسه می‌آید.", en: "He comes from school.", case: "dat", why_fa: "von همیشه Dativ می‌خواهد؛ مؤنث در Dativ der می‌شود: von der Schule.", why_en: "von always takes the dative; feminine becomes der." },
    { de: "Wir gehen zu dem Bahnhof.", fa: "به ایستگاه قطار می‌رویم.", en: "We go to the station.", case: "dat", why_fa: "zu همیشه Dativ می‌خواهد: zu dem Bahnhof؛ در گفتار معمولاً کوتاه می‌شود: zum Bahnhof.", why_en: "zu always takes the dative: zu dem Bahnhof, usually zum Bahnhof." },
    { de: "Sie kommt aus der Stadt.", fa: "او از شهر می‌آید / اهل شهر است.", en: "She comes from the city.", case: "dat", why_fa: "aus همیشه Dativ می‌خواهد: aus der Stadt.", why_en: "aus always takes the dative." },
    { de: "Das Café liegt dem Park gegenüber.", fa: "کافه روبه‌روی پارک است.", en: "The café is opposite the park.", case: "dat", why_fa: "gegenüber Dativ می‌خواهد و معمولاً بعد از اسم می‌آید: dem Park gegenüber.", why_en: "gegenüber takes the dative and usually follows the noun." },
    { de: "Das Geschenk ist für den Lehrer.", fa: "هدیه برای معلم است.", en: "The gift is for the teacher.", case: "akk", why_fa: "für همیشه Akkusativ می‌خواهد؛ مذکر می‌شود den: für den Lehrer.", why_en: "für always takes the accusative: für den Lehrer." },
    { de: "Wir gehen durch den Park.", fa: "از میان پارک رد می‌شویم.", en: "We walk through the park.", case: "akk", why_fa: "durch همیشه Akkusativ می‌خواهد: durch den Park.", why_en: "durch always takes the accusative." },
    { de: "Das Auto fährt gegen die Wand.", fa: "ماشین به دیوار می‌خورد.", en: "The car drives into the wall.", case: "akk", why_fa: "gegen همیشه Akkusativ می‌خواهد؛ مؤنث عوض نمی‌شود: gegen die Wand.", why_en: "gegen always takes the accusative." },
    { de: "Ohne den Schlüssel kann ich nicht ins Haus.", fa: "بدون کلید نمی‌توانم وارد خانه شوم.", en: "Without the key I cannot get into the house.", case: "akk", why_fa: "ohne همیشه Akkusativ می‌خواهد: ohne den Schlüssel.", why_en: "ohne always takes the accusative." },
    { de: "Die Kinder sitzen um den Tisch.", fa: "بچه‌ها دور میز نشسته‌اند.", en: "The children sit around the table.", case: "akk", why_fa: "um همیشه Akkusativ می‌خواهد: um den Tisch.", why_en: "um always takes the accusative." },
    { de: "Wegen des Wetters bleiben wir zu Hause.", fa: "به‌خاطر هوا در خانه می‌مانیم.", en: "Because of the weather we stay at home.", case: "gen", why_fa: "wegen در نوشتار رسمی Genitiv می‌خواهد: des Wetters، با پسوند -s روی اسم خنثی.", why_en: "wegen takes the genitive in formal writing: des Wetters." },
    { de: "Während des Unterrichts ist das Handy aus.", fa: "در طول کلاس گوشی خاموش است.", en: "During the lesson the phone is off.", case: "gen", why_fa: "während Genitiv می‌خواهد: des Unterrichts.", why_en: "während takes the genitive." },
    { de: "Trotz des Regens gehen wir spazieren.", fa: "با وجود باران به پیاده‌روی می‌رویم.", en: "Despite the rain we go for a walk.", case: "gen", why_fa: "trotz در نوشتار رسمی Genitiv می‌خواهد: des Regens.", why_en: "trotz takes the genitive in formal writing." },
    { de: "Das ist das Auto des Mannes.", fa: "این ماشینِ مرد است.", en: "That is the man's car.", case: "gen", why_fa: "مالکیت با Genitiv گفته می‌شود؛ اسم مذکر تک‌هجایی پسوند -es می‌گیرد: des Mannes.", why_en: "Possession uses the genitive; a one-syllable masculine noun adds -es: des Mannes." },
    { de: "Ich gehe in die Schule.", fa: "به مدرسه می‌روم.", en: "I go to school.", case: "akk", why_fa: "in حرف اضافهٔ دوحالته است؛ حرکت به سمت مقصد Akkusativ می‌گیرد: in die Schule.", why_en: "Movement towards a destination: accusative." },
    { de: "Ich bin in der Schule.", fa: "در مدرسه هستم.", en: "I am at school.", case: "dat", why_fa: "همان in، اما این بار مکان ثابت و بدون حرکت است، پس Dativ: in der Schule.", why_en: "Fixed location without movement: dative." },
    { de: "Sie spricht mit den Kindern.", fa: "او با بچه‌ها صحبت می‌کند.", en: "She talks with the children.", case: "dat", why_fa: "mit Dativ می‌خواهد؛ در جمع حرف تعریف den است و خود اسم هم -n می‌گیرد: den Kindern.", why_en: "Dative plural: den plus -n on the noun: den Kindern." }
  ]
};

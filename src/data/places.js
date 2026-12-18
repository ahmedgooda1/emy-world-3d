// World data carried over unchanged from the approved 2.5D build (names, copy, coordinates).
export const PLACES = [
  { id: 'cinema', facade: 'art/facade_cinema.webp', interior: 'art/int_cinema.webp', name: 'سينما ليدو', blurb: 'قلب البلد. سينما ليدو على الطريق، والفيلم اللي معروض اسمه «حدوتة».', x: 0, z: -16, radius: 14, enterLabel: 'ادخل القاعة', hotspotLabel: 'اتفرج على «حدوتة»', tour: 1 },
  { id: 'gem', facade: 'art/facade_gem.webp', interior: 'art/int_museum.webp', name: 'المتحف المصري الكبير', blurb: 'المتحف بواجهته العالية، والأهرامات وراه على طول.', x: 86, z: -64, radius: 18, enterLabel: 'ادخل القاعات', hotspotLabel: 'شوف القناع الذهبي', tour: 2 },
  { id: 'pyramids', facade: 'art/facade_pyramids.webp', interior: 'art/int_pyramid.webp', name: 'الأهرامات', blurb: 'تلات أهرام في الرملة، والقعدة هناك هادية والهوا حلو.', x: 90, z: -150, radius: 30, enterLabel: 'ادخل الهرم', hotspotLabel: 'افتح حجرة الملك', tour: 3 },
  { id: 'mosque', facade: 'art/facade_mosque.webp', interior: 'art/int_mosque.webp', name: 'مسجد نوري خطاب', blurb: 'مسجد نوري خطاب بقبته ومنارتين، وساحته واسعة.', x: -56, z: -26, radius: 14, enterLabel: 'ادخل الجامع', hotspotLabel: 'اقرا الفاتحة', tour: 4 },
  { id: 'uni', facade: 'art/facade_uni.webp', name: 'جامعة الأزهر', blurb: 'جامعة الأزهر بأقواسها وأروقتها، والمدينة الجامعية جنبها.', x: 45, z: 56, radius: 16, enterLabel: 'ادخل الجامعة', hotspotLabel: 'اقعد في الحوش', tour: 5 },
  { id: 'dorm', facade: 'art/facade_dorm.webp', interior: 'art/int_dorm.webp', name: 'المدينة الجامعية', blurb: 'المدينة الجامعية: عمارة طويلة بنور وبلكونات وشبابيك كتير.', x: 95, z: 42, radius: 14, enterLabel: 'ادخل الأوضة', hotspotLabel: 'ذاكر شوية', tour: 6 },
  { id: 'ashrafco', facade: 'art/facade_ashrafco.webp', name: 'أشرفكو للدهانات', blurb: 'أشرفكو للدهانات: مخزن وعلب ألوان ورشّة، وريحة بوية حلوة.', x: 24, z: 74, radius: 12, enterLabel: 'ادخل المخزن', hotspotLabel: 'اختار لون', tour: 7 },
  { id: 'villa', facade: 'art/facade_villa.webp', name: 'فيلا إيمان', blurb: 'البيت. فيلا واسعة بحوش وشجر وحمام سباحة، وإيمان قاعدة مستنياك.', x: -58, z: 70, radius: 16, enterLabel: 'ادخل البيت', hotspotLabel: 'قعدة في الحوش', tour: 8 },
  { id: 'cafe', facade: 'art/facade_cafe.webp', interior: 'art/int_cafe.webp', name: 'كافيه إيمي', blurb: 'كافيه إيمي على الناصية: طربيزات برة وقعدة هادية مع إيمي.', x: -74, z: 20, radius: 12, enterLabel: 'اقعد في الكافيه', hotspotLabel: 'اطلب حاجة ساقعة', tour: 9 },
  { id: 'park', facade: 'art/facade_park.webp', interior: 'art/int_park.webp', name: 'مدينة الملاهي', blurb: 'مدينة الملاهي: عجلة كبيرة بتلف، كاروسيل، وقطار صغير بيلف حوالين الحديقة.', x: -104, z: -58, radius: 20, enterLabel: 'ادخل المدينة', hotspotLabel: 'اركب العجلة', tour: 10 },
  { id: 'mall', facade: 'art/facade_mall.webp', interior: 'art/int_mall.webp', name: 'مول إيمي', blurb: 'مول إيمي: هدوم وإكسسوارات تلبّسها لإيمي وتغيّر شكلها.', x: 26, z: 130, radius: 15, enterLabel: 'ادخل المول', hotspotLabel: 'غيّر هدوم إيمي', tour: 11 },
  { id: 'nile', facade: 'art/facade_nile.webp', interior: 'art/int_nile.webp', name: 'مرسى النيل', blurb: 'مرسى النيل: فلوكة بشراع تلف بيها وتشوف المعالم من المية.', x: 122, z: 44, radius: 14, enterLabel: 'اركب الفلوكة', hotspotLabel: 'لفة في النيل', tour: 12 },
  { id: 'party', facade: 'art/facade_party.webp', interior: 'art/int_party.webp', name: 'حفلة وسط البلد', blurb: 'حفلة وسط البلد: مسرح وكشافات وحاجات ملوّنة، والدنيا بتبقى ليل.', x: 9, z: 16, radius: 13, enterLabel: 'ادخل الحفلة', hotspotLabel: 'اطلع على المسرح', tour: 13 },
  { id: 'rest', facade: 'art/facade_rest.webp', interior: 'art/int_rest.webp', name: 'مطعم إيمي', blurb: 'مطعم إيمي: افتح المطعم، استقبل الزباين، وخلّيه من مطعم صغير لمشهور.', x: -40, z: 128, radius: 14, enterLabel: 'ادخل المطعم', hotspotLabel: 'حضّر طلب', tour: null },
  { id: 'zoo', facade: 'art/facade_zoo.webp', interior: 'art/int_zoo.webp', name: 'حديقة الحيوانات', blurb: 'حديقة الحيوانات: أسد وفيل وزرافة، تدخل وتتفرج وتطعمهم بإيدك.', x: 80, z: 124, radius: 18, enterLabel: 'ادخل الحديقة', hotspotLabel: 'اطعم الزرافة', tour: null },
  { id: 'station', facade: 'art/facade_station.webp', interior: 'art/int_station.webp', name: 'محطة بنزين', blurb: 'محطة بنزين: عبّي العربية واغسلها، والبنزين بيخلص من السواقة.', x: -20, z: 112, radius: 16, enterLabel: 'ادخل المحطة', hotspotLabel: 'عبّي بنزين', tour: null },
  { id: 'bday', facade: 'art/facade_bday.webp', interior: 'art/int_bday.webp', name: 'عيد ميلاد إيمي', blurb: 'حفلة عيد ميلاد إيمي: كعكة وشموع وهدايا وبالونات.', x: 52, z: 98, radius: 14, enterLabel: 'ادخل الحفلة', hotspotLabel: 'اطفي الشمع', tour: null },
  { id: 'tower', facade: 'art/facade_tower.webp', interior: 'art/int_tower.webp', name: 'برج القاهرة', blurb: 'برج القاهرة: اطلع فوقه وشوف المدينة كلها من فوق.', x: -118, z: 24, radius: 16, enterLabel: 'اطلع البرج', hotspotLabel: 'شوف المدينة من فوق', tour: null },
  { id: 'wed', facade: 'art/facade_wed.webp', interior: 'art/int_wed.webp', name: 'جنينة الفرح', blurb: 'جنينة الفرح: كوشة وكراسي وورد، ومكان تقول فيه لإيمي اللي في قلبك.', x: -104, z: 150, radius: 16, enterLabel: 'ادخل الجنينة', hotspotLabel: 'قول اللي في قلبك', tour: null },
  { id: 'flat', facade: 'art/facade_flat.webp', interior: 'art/int_flat.webp', name: 'شقة أحمد', blurb: 'شقتك انت. بتفرشها باللي بتجمعه من اللعبة.', x: 60, z: -40, radius: 12, enterLabel: 'ادخل الشقة', hotspotLabel: 'رتّب الشقة', tour: null },
  { id: 'train', facade: 'art/facade_train.webp', interior: 'art/int_train.webp', name: 'محطة مصر', blurb: 'محطة مصر: من هنا تركب القطر لإسكندرية، وتلف البحر والكورنيش وترجع.', x: 100, z: 80, radius: 16, enterLabel: 'ادخل المحطة', hotspotLabel: 'اركب القطر', tour: null },
  { id: 'airport', facade: 'art/facade_airport.webp', interior: 'art/int_airport.webp', name: 'مطار القاهرة', blurb: 'مطار القاهرة: من هنا تسافر إسكندرية وتشوف القلعة والمكتبة والكورنيش.', x: 150, z: 118, radius: 20, enterLabel: 'ادخل المطار', hotspotLabel: 'اسافر إسكندرية', tour: null },
];

export const TOUR = PLACES.filter((p) => p.tour).sort((a, b) => a.tour - b.tour);
export const byId = (id) => PLACES.find((p) => p.id === id);

export const COPY = {
  title: 'عالم إيمي',
  intro: [
    'إنت أحمد، وإيمي معاك. امشي بالچويستيك اللي تحت شمال، واجري لو مستعجل.',
    'الجولة ١٣ محطة. امشي على السهم، وكل محطة توصّلها بتاخد ٥ عملات.',
    'تقدمك بيتحفظ لوحده، وتقدر تكمل من نفس المكان.',
  ],
  start: 'ابدأ الجولة',
  resume: 'كمّل من حيث ما وقفت؟',
  resumeYes: 'كمّل',
  resumeNo: 'من الأول',
  emyLines: [
    'هوا الجو هنا حلو أوي، خدني نتمشى؟',
    'بص على الأهرامات، كل مرة بشوفها بحس إني في حدوتة.',
    'إحنا رايحين فين بعد كده؟',
    'بحب المشي معاك في البلد.',
    'لسه فاضل مشوار؟ خد وقتك، أنا مبسوطة.',
  ],
  loveTiers: ['أصحاب', 'قريبين من بعض', 'إيمي بتحبك', 'قلب واحد'],
  places: 'الأماكن',
  exit: 'اخرج',
  close: 'قفل',
};

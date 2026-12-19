// ---------------------------------------------------------------- chapters
// The thirteen tour stops are grouped into four chapters. A chapter ends when its last stop is
// reached: it pays out, it says what it was about, and the next chapter's first stop becomes the
// arrow. Chapters are derived from the visited list, so an old save cannot disagree with them.

export const CHAPTERS = [
  {
    id: 'ch1',
    n: 1,
    name: 'أول ليلة في المدينة',
    stops: ['cinema', 'gem', 'pyramids'],
    line: 'أول ليلة: سينما، وبعدها المتحف، وبعدها الأهرامات على نور القمر.',
    done: 'خلصت أول ليلة. إيمي مش بتنسى الليلة دي.',
    emyLines: [
      'الفيلم كان حلو، صح؟ أنا لسه بفكر في آخر مشهد.',
      'المتحف كبير أوي، حسيت إني ماشية جوه حدوتة.',
      'الأهرامات في الليل حاجة تانية خالص.',
    ],
  },
  {
    id: 'ch2',
    n: 2,
    name: 'يوم الجامعة',
    stops: ['mosque', 'uni', 'dorm', 'ashrafco'],
    line: 'يوم الجامعة: الجامع، والجامعة، والمدينة، وأشرفكو للدهانات.',
    done: 'خلص يوم الجامعة، وإيدك بقت مليانة بوية وأسمنت.',
    emyLines: [
      'الجامع هادي أوي، حسيت إني مرتاحة.',
      'الجامعة كبيرة، نفسي أرجع أذاكر تاني.',
      'أوضتك في المدينة شكلها بيت صغير ليك.',
    ],
  },
  {
    id: 'ch3',
    n: 3,
    name: 'البلد والبيت',
    stops: ['villa', 'cafe', 'park', 'mall'],
    line: 'البلد والبيت: فيلا إيمان، والكافيه، والملاهي، والمول.',
    done: 'البلد بقت بيت. إيمان سألت عليك.',
    emyLines: [
      'إيمان بتحبك أوي، باين من طريقة كلامها.',
      'القهوة هنا أحلى من أي حتة تانية.',
      'العجلة لما وقفت فوق كنت خايفة، بس مبسوطة.',
    ],
  },
  {
    id: 'ch4',
    n: 4,
    name: 'على النيل',
    stops: ['nile', 'party'],
    line: 'آخر فصل: الفلوكة على النيل، وبعدها حفلة وسط البلد.',
    done: 'النيل والحفلة. الليلة دي كانت أحلى من اللي قبلها.',
    emyLines: [
      'الفلوكة والنيل... أنا مش عايزة الليلة تخلص.',
      'الحفلة صوتها عالي، بس أنا مبسوطة.',
    ],
  },
];

const byId = new Map();
CHAPTERS.forEach((c, i) => {
  c.index = i;
  c.stops.forEach((id) => byId.set(id, c));
});

export function chapterOf(placeId) {
  return byId.get(placeId) || null;
}

// the chapter the player is inside right now: the one holding the first stop not yet visited
export function currentChapter(visited) {
  for (let i = 0; i < CHAPTERS.length; i++) {
    const c = CHAPTERS[i];
    if (c.stops.some((id) => !visited.includes(id))) return c;
  }
  return null;
}

export function chapterProgress(chapter, visited) {
  const done = chapter.stops.filter((id) => visited.includes(id)).length;
  return { done, total: chapter.stops.length };
}

export function chapterComplete(chapter, visited) {
  return chapter.stops.every((id) => visited.includes(id));
}

// the chapter after this one, or null at the end of the story
export function nextChapter(chapter) {
  return CHAPTERS[chapter.index + 1] || null;
}

export const TOTAL_STOPS = CHAPTERS.reduce((n, c) => n + c.stops.length, 0);

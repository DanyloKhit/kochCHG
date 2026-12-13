import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeReadingProgress,
  createTipSubmission,
  filterArticles,
  filterTimelineEvents,
  prependComment,
  toggleBookmarkId,
  validateCommentInput,
  validateTipInput,
} from './newsLogic';
import type { NewsArticle, ReaderComment, TimelineEvent } from '../types/news';

const sampleArticles: NewsArticle[] = [
  {
    id: 'senchyk',
    slug: 'senchyk-znyk-bez-visty',
    tier: 'lead',
    category: 'Розслідування',
    caseNumber: 'КЧ-2026-1213',
    headline: 'Ютубер Сенчик пропав без вісті разом із братом Максимом і другом Дмитром',
    deck: 'Наступного дня після відео «Разоблаченіє на Сенчика. Сенчик - Брехун?».',
    author: 'Орест Ковальчук',
    authorRole: 'Спецкореспондент',
    publishedAt: '13 грудня 2026',
    readMinutes: 4,
    leadParagraph: 'Зникнення сталося раптово.',
    sections: [],
  },
  {
    id: 'router',
    slug: 'router-syndicate',
    tier: 'secondary',
    category: 'Інтернет',
    headline: 'Синдикат під’їзного Wi-Fi',
    deck: 'Хто переклеїв ізоленту.',
    author: 'Марта Демчук',
    authorRole: 'Оглядачка',
    publishedAt: '12 грудня 2026',
    readMinutes: 4,
    leadParagraph: 'Комутатор третього поверху знову блимає.',
    sections: [],
  },
];

test('filterArticles filters by category, bookmarks, and search text', () => {
  assert.equal(filterArticles(sampleArticles, 'Усі', '', []).length, 2);
  assert.equal(filterArticles(sampleArticles, 'Інтернет', '', []).length, 1);
  assert.equal(
    filterArticles(sampleArticles, 'Збережені', '', ['senchyk']).map((a) => a.id).join(','),
    'senchyk'
  );
  assert.equal(
    filterArticles(sampleArticles, 'Усі', 'брехун', []).length,
    1
  );
  assert.equal(
    filterArticles(sampleArticles, 'Усі', 'неіснуючий', []).length,
    0
  );
});

test('toggleBookmarkId adds and removes article ids cleanly', () => {
  const added = toggleBookmarkId([], 'senchyk');
  assert.deepEqual(added, ['senchyk']);
  const removed = toggleBookmarkId(added, 'senchyk');
  assert.deepEqual(removed, []);
});

test('validateCommentInput rejects short inputs and accepts valid Ukrainian comments', () => {
  const invalid = validateCommentInput('А', 'ок');
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.author);
  assert.ok(invalid.errors.body);

  const valid = validateCommentInput('Тарас Б.', 'Читав новину про зникнення після разоблаченія.');
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('prependComment puts new comment at index 0 without mutating original array', () => {
  const initial: ReaderComment[] = [
    {
      id: 'c-1',
      articleId: 'senchyk',
      author: 'Олена',
      body: 'Перший коментар',
      createdAt: '09:00',
    },
  ];
  const updated = prependComment(initial, 'senchyk', '  Богдан  ', '  Де Максим і Дмитро?  ', '09:15');
  assert.equal(initial.length, 1);
  assert.equal(updated.length, 2);
  assert.equal(updated[0].author, 'Богдан');
  assert.equal(updated[0].body, 'Де Максим і Дмитро?');
});

test('validateTipInput and createTipSubmission enforce minimum field length', () => {
  const bad = validateTipInput('Тес', 'Коротко');
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.subject);
  assert.ok(bad.errors.details);

  const good = validateTipInput('Бачили біля мосту', 'Вони несли штатив і чорний рюкзак о 11:30.');
  assert.equal(good.valid, true);
  const tip = createTipSubmission('Розслідування', 'Бачили біля мосту', 'Деталі тут...', '');
  assert.equal(tip.contact, undefined);
  assert.equal(tip.category, 'Розслідування');
});

test('filterTimelineEvents filters confirmed vs witness events', () => {
  const events: TimelineEvent[] = [
    {
      id: '1',
      time: '19:14',
      dayLabel: 'День 1',
      title: 'Вихід відео-разоблаченія',
      detail: 'Публікація на каналі.',
      verification: 'confirmed',
    },
    {
      id: '2',
      time: '11:42',
      dayLabel: 'День 2',
      title: 'Свідок біля кіоску',
      detail: 'Бачив трьох чоловіків.',
      verification: 'witness',
    },
  ];

  assert.equal(filterTimelineEvents(events, 'all').length, 2);
  assert.equal(filterTimelineEvents(events, 'confirmed').length, 1);
  assert.equal(filterTimelineEvents(events, 'witness').length, 1);
});

test('computeReadingProgress clamps between 0 and 100', () => {
  assert.equal(computeReadingProgress(0, 2000, 1000), 0);
  assert.equal(computeReadingProgress(500, 2000, 1000), 50);
  assert.equal(computeReadingProgress(1500, 2000, 1000), 100);
  assert.equal(computeReadingProgress(100, 800, 1000), 0);
});

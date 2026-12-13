import type {
  ArticleCategory,
  NewsArticle,
  NewsroomTip,
  ReaderComment,
  TimelineEvent,
  TimelineVerification,
} from '../types/news';

export type CategoryFilter = 'Усі' | 'Збережені' | ArticleCategory;
export type TimelineFilter = 'all' | TimelineVerification;

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function filterArticles(
  articles: NewsArticle[],
  category: CategoryFilter,
  searchQuery: string,
  bookmarkedIds: string[]
): NewsArticle[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return articles.filter((article) => {
    if (category === 'Збережені') {
      if (!bookmarkedIds.includes(article.id)) {
        return false;
      }
    } else if (category !== 'Усі' && article.category !== category) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      article.headline,
      article.deck,
      article.leadParagraph,
      article.author,
      article.category,
      article.caseNumber ?? '',
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function filterTimelineEvents(
  events: TimelineEvent[],
  filter: TimelineFilter
): TimelineEvent[] {
  if (filter === 'all') {
    return events;
  }
  return events.filter((event) => event.verification === filter);
}

export function toggleBookmarkId(
  currentIds: string[],
  articleId: string
): string[] {
  if (currentIds.includes(articleId)) {
    return currentIds.filter((id) => id !== articleId);
  }
  return [...currentIds, articleId];
}

export function validateCommentInput(
  author: string,
  body: string
): ValidationResult {
  const errors: Record<string, string> = {};
  const trimmedAuthor = author.trim();
  const trimmedBody = body.trim();

  if (trimmedAuthor.length < 2) {
    errors.author = 'Вкажіть ім’я або псевдонім (мінімум 2 символи).';
  } else if (trimmedAuthor.length > 60) {
    errors.author = 'Ім’я не може перевищувати 60 символів.';
  }

  if (trimmedBody.length < 5) {
    errors.body = 'Напишіть змістовний коментар (мінімум 5 символів).';
  } else if (trimmedBody.length > 600) {
    errors.body = 'Коментар занадто довгий (максимум 600 символів).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function prependComment(
  existing: ReaderComment[],
  articleId: string,
  author: string,
  body: string,
  timestampLabel = 'Щойно'
): ReaderComment[] {
  const newComment: ReaderComment = {
    id: `c-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    articleId,
    author: author.trim(),
    body: body.trim(),
    createdAt: timestampLabel,
  };
  return [newComment, ...existing];
}

export function validateTipInput(
  subject: string,
  details: string
): ValidationResult {
  const errors: Record<string, string> = {};
  const trimmedSubject = subject.trim();
  const trimmedDetails = details.trim();

  if (trimmedSubject.length < 4) {
    errors.subject = 'Коротко опишіть тему повідомлення (від 4 символів).';
  }
  if (trimmedDetails.length < 12) {
    errors.details = 'Додайте деталі події або джерела (від 12 символів).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createTipSubmission(
  category: string,
  subject: string,
  details: string,
  contact: string,
  nowLabel = '13 грудня 2026'
): NewsroomTip {
  return {
    id: `tip-${Date.now().toString(36)}`,
    category: category.trim() || 'Розслідування',
    subject: subject.trim(),
    details: details.trim(),
    contact: contact.trim() || undefined,
    submittedAt: nowLabel,
  };
}

export function computeReadingProgress(
  scrollY: number,
  docHeight: number,
  viewportHeight: number
): number {
  const scrollable = docHeight - viewportHeight;
  if (scrollable <= 0) {
    return 0;
  }
  const raw = (scrollY / scrollable) * 100;
  return Math.max(0, Math.min(100, Math.round(raw)));
}

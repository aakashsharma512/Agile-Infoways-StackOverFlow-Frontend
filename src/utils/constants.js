export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    ME: '/auth/me',
  },
  QUESTIONS: {
    LIST: '/questions',
    DETAIL: (id) => `/questions/${id}`,
    CREATE: '/questions',
    VOTE: (id) => `/questions/${id}/vote`,
  },
  ANSWERS: {
    CREATE: '/answers',
    VOTE: (id) => `/answers/${id}/vote`,
  },
  COMMENTS: {
    CREATE: '/comments',
  },
  USERS: {
    PROFILE: (id) => `/users/${id}`,
    TOP_USERS: '/users/top/users',
    TRENDING_TAGS: '/users/tags/trending',
  },
};

export const VALIDATION = {
  USERNAME_MIN: 3,
  USERNAME_MAX: 30,
  PASSWORD_MIN: 6,
  TITLE_MIN: 10,
  BODY_MIN: 20,
  COMMENT_MIN: 10,
};

export const REPUTATION = {
  ANSWER_UPVOTE: 10,
  ANSWER_DOWNVOTE: -2,
  QUESTION_UPVOTE: 5,
  QUESTION_DOWNVOTE: -1,
};

export const SORT_OPTIONS = {
  NEWEST: 'newest',
  OLDEST: 'oldest',
  MOST_VOTED: 'mostVoted',
  MOST_ANSWERED: 'mostAnswered',
};

export const DEBOUNCE_DELAY = 500;
export const CACHE_TTL = 60000;


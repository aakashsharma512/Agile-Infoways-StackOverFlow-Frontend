export const formatDate = (date) => {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatDateTime = (date) => {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const truncateText = (text, maxLength = 150) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const calculateVoteScore = (upvotes, downvotes) => {
  return (upvotes || 0) - (downvotes || 0);
};

export const getErrorMessage = (error) => {
  if (error?.message) return error.message;
  if (error?.errors && Array.isArray(error.errors)) {
    return error.errors.map(e => e.msg || e.message).join(', ');
  }
  return 'An error occurred. Please try again.';
};

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePassword = (password) => {
  return password && password.length >= 6;
};

export const validateUsername = (username) => {
  return username && username.length >= 3 && username.length <= 30;
};

export const validateAnswer = (body) => {
  if (!body || body.trim().length < 20) {
    return { valid: false, message: 'Answer must be at least 20 characters' };
  }
  return { valid: true };
};

export const validateComment = (body, questionId, answerId) => {
  if (!body || body.trim().length < 10) {
    return { valid: false, message: 'Comment must be at least 10 characters' };
  }
  if (!questionId && !answerId) {
    return { valid: false, message: 'Comment must be associated with either a question or an answer' };
  }
  return { valid: true };
};


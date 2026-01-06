import { createSlice } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';
import {
  fetchQuestions,
  fetchQuestionById,
  createQuestion,
  voteQuestion,
  createAnswer,
  voteAnswer,
  createComment,
} from './questionThunks';

const questionSlice = createSlice({
  name: 'questions',
  initialState: {
    questions: [],
    currentQuestion: null,
    total: 0,
    page: 1,
    pages: 1,
    loading: false,
    error: null,
  },
  reducers: {
    clearCurrentQuestion: (state) => {
      state.currentQuestion = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuestions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchQuestions.fulfilled, (state, action) => {
        state.loading = false;
        const payload = action.payload || {};
        state.questions = payload.questions || [];
        state.total = payload.total || 0;
        state.page = payload.page || 1;
        state.pages = payload.pages || 1;
        state.error = null;
      })
      .addCase(fetchQuestions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error?.message || 'Failed to fetch questions';
      })
      .addCase(fetchQuestionById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchQuestionById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentQuestion = action.payload || null;
        state.error = null;
      })
      .addCase(fetchQuestionById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error?.message || 'Failed to load question';
        state.currentQuestion = null;
      })
      .addCase(createQuestion.fulfilled, (state, action) => {
        if (action.payload) {
          state.questions.unshift(action.payload);
        }
      })
      .addCase(createQuestion.rejected, (state, action) => {
        state.error = action.payload || action.error?.message || 'Failed to create question';
      })
      .addCase(voteQuestion.fulfilled, (state, action) => {
        const payload = action.payload || {};
        if (state.currentQuestion?.question?._id === payload.questionId) {
          state.currentQuestion.question.upvotes = payload.upvotes || 0;
          state.currentQuestion.question.downvotes = payload.downvotes || 0;
        }
        const question = state.questions.find(
          (q) => q._id === payload.questionId
        );
        if (question) {
          question.upvotes = payload.upvotes || 0;
          question.downvotes = payload.downvotes || 0;
        }
      })
      .addCase(voteQuestion.rejected, (state, action) => {
        state.error = action.payload || action.error?.message || 'Failed to vote';
      })
      .addCase(createAnswer.fulfilled, (state, action) => {
        if (action.payload && state.currentQuestion) {
          if (!state.currentQuestion.answers) {
            state.currentQuestion.answers = [];
          }
          state.currentQuestion.answers.push(action.payload);
        }
      })
      .addCase(createAnswer.rejected, (state, action) => {
        state.error = action.payload || action.error?.message || 'Failed to post answer';
      })
      .addCase(voteAnswer.fulfilled, (state, action) => {
        const payload = action.payload || {};
        if (state.currentQuestion) {
          const answer = state.currentQuestion.answers?.find(
            (a) => a._id === payload.answerId
          );
          if (answer) {
            answer.upvotes = payload.upvotes || 0;
            answer.downvotes = payload.downvotes || 0;
          }
        }
      })
      .addCase(voteAnswer.rejected, (state, action) => {
        state.error = action.payload || action.error?.message || 'Failed to vote';
      })
      .addCase(createComment.fulfilled, (state, action) => {
        if (state.currentQuestion && action.payload) {
          if (action.payload.question) {
            if (!state.currentQuestion.questionComments) {
              state.currentQuestion.questionComments = [];
            }
            state.currentQuestion.questionComments.push(action.payload);
          } else if (action.payload.answer) {
            const answer = state.currentQuestion.answers?.find(
              (a) => a._id === action.payload.answer
            );
            if (answer) {
              if (!answer.comments) answer.comments = [];
              answer.comments.push(action.payload);
            }
          }
        }
      })
      .addCase(createComment.rejected, (state, action) => {
        state.error = action.payload || action.error?.message || 'Failed to add comment';
      });
  },
});

export const { clearCurrentQuestion } = questionSlice.actions;
export default questionSlice.reducer;

import { createAsyncThunk } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';
import { get, post } from '../../utils/api';
import { API_ENDPOINTS } from '../../utils/constants';

export const fetchQuestions = createAsyncThunk(
  'questions/fetchQuestions',
  async ({ search = '', tag = '', sort = 'newest', page = 1 } = {}, { rejectWithValue }) => {
    const result = await get(API_ENDPOINTS.QUESTIONS.LIST, {
      params: { search, tag, sort, page, limit: 10 },
    });
    if (result.success) {
      const responseData = result.data;
      if (responseData.data) {
        return responseData.data;
      } else if (responseData.questions) {
        return responseData;
      }
      return responseData;
    }
    const errorMsg = result.error?.message || 'Failed to fetch questions';
    toast.error(errorMsg);
    return rejectWithValue(errorMsg);
  }
);

export const fetchQuestionById = createAsyncThunk(
  'questions/fetchQuestionById',
  async (id, { rejectWithValue }) => {
    const result = await get(API_ENDPOINTS.QUESTIONS.DETAIL(id));
    if (result.success) {
      const responseData = result.data;
      if (responseData.data) {
        return responseData.data;
      } else if (responseData.question) {
        return responseData;
      }
      return responseData;
    }
    const errorMsg = result.error?.message || 'Failed to fetch question';
    toast.error(errorMsg);
    return rejectWithValue(errorMsg);
  }
);

export const createQuestion = createAsyncThunk(
  'questions/createQuestion',
  async ({ title, body, tags }, { rejectWithValue }) => {
    const result = await post(API_ENDPOINTS.QUESTIONS.CREATE, {
      title,
      body,
      tags,
    });
    if (result.success) {
      const responseData = result.data;
      const question = responseData.data || responseData;
      toast.success('Question posted successfully!');
      return question;
    }
    const errorMsg = result.error?.message || 'Failed to create question';
    toast.error(errorMsg);
    return rejectWithValue(errorMsg);
  }
);

export const voteQuestion = createAsyncThunk(
  'questions/voteQuestion',
  async ({ questionId, voteType }, { rejectWithValue }) => {
    const result = await post(API_ENDPOINTS.QUESTIONS.VOTE(questionId), {
      voteType,
    });
    if (result.success) {
      toast.success('Vote recorded successfully!');
      return { questionId, ...(result.data.data || result.data) };
    }
    const errorMsg = result.error?.message || 'Failed to vote';
    toast.error(errorMsg);
    return rejectWithValue(errorMsg);
  }
);

export const createAnswer = createAsyncThunk(
  'questions/createAnswer',
  async ({ questionId, body }, { rejectWithValue }) => {
    const result = await post(API_ENDPOINTS.ANSWERS.CREATE, {
      question: questionId,
      body,
    });
    if (result.success) {
      const responseData = result.data;
      const answer = responseData.data || responseData;
      toast.success('Answer posted successfully!');
      return answer;
    }
    const errorMsg = result.error?.message || 'Failed to create answer';
    toast.error(errorMsg);
    return rejectWithValue(errorMsg);
  }
);

export const voteAnswer = createAsyncThunk(
  'questions/voteAnswer',
  async ({ answerId, voteType }, { rejectWithValue }) => {
    const result = await post(API_ENDPOINTS.ANSWERS.VOTE(answerId), {
      voteType,
    });
    if (result.success) {
      toast.success('Vote recorded successfully!');
      return { answerId, ...(result.data.data || result.data) };
    }
    const errorMsg = result.error?.message || 'Failed to vote';
    toast.error(errorMsg);
    return rejectWithValue(errorMsg);
  }
);

export const createComment = createAsyncThunk(
  'questions/createComment',
  async ({ body, questionId, answerId }, { rejectWithValue }) => {
    const result = await post(API_ENDPOINTS.COMMENTS.CREATE, {
      body,
      question: questionId,
      answer: answerId,
    });
    if (result.success) {
      const comment = result.data.data || result.data;
      toast.success('Comment added successfully!');
      return comment;
    }
    const errorMsg = result.error?.message || 'Failed to create comment';
    toast.error(errorMsg);
    return rejectWithValue(errorMsg);
  }
);


import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';
import { post, get } from '../../utils/api';
import { API_ENDPOINTS } from '../../utils/constants';
import api from '../../utils/api';

const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    localStorage.setItem('token', token);
  } else {
    delete api.defaults.headers.common['Authorization'];
    localStorage.removeItem('token');
  }
};

const token = localStorage.getItem('token');
if (token) {
  setAuthToken(token);
}

export const register = createAsyncThunk(
  'auth/register',
  async ({ username, email, password }, { rejectWithValue }) => {
    const result = await post(API_ENDPOINTS.AUTH.REGISTER, {
      username,
      email,
      password,
    });
    
    if (result.success) {
      const responseData = result.data;
      let token, user;
      
      if (responseData.data) {
        token = responseData.data.token;
        user = responseData.data.user;
      } else if (responseData.token) {
        token = responseData.token;
        user = responseData.user;
      }
      
      if (token) {
        setAuthToken(token);
        return { token, user };
      }
    }
    
    const errorMessage = result.error?.message || result.data?.message || 'Registration failed';
    return rejectWithValue({ message: errorMessage });
  }
);

export const login = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    const result = await post(API_ENDPOINTS.AUTH.LOGIN, {
      email,
      password,
    });
    
    if (result.success) {
      const responseData = result.data;
      let token, user;
      
      if (responseData.data) {
        token = responseData.data.token;
        user = responseData.data.user;
      } else if (responseData.token) {
        token = responseData.token;
        user = responseData.user;
      }
      
      if (token) {
        setAuthToken(token);
        return { token, user };
      }
    }
    
    const errorMessage = result.error?.message || result.data?.message || 'Login failed';
    return rejectWithValue({ message: errorMessage });
  }
);

export const getCurrentUser = createAsyncThunk(
  'auth/getCurrentUser',
  async (_, { rejectWithValue }) => {
    const result = await get(API_ENDPOINTS.AUTH.ME);
    if (result.success) {
      const responseData = result.data;
      if (responseData.data && responseData.data.user) {
        return responseData.data.user;
      } else if (responseData.user) {
        return responseData.user;
      }
    }
    return rejectWithValue(result.error || { message: 'Failed to get user' });
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: token || null,
    isAuthenticated: !!token,
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      setAuthToken(null);
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        const payload = action.payload || {};
        state.user = payload.user || null;
        state.token = payload.token || null;
        state.isAuthenticated = !!payload.token;
        if (payload.token) {
          toast.success('Registration successful! Welcome!');
        }
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        const errorMsg = action.payload?.message || action.error?.message || 'Registration failed';
        state.error = errorMsg;
        toast.error(errorMsg);
      })
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        const payload = action.payload || {};
        state.user = payload.user || null;
        state.token = payload.token || null;
        state.isAuthenticated = !!payload.token;
        if (payload.token) {
          toast.success('Login successful! Welcome back!');
        }
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        const errorMsg = action.payload?.message || action.error?.message || 'Login failed';
        state.error = errorMsg;
        toast.error(errorMsg);
      })
      .addCase(getCurrentUser.fulfilled, (state, action) => {
        state.user = action.payload || null;
        state.isAuthenticated = !!action.payload;
      })
      .addCase(getCurrentUser.rejected, (state) => {
        const token = localStorage.getItem('token');
        if (!token) {
          state.user = null;
          state.isAuthenticated = false;
          setAuthToken(null);
        }
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;


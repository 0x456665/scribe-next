import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { jwtDecode } from 'jwt-decode';

interface JWTPayload {
  exp: number;
  sub: string;
  email: string;
  type: string;
}

interface User {
  email: string;
  id: string;
}

interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<{ user: User; accessToken: string }>) => {
      const { user, accessToken } = action.payload;
      state.user = user;
      state.accessToken = accessToken;
      state.isAuthenticated = true;
      state.error = null;
    },
    setAccessToken: (state, action: PayloadAction<string>) => {
      state.accessToken = action.payload;
      state.isAuthenticated = true;
      state.error = null;
    },
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
      state.error = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    validateToken: (state) => {
      if (!state.accessToken) {
        state.isAuthenticated = false;
        return;
      }

      try {
        const decodedToken = jwtDecode<JWTPayload>(state.accessToken);
        const currentTime = Date.now() / 1000;
        
        if (decodedToken.exp && decodedToken.exp > currentTime) {
          state.isAuthenticated = true;
          state.user = {
            email: decodedToken.email,
            id: decodedToken.sub,
          };
        } else {
          state.isAuthenticated = false;
          state.user = null;
          state.accessToken = null;
        }
      } catch (error) {
        console.error('Invalid token:', error);
        state.isAuthenticated = false;
        state.user = null;
        state.accessToken = null;
      }
    },
  },
});

export const {
  setCredentials,
  setAccessToken,
  logout,
  setLoading,
  setError,
  clearError,
  validateToken,
} = authSlice.actions;

export default authSlice.reducer;

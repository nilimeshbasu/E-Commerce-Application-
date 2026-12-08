import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAuthenticated: false,
  user: null,
  redirectAfterLogin: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess(state, action) {
      const { name, email } = action.payload;
      state.isAuthenticated = true;
      state.user = {
        name: name?.trim() || "Nilimesh Basu",
        email: email?.trim() || "nilimeshbasu000@gmail.com",
      };
    },
    logout(state) {
      state.isAuthenticated = false;
      state.user = null;
      state.redirectAfterLogin = null;
    },
    setRedirectAfterLogin(state, action) {
      state.redirectAfterLogin = action.payload;
    },
    clearRedirectAfterLogin(state) {
      state.redirectAfterLogin = null;
    },
  },
});

export const {
  loginSuccess,
  logout,
  setRedirectAfterLogin,
  clearRedirectAfterLogin,
} = authSlice.actions;

export const selectAuth = (state) => state.auth;

export default authSlice.reducer;
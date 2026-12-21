import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    authInfo: null,
    isAuthenticated: false,
};

const authSlice = createSlice({
    name: "auth",
    initialState,

    reducers: {
        hydrateAuth: (state, action) => {
            const auth  = action.payload;
            const valid = auth?.token && auth?.expiresAt > Date.now();

            state.authInfo = valid ? auth : null;
            state.isAuthenticated = Boolean(valid);
        },

        login: (state, action) => {
            state.authInfo  = action.payload;

            state.isAuthenticated = Boolean(
                action.payload?.token &&
                action.payload?.expiresAt > Date.now()
            );
        },

        logOut: (state) => {
            state.authInfo = null;
            state.isAuthenticated = false;
        }
    }
})

export const {
    hydrateAuth,
    login,
    logOut
} = authSlice.actions

export default authSlice.reducer;

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  message: '',
  visible: false,
};

const messageSlice = createSlice({
  name: 'message',
  initialState,

  reducers: {
    showMessage: (state, action) => {
      state.message = action.payload;
      state.visible = true;
    },

    hideMessage: (state) => {
      state.visible = false;
    },
  },
});

export const { showMessage, hideMessage } = messageSlice.actions;

export default messageSlice.reducer;

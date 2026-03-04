import { PayloadAction, createSlice } from '@reduxjs/toolkit';

interface InitState {
  initialized: boolean;
  error: string | null;
}

const initialState: InitState = {
  initialized: false,
  error: null,
};

const initSlice = createSlice({
  name: 'init',
  initialState,
  reducers: {
    initRequest(state) {
      state.error = null;
    },
    initSuccess(state) {
      state.initialized = true;
      state.error = null;
    },
    initFailure(state, action: PayloadAction<string>) {
      state.initialized = false;
      state.error = action.payload;
    },
  },
});

export const { initRequest, initSuccess, initFailure } = initSlice.actions;

export default initSlice.reducer;

import { PayloadAction, createSlice } from "@reduxjs/toolkit";

interface IState {
  status: boolean;
}

const initialState: IState = { status: false };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    authUpdated: (state, action: PayloadAction<boolean>) => {
      state.status = action.payload;
    },
  },
});

export const { authUpdated } = authSlice.actions;

export default authSlice.reducer;

import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { IUser } from "../../types/user.types";

const initialState: Partial<Omit<IUser, "password" | "activationLink">> = {};

const authSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    userSet: (
      state,
      action: PayloadAction<Omit<IUser, "password" | "activationLink">>
    ) => {
      const { id, isActivated, email } = action.payload;
      state.id = id;
      state.email = email;
      state.isActivated = isActivated;
    },
    userRemoved: (state) => {
      delete state.email;
      delete state.id;
      delete state.isActivated;
    },
  },
});

export const { userSet, userRemoved } = authSlice.actions;

export default authSlice.reducer;

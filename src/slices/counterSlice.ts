import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "../store/store";

const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value++;
    },
  },
});

export const { increment } = counterSlice.actions;
export default counterSlice.reducer;

export const selectCounterValue = (state: RootState) => state.counter.value;

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

export interface Idata {
  name: string;
  avatar: string;
  status: boolean;
  desc: string;
  id: string;
}

export interface CounterState {
  isLoading: boolean;
  data: Idata[];
}

const initialState: CounterState = {
  data: [],
  isLoading: false,
};

export const GetUser = createAsyncThunk("todo/GetUser", async () => {
  try {
    const { data } = await axios.get(
      "https://6697657702f3150fb66d72df.mockapi.io/users"
    );
    return data;
  } catch (error) {
    console.error(error);
  }
});

export const TodoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {},
  extraReducers: (building) => {
    building.addCase(GetUser.pending, (state: CounterState) => {
      state.isLoading = true;
    });
    building.addCase(
      GetUser.fulfilled,
      (state: CounterState, { payload }: { payload: Idata[] }) => {
        state.data = payload;
        state.isLoading = false;
      }
    );
  },
});

// Action creators are generated for each case reducer function
export const {} = TodoSlice.actions;

export default TodoSlice.reducer;

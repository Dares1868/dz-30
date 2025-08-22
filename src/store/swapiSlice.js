import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchPeople = createAsyncThunk(
  "swapi/fetchPeople",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch("https://swapi.dev/api/people/");
      if (!response.ok) {
        throw new Error("Failed to fetch");
      }
      const data = await response.json();
      return data.results;
    } catch (error) {
      return rejectWithValue(error.message || "Failed to fetch");
    }
  }
);

const swapiSlice = createSlice({
  name: "swapi",
  initialState: {
    people: [],
    status: "idle",
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPeople.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchPeople.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.people = action.payload;
      })
      .addCase(fetchPeople.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });
  },
});

export default swapiSlice.reducer;

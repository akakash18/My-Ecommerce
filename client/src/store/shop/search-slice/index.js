import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  isLoading: false,
  searchResults: [],
  pagination: {
    page: 1,
    limit: 12,
    totalProducts: 0,
    totalPages: 1,
  },
};

export const getSearchResults = createAsyncThunk(
  "/order/getSearchResults",
  async ({ keyword, page = 1, limit = 12 }) => {
    const response = await axios.get(
      `http://localhost:5000/api/shop/search/${keyword}?page=${page}&limit=${limit}`
    );

    return response.data;
  }
);

const searchSlice = createSlice({
  name: "searchSlice",
  initialState,
  reducers: {
    resetSearchResults: (state) => {
      state.searchResults = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getSearchResults.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getSearchResults.fulfilled, (state, action) => {
        state.isLoading = false;
        const pagination = action.payload.pagination || initialState.pagination;
        state.searchResults = (action.payload.data || []).slice(
          0,
          pagination.limit
        );
        state.pagination = pagination;
      })
      .addCase(getSearchResults.rejected, (state) => {
        state.isLoading = false;
        state.searchResults = [];
        state.pagination = initialState.pagination;
      });
  },
});

export const { resetSearchResults } = searchSlice.actions;

export default searchSlice.reducer;

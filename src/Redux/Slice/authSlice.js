import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ username, password }, { rejectWithValue }) => {

    try {
      console.log(username, password);

      const response = await fetch(
        "https://fakestoreapi.com/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            "username": username,
            "password": password
          })
        }
      );

      const text = await response.text();
      console.log("API RAW RESPONSE:", text);

      if (!response.ok) {
        throw new Error(text);
      }

      const data = JSON.parse(text);
      return data;

    } catch (error) {
      console.log("error----", error);

      return rejectWithValue(error.message);
    }

  }
);

const authSlice = createSlice({
  name: "auth",

  initialState: {
    username: "",
    token: null,
    loading: false,
    error: null,
    isAuthenticated: false
  },

  reducers: {
    setName: (state, action) => {
      state.username = action.payload;
    },

    logout: (state) => {
      state.username = "";
      state.token = null;
      state.isAuthenticated = false;
    }

  },

  extraReducers: (builder) => {

    builder

      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

  }

});

export const { logout } = authSlice.actions;

export default authSlice.reducer;
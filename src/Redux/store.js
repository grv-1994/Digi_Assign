import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./Slice/authSlice";
import productReducer from "./Slice/productSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productReducer
  }
});
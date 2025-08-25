import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./api/userSlice.js";

export const store=configureStore({
    reducer:userReducer
})
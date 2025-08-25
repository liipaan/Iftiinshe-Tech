import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

//signin /login

export const login = createAsyncThunk("user/login", async (userInfo) => {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userInfo),
  });
  return await res.json();
});
const getInitialState=()=>{
  if(typeof window !=="undefined"){
    const storedUser=localStorage.getItem("user")
    return{
      currentUser:storedUser?JSON.parse(storedUser):null,
      status:"idle",
      error:null
    }
  }
  return{
    currentUser: null,
  status: "idle",
  error: null,
  }
}
export const userSlice = createSlice({
  name: "user",
  initialState:getInitialState(),
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        (state.status = "loading"), (state.error = null);
      })
      .addCase(login.fulfilled, (state, action) => {
        (state.status = "success"), (state.currentUser = action.payload);
        localStorage.setItem("user", JSON.stringify(action.payload));
      })
      .addCase(login.rejected, (state, action) => {
        state.status="failed"
        state.error = action.error.message;
      });
  },
});
export default userSlice.reducer;

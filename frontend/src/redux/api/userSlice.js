import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

//signin /login

export const login = createAsyncThunk(
  "user/login",
  async (userInfo, { rejectWithValue }) => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userInfo),
    });
    const data = await res.json();
    if (!res.ok || data.error) {
      return rejectWithValue(data.error || "Login  failed");
    }
    return data;
  }
);

//Register

export const register = createAsyncThunk(
  "user/register",
  async (userInfo, { rejectWithValue }) => {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userInfo),
    });
    const data = await res.json();
    if (!res.ok || data.error) {
      return rejectWithValue(data.error || "Registeration failed");
    }
    return data;
  }
);
export const update = createAsyncThunk(
  "user/update",
  async ({ userInfo }, { rejectWithValue }) => {
    try {
      const res = await fetch(`/api/auth`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userInfo),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        return rejectWithValue(data.error || "Update failed");
      }

      return data;
    } catch (error) {
      return rejectWithValue(error.message || "Something went wrong");
    }
  }
);
export const updateRole = createAsyncThunk(
  "user/updateRole",
  async ({ id, isAdmin, isActivated }, { rejectWithValue }) => {
    try {
      const res = await fetch(`/api/users/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ isAdmin, isActivated: isActivated }),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        return rejectWithValue(data.error || "Update role failed");
      }

      return data;
    } catch (error) {
      return rejectWithValue(error.message || "Something went wrong");
    }
  }
);

//3.logout
export const signout = createAsyncThunk("user/logout", async () => {
  const res = await fetch("/api/auth/logout", {
    method: "POST",
  });
  const data = await res.json();

  localStorage.removeItem("user");
  return data;
});
const getInitialState = () => {
  if (typeof window !== "undefined") {
    const storedUser = localStorage.getItem("user");
    return {
      currentUser: storedUser ? JSON.parse(storedUser) : null,
      status: "idle",
      error: null,
    };
  }
  return {
    currentUser: null,
    status: "idle",
    error: null,
  };
};
export const userSlice = createSlice({
  name: "user",
  initialState: getInitialState(),
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        (state.status = "loading"), (state.error = null);
      })
      .addCase(login.fulfilled, (state, action) => {
        (state.status = "success"), (state.currentUser.user = action.payload);
        localStorage.setItem("user", JSON.stringify(action.payload));
      })
      .addCase(login.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(register.pending, (state) => {
        (state.status = "loading"), (state.error = null);
      })
      .addCase(register.fulfilled, (state, action) => {
        (state.status = "success"), (state.currentUser.user = action.payload);
        localStorage.setItem("user", JSON.stringify(action.payload));
      })
      .addCase(register.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(signout.fulfilled, (state, action) => {
        (state.status = "success"),
          (state.error = null),
          (state.currentUser.user = null);
      })
      .addCase(update.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(update.fulfilled, (state, action) => {
        state.status = "success";
        state.currentUser.user = action.payload;

        // ✅ update localStorage
        if (typeof window !== "undefined") {
          localStorage.setItem("user", JSON.stringify(action.payload));
        }
      })
      .addCase(update.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })
      .addCase(updateRole.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(updateRole.fulfilled, (state, action) => {
        state.status = "success";
        state.currentUser.user = action.payload;

        // ✅ updateRole localStorage
        if (typeof window !== "undefined") {
          localStorage.setItem("user", JSON.stringify(action.payload));
        }
      })
      .addCase(updateRole.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });
  },
});
export default userSlice.reducer;

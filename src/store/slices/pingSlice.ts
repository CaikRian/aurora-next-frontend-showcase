import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

type State = { status: "idle"|"loading"|"ok"|"error"; message: string };
const initialState: State = { status: "idle", message: "" };

export const pingApi = createAsyncThunk("ping/api", async () => {
  const res = await fetch("/api/ping");
  const data = await res.json();
  return data?.message ?? "pong";
});

const slice = createSlice({
  name: "ping",
  initialState,
  reducers: {},
  extraReducers: (b) => {
    b.addCase(pingApi.pending, (s)=>{ s.status="loading"; });
    b.addCase(pingApi.fulfilled, (s,a)=>{ s.status="ok"; s.message=a.payload; });
    b.addCase(pingApi.rejected, (s)=>{ s.status="error"; s.message="erro"; });
  }
});

export const pingReducer = slice.reducer;

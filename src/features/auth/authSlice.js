import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/api';
import { saveToken, removeToken, saveUser, removeUser } from '../../utils/storage';

// NOTE: JSON Server doesn't implement /auth out of the box. For local mock,
// we'll fake login by hitting /users?email=...&password=... and return a fake token.

export const login = createAsyncThunk('auth/login', async ({ email, password }, { rejectWithValue }) => {
  try {
    const res = await api.get('/users', { params: { email, password } });
    const user = res.data[0];
    if (!user) return rejectWithValue({ message: 'Invalid credentials' });
    // return fake token
    return { token: `fake-jwt-token-${user.id}`, user };
  } catch (err) { return rejectWithValue(err.message || err); }
});

export const register = createAsyncThunk('auth/register', async (payload, { rejectWithValue }) => {
  try {
    console.log('Sending registration request to:', '/register', payload);
    const res = await api.post('/register', payload);
    console.log('Registration response:', res.data);
    return res.data;
  } catch (err) {
    console.error('Registration error:', err);
    console.error('Error response:', err.response?.data);
    return rejectWithValue(err.response?.data || err.message || err);
  }
});

const slice = createSlice({
  name: 'auth',
  initialState: { user: null, token: null, loading: false, error: null },
  reducers: {
    logout(state) {
      state.user = null; state.token = null;
      removeToken(); removeUser();
    },
    setCredentials(state, action) {
      state.token = action.payload.token; state.user = action.payload.user;
    }
  },
  extraReducers: (b) => {
    b.addCase(login.pending, (s)=>{ s.loading=true; s.error=null; })
     .addCase(login.fulfilled, (s,{payload})=>{ s.loading=false; s.token=payload.token; s.user=payload.user; saveToken(payload.token); saveUser(payload.user); })
     .addCase(login.rejected, (s,{payload})=>{ s.loading=false; s.error = payload; })
     .addCase(register.pending, (s)=>{ s.loading=true; s.error=null; })
     .addCase(register.fulfilled, (s,{payload})=>{ s.loading=false; s.token=payload.token; s.user=payload.user; saveToken(payload.token); saveUser(payload.user); })
     .addCase(register.rejected, (s,{payload})=>{ s.loading=false; s.error = payload; });
  }
});

export const { logout, setCredentials } = slice.actions;
export default slice.reducer;

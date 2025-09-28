import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/api';

export const fetchLeads = createAsyncThunk('leads/fetch', async (_, { rejectWithValue }) => {
  try { const res = await api.get('/leads'); return res.data; } catch (err) { return rejectWithValue(err.message || err); }
});

export const addLead = createAsyncThunk('leads/add', async (payload, { rejectWithValue }) => {
  try {
    console.log('Adding lead:', payload);
    const res = await api.post('/leads', payload);
    console.log('Lead added successfully:', res.data);
    return res.data;
  } catch (err) {
    console.error('Error adding lead:', err);
    return rejectWithValue(err.response?.data || err.message || err);
  }
});

export const updateLead = createAsyncThunk('leads/update', async ({ id, data }, { rejectWithValue }) => {
  try { const res = await api.put(`/leads/${id}`, data); return res.data; } catch (err) { return rejectWithValue(err.message || err); }
});

export const deleteLead = createAsyncThunk('leads/delete', async (id, { rejectWithValue }) => {
  try { await api.delete(`/leads/${id}`); return id; } catch (err) { return rejectWithValue(err.message || err); }
});

const slice = createSlice({
  name: 'leads',
  initialState: { items: [], loading: false, error: null },
  reducers: {},
  extraReducers: (b)=>{
    b.addCase(fetchLeads.pending,(s)=>{ s.loading=true; s.error=null; })
     .addCase(fetchLeads.fulfilled,(s,{payload})=>{ s.loading=false; s.items = payload; })
     .addCase(fetchLeads.rejected,(s,{payload})=>{ s.loading=false; s.error = payload; });

    b.addCase(addLead.fulfilled,(s,{payload})=>{ s.items.unshift(payload); });
    b.addCase(updateLead.fulfilled,(s,{payload})=>{ s.items = s.items.map(l => l.id === payload.id ? payload : l); });
    b.addCase(deleteLead.fulfilled,(s,{payload})=>{ s.items = s.items.filter(l => l.id !== payload); });
  }
});

export default slice.reducer;

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/api';

export const fetchCustomers = createAsyncThunk('customers/fetch', async ({ page=1, q='' } = {}, { rejectWithValue }) => {
  try {
    const params = { _page: page, _limit: 20 };
    if (q) params.q = q;
    const res = await api.get('/customers', { params });
    return { data: res.data, total: Number(res.headers['x-total-count'] || res.data.length), page };
  } catch (err) { return rejectWithValue(err.message || err); }
});

export const addCustomer = createAsyncThunk('customers/add', async (payload, { rejectWithValue }) => {
  try { const res = await api.post('/customers', payload); return res.data; } catch (err) { return rejectWithValue(err.message || err); }
});

export const updateCustomer = createAsyncThunk('customers/update', async ({ id, data }, { rejectWithValue }) => {
  try { const res = await api.put(`/customers/${id}`, data); return res.data; } catch (err) { return rejectWithValue(err.message || err); }
});

export const deleteCustomer = createAsyncThunk('customers/delete', async (id, { rejectWithValue }) => {
  try { await api.delete(`/customers/${id}`); return id; } catch (err) { return rejectWithValue(err.message || err); }
});

const slice = createSlice({
  name: 'customers',
  initialState: { items: [], loading: false, error: null, page:1, total:0 },
  reducers: {},
  extraReducers: (b)=>{
    b.addCase(fetchCustomers.pending,(s)=>{ s.loading=true; s.error=null; })
     .addCase(fetchCustomers.fulfilled,(s,{payload})=>{
       s.loading=false;
       if (payload.page === 1) s.items = payload.data; else s.items = [...s.items, ...payload.data];
       s.total = payload.total; s.page = payload.page;
     })
     .addCase(fetchCustomers.rejected,(s,{payload})=>{ s.loading=false; s.error=payload; });

    b.addCase(addCustomer.fulfilled,(s,{payload})=>{ s.items.unshift(payload); });
    b.addCase(updateCustomer.fulfilled,(s,{payload})=>{ s.items = s.items.map(i => i.id === payload.id ? payload : i); });
    b.addCase(deleteCustomer.fulfilled,(s,{payload})=>{ s.items = s.items.filter(i => i.id !== payload); });
  }
});

export default slice.reducer;

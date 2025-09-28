import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import customersReducer from '../features/customers/customersSlice';
import leadsReducer from '../features/leads/leadsSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    customers: customersReducer,
    leads: leadsReducer,
  },
});

export default store;

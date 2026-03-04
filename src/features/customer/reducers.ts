import { PayloadAction, createSlice } from '@reduxjs/toolkit';

import { PENDING, REQUESTING, SUCCESS } from '../status';
import { Customer, CustomerFormValues, CustomerStatus } from '../../types/customer';

interface ReminderPayload {
  customerName: string;
  reminderAt: string;
}

interface CustomerState {
  customers: Customer[];
  selectedRegion: string | null;
  requestStatus: CustomerStatus;
  error: string | null;
}

const initialState: CustomerState = {
  customers: [],
  selectedRegion: null,
  requestStatus: PENDING,
  error: null,
};

const customerSlice = createSlice({
  name: 'customer',
  initialState,
  reducers: {
    hydrateCustomersRequest(state) {
      state.requestStatus = REQUESTING;
      state.error = null;
    },
    hydrateCustomersSuccess(state, action: PayloadAction<Customer[]>) {
      state.customers = action.payload;
      state.requestStatus = SUCCESS;
      state.error = null;
    },
    hydrateCustomersFailure(state, action: PayloadAction<string>) {
      state.requestStatus = PENDING;
      state.error = action.payload;
    },
    createCustomerRequest(state, action: PayloadAction<CustomerFormValues>) {
      state.requestStatus = REQUESTING;
      state.error = null;
      void action;
    },
    createCustomerSuccess(state, action: PayloadAction<Customer>) {
      state.customers.push(action.payload);
      state.requestStatus = SUCCESS;
      state.error = null;
    },
    createCustomerFailure(state, action: PayloadAction<string>) {
      state.requestStatus = PENDING;
      state.error = action.payload;
    },
    updateCustomerRequest(state, action: PayloadAction<Customer>) {
      state.requestStatus = REQUESTING;
      state.error = null;
      void action;
    },
    updateCustomerSuccess(state, action: PayloadAction<Customer>) {
      state.customers = state.customers.map((customer) =>
        customer.id === action.payload.id ? action.payload : customer
      );
      state.requestStatus = SUCCESS;
      state.error = null;
    },
    updateCustomerFailure(state, action: PayloadAction<string>) {
      state.requestStatus = PENDING;
      state.error = action.payload;
    },
    setSelectedRegion(state, action: PayloadAction<string | null>) {
      state.selectedRegion = action.payload;
    },
    clearStorageRequest(state) {
      state.requestStatus = REQUESTING;
      state.error = null;
    },
    clearStorageSuccess(state) {
      state.customers = [];
      state.requestStatus = SUCCESS;
      state.error = null;
    },
    clearStorageFailure(state, action: PayloadAction<string>) {
      state.requestStatus = PENDING;
      state.error = action.payload;
    },
    scheduleReminderRequest(state, action: PayloadAction<ReminderPayload>) {
      state.error = null;
      void action;
    },
    scheduleReminderSuccess(state) {
      state.error = null;
    },
    scheduleReminderFailure(state, action: PayloadAction<string>) {
      state.error = action.payload;
    },
  },
});

export const {
  hydrateCustomersRequest,
  hydrateCustomersSuccess,
  hydrateCustomersFailure,
  createCustomerRequest,
  createCustomerSuccess,
  createCustomerFailure,
  updateCustomerRequest,
  updateCustomerSuccess,
  updateCustomerFailure,
  setSelectedRegion,
  clearStorageRequest,
  clearStorageSuccess,
  clearStorageFailure,
  scheduleReminderRequest,
  scheduleReminderSuccess,
  scheduleReminderFailure,
} = customerSlice.actions;

export default customerSlice.reducer;

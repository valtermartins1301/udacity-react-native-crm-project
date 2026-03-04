import { PayloadAction } from '@reduxjs/toolkit';
import { all, call, put, select, takeLatest } from 'redux-saga/effects';

import {
  clearStorageFailure,
  clearStorageRequest,
  clearStorageSuccess,
  createCustomerFailure,
  createCustomerRequest,
  createCustomerSuccess,
  hydrateCustomersFailure,
  hydrateCustomersRequest,
  hydrateCustomersSuccess,
  scheduleReminderFailure,
  scheduleReminderRequest,
  scheduleReminderSuccess,
  updateCustomerFailure,
  updateCustomerRequest,
  updateCustomerSuccess,
} from '../reducers';
import { clearCustomersStorage, loadCustomers, saveCustomers } from '../services';
import { RootState } from '../../../store/reducers';
import { Customer, CustomerFormValues } from '../../../types/customer';
import { scheduleCustomerReminder } from '../../../services/notifications';
import { initFailure, initSuccess } from '../../init/reducers';

function createId() {
  return `${Date.now()}-${Math.floor(Math.random() * 100000)}`;
}

function* hydrateCustomersWorker() {
  try {
    const customers: Customer[] = yield call(loadCustomers);
    yield put(hydrateCustomersSuccess(customers));
    yield put(initSuccess());
  } catch (error) {
    const message = (error as Error).message;
    yield put(hydrateCustomersFailure(message));
    yield put(initFailure(message));
  }
}

function* createCustomerWorker(action: PayloadAction<CustomerFormValues>) {
  try {
    const state: RootState = yield select();
    const currentCustomers = state.customer.customers;

    const createdCustomer: Customer = {
      id: createId(),
      ...action.payload,
    };

    const updatedCustomers = [...currentCustomers, createdCustomer];
    yield put(createCustomerSuccess(createdCustomer));

    try {
      yield call(saveCustomers, updatedCustomers);
    } catch (persistError) {
      yield put(createCustomerFailure((persistError as Error).message));
    }

    if (createdCustomer.reminderAt) {
      yield put(
        scheduleReminderRequest({
          customerName: createdCustomer.name,
          reminderAt: createdCustomer.reminderAt,
        })
      );
    }
  } catch (error) {
    yield put(createCustomerFailure((error as Error).message));
  }
}

function* updateCustomerWorker(action: PayloadAction<Customer>) {
  try {
    const state: RootState = yield select();
    const currentCustomers = state.customer.customers;
    const updatedCustomers = currentCustomers.map((customer) =>
      customer.id === action.payload.id ? action.payload : customer
    );

    yield put(updateCustomerSuccess(action.payload));

    try {
      yield call(saveCustomers, updatedCustomers);
    } catch (persistError) {
      yield put(updateCustomerFailure((persistError as Error).message));
    }

    if (action.payload.reminderAt) {
      yield put(
        scheduleReminderRequest({
          customerName: action.payload.name,
          reminderAt: action.payload.reminderAt,
        })
      );
    }
  } catch (error) {
    yield put(updateCustomerFailure((error as Error).message));
  }
}

function* clearStorageWorker() {
  try {
    yield call(clearCustomersStorage);
    yield put(clearStorageSuccess());
  } catch (error) {
    yield put(clearStorageFailure((error as Error).message));
  }
}

function* scheduleReminderWorker(
  action: PayloadAction<{ customerName: string; reminderAt: string }>
) {
  try {
    yield call(scheduleCustomerReminder, action.payload.customerName, action.payload.reminderAt);
    yield put(scheduleReminderSuccess());
  } catch (error) {
    yield put(scheduleReminderFailure((error as Error).message));
  }
}

export default function* customerSaga() {
  yield all([
    takeLatest(hydrateCustomersRequest.type, hydrateCustomersWorker),
    takeLatest(createCustomerRequest.type, createCustomerWorker),
    takeLatest(updateCustomerRequest.type, updateCustomerWorker),
    takeLatest(clearStorageRequest.type, clearStorageWorker),
    takeLatest(scheduleReminderRequest.type, scheduleReminderWorker),
  ]);
}

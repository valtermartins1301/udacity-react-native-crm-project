import { combineReducers } from '@reduxjs/toolkit';

import customerReducer from '../features/customer/reducers';
import initReducer from '../features/init/reducers';

export const rootReducer = combineReducers({
  init: initReducer,
  customer: customerReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

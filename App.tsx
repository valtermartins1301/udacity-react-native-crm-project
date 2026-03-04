import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { Provider } from 'react-redux';

import AppNavigator from './src/navigation';
import { store } from './src/store';
import { useAppDispatch } from './src/features/customer/hooks';
import { hydrateCustomersRequest } from './src/features/customer/reducers';
import { configureNotifications, requestNotificationPermissions } from './src/services/notifications';

function Bootstrapper() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    configureNotifications().catch(() => {
      // Ignore configuration errors in unsupported runtimes (e.g. Expo Go on Android).
    });
    dispatch(hydrateCustomersRequest());
    requestNotificationPermissions().catch(() => {
      // Ignore permission errors and keep app functional.
    });
  }, [dispatch]);

  return <AppNavigator />;
}

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Bootstrapper />
      </NavigationContainer>
    </Provider>
  );
}

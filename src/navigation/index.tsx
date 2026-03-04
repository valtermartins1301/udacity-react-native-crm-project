import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import CustomerDetailScreen from '../screens/CustomerDetail';
import CustomersByRegionScreen from '../screens/CustomersByRegion';
import EditCustomerScreen from '../screens/EditCustomer';
import NewCustomerScreen from '../screens/NewCustomer';
import RegionListScreen from '../screens/RegionList';
import WelcomeScreen from '../screens/Welcome';
import { RootStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Welcome"
      screenOptions={({ navigation, route }) => ({
        headerStyle: { backgroundColor: '#F1F5F9' },
        headerTintColor: '#0F172A',
        headerTitleStyle: { fontWeight: '700' },
        headerRight:
          route.name === 'Welcome'
            ? undefined
            : () => (
                <Pressable
                  onPress={() => navigation.navigate('Welcome')}
                  accessibilityRole="button"
                  accessibilityLabel="Go to home"
                  style={({ pressed }) => [styles.homeButton, pressed && styles.homeButtonPressed]}>
                  <Ionicons name="home" size={20} color="#0F766E" />
                </Pressable>
              ),
      })}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ title: 'Welcome' }} />
      <Stack.Screen name="RegionList" component={RegionListScreen} options={{ title: 'Regions' }} />
      <Stack.Screen
        name="CustomersByRegion"
        component={CustomersByRegionScreen}
        options={{ title: 'Customers by Region' }}
      />
      <Stack.Screen name="CustomerDetail" component={CustomerDetailScreen} options={{ title: 'Customer Detail' }} />
      <Stack.Screen name="NewCustomer" component={NewCustomerScreen} options={{ title: 'New Customer' }} />
      <Stack.Screen name="EditCustomer" component={EditCustomerScreen} options={{ title: 'Edit Customer' }} />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  homeButton: {
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 999,
  },
  homeButtonPressed: {
    opacity: 0.8,
  },
});

import AsyncStorage from '@react-native-async-storage/async-storage';

const CUSTOMERS_STORAGE_KEY = '@crm/customers_v1';

export async function getStoredCustomers(): Promise<string | null> {
  return AsyncStorage.getItem(CUSTOMERS_STORAGE_KEY);
}

export async function setStoredCustomers(serializedCustomers: string): Promise<void> {
  await AsyncStorage.setItem(CUSTOMERS_STORAGE_KEY, serializedCustomers);
}

export async function clearStoredCustomers(): Promise<void> {
  await AsyncStorage.removeItem(CUSTOMERS_STORAGE_KEY);
}

export { CUSTOMERS_STORAGE_KEY };

import { Customer } from '../../types/customer';
import {
  CUSTOMERS_STORAGE_KEY,
  clearStoredCustomers,
  getStoredCustomers,
  setStoredCustomers,
} from '../../utilities/async_storage';

export { CUSTOMERS_STORAGE_KEY };

export async function loadCustomers(): Promise<Customer[]> {
  try {
    const value = await getStoredCustomers();
    if (!value) {
      return [];
    }

    const parsed = JSON.parse(value) as Customer[];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    throw new Error(`Failed to load customers: ${(error as Error).message}`);
  }
}

export async function saveCustomers(customers: Customer[]): Promise<void> {
  try {
    await setStoredCustomers(JSON.stringify(customers));
  } catch (error) {
    throw new Error(`Failed to save customers: ${(error as Error).message}`);
  }
}

export async function clearCustomersStorage(): Promise<void> {
  try {
    await clearStoredCustomers();
  } catch (error) {
    throw new Error(`Failed to clear customers: ${(error as Error).message}`);
  }
}

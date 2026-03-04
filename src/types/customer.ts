export type CustomerStatus = 'PENDING' | 'REQUESTING' | 'SUCCESS';

export interface Customer {
  id: string;
  name: string;
  region: string;
  status: CustomerStatus;
  phone: string;
  email: string;
  notes: string;
  reminderAt: string | null;
}

export interface CustomerFormValues {
  name: string;
  region: string;
  status: CustomerStatus;
  phone: string;
  email: string;
  notes: string;
  reminderAt: string | null;
}

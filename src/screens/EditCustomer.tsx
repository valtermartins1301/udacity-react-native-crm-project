import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import CustomerForm from '../components/CustomerForm';
import Button from '../components/Button';
import { useAppDispatch, useAppSelector } from '../features/customer/hooks';
import { updateCustomerRequest } from '../features/customer/reducers';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'EditCustomer'>;

export default function EditCustomerScreen({ navigation, route }: Props) {
  const dispatch = useAppDispatch();
  const { customerId } = route.params;

  const customer = useAppSelector((state) =>
    state.customer.customers.find((item) => item.id === customerId)
  );

  if (!customer) {
    return (
      <View style={styles.container}>
        <Text style={styles.missingText}>Customer not found.</Text>
        <Button title="Back to Regions" onPress={() => navigation.navigate('RegionList')} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CustomerForm
        title="Edit Customer"
        submitLabel="Update Customer"
        initialValues={{
          name: customer.name,
          region: customer.region,
          status: customer.status,
          phone: customer.phone,
          email: customer.email,
          notes: customer.notes,
          reminderAt: customer.reminderAt,
        }}
        onSubmit={(values) => {
          dispatch(
            updateCustomerRequest({
              id: customer.id,
              ...values,
            })
          );
          navigation.navigate('CustomerDetail', { customerId: customer.id });
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  missingText: {
    fontSize: 18,
    marginBottom: 10,
    textAlign: 'center',
    color: '#1E293B',
  },
});

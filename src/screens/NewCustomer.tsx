import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import CustomerForm from '../components/CustomerForm';
import { useAppDispatch } from '../features/customer/hooks';
import { createCustomerRequest } from '../features/customer/reducers';
import { PENDING } from '../features/status';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'NewCustomer'>;

export default function NewCustomerScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();

  return (
    <View style={styles.container}>
      <CustomerForm
        title="Create New Customer"
        submitLabel="Save Customer"
        initialValues={{
          name: '',
          region: '',
          status: PENDING,
          phone: '',
          email: '',
          notes: '',
          reminderAt: null,
        }}
        onSubmit={(values) => {
          dispatch(createCustomerRequest(values));
          navigation.navigate('CustomersByRegion', { region: values.region });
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
});

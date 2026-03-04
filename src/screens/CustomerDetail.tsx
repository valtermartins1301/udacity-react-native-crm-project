import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Button from '../components/Button';
import StatusBadge from '../components/StatusBadge';
import { useAppSelector } from '../features/customer/hooks';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'CustomerDetail'>;

export default function CustomerDetailScreen({ navigation, route }: Props) {
  const { customerId } = route.params;
  const insets = useSafeAreaInsets();
  const customer = useAppSelector((state) =>
    state.customer.customers.find((item) => item.id === customerId)
  );

  if (!customer) {
    return (
      <View style={[styles.container, { paddingBottom: Math.max(16, insets.bottom + 12) }]}>
        <Text style={styles.title}>Customer not found</Text>
        <Button title="Back to Regions" onPress={() => navigation.navigate('RegionList')} />
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={[styles.contentContainer, { paddingBottom: Math.max(16, insets.bottom + 12) }]}
      style={styles.container}>
      <Text style={styles.title}>{customer.name}</Text>
      <StatusBadge status={customer.status} />

      <View style={styles.infoBlock}>
        <Text style={styles.label}>Region</Text>
        <Text style={styles.value}>{customer.region}</Text>
      </View>

      <View style={styles.infoBlock}>
        <Text style={styles.label}>Phone</Text>
        <Text style={styles.value}>{customer.phone || 'Not provided'}</Text>
      </View>

      <View style={styles.infoBlock}>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{customer.email || 'Not provided'}</Text>
      </View>

      <View style={styles.infoBlock}>
        <Text style={styles.label}>Notes</Text>
        <Text style={styles.value}>{customer.notes || 'No notes'}</Text>
      </View>

      <View style={styles.infoBlock}>
        <Text style={styles.label}>Reminder</Text>
        <Text style={styles.value}>
          {customer.reminderAt ? new Date(customer.reminderAt).toLocaleString() : 'No reminder set'}
        </Text>
      </View>

      <Button title="Edit Customer" onPress={() => navigation.navigate('EditCustomer', { customerId })} />
      <Button
        title="Back to Region"
        onPress={() => navigation.navigate('CustomersByRegion', { region: customer.region })}
        variant="secondary"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  contentContainer: {
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 8,
  },
  infoBlock: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 12,
    marginTop: 10,
  },
  label: {
    fontSize: 12,
    color: '#64748B',
    textTransform: 'uppercase',
    marginBottom: 2,
    fontWeight: '700',
  },
  value: {
    fontSize: 16,
    color: '#1E293B',
  },
});

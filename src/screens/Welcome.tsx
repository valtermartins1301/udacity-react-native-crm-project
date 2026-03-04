import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Alert, Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Button from '../components/Button';
import { useAppDispatch, useAppSelector } from '../features/customer/hooks';
import { clearStorageRequest } from '../features/customer/reducers';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;

export default function WelcomeScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const insets = useSafeAreaInsets();
  const customerCount = useAppSelector((state) => state.customer.customers.length);

  function handleClearStorage() {
    if (Platform.OS === 'web') {
      const confirmed =
        typeof window !== 'undefined'
          ? window.confirm('This will remove all persisted customers. Continue?')
          : true;

      if (confirmed) {
        dispatch(clearStorageRequest());
      }
      return;
    }

    Alert.alert('Clear local data', 'This will remove all persisted customers.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear',
        style: 'destructive',
        onPress: () => dispatch(clearStorageRequest()),
      },
    ]);
  }

  return (
    <View style={[styles.container, { paddingBottom: Math.max(20, insets.bottom + 16) }]}>
      <Text style={styles.title}>CRM Sales Companion</Text>
      <Text style={styles.subtitle}>
        Manage customer relationships by region, update contact status, and set reminders.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>Customers stored locally</Text>
        <Text style={styles.cardValue}>{customerCount}</Text>
      </View>

      <Button title="View Regions" onPress={() => navigation.navigate('RegionList')} />
      <Button title="Create New Customer" onPress={() => navigation.navigate('NewCustomer')} variant="secondary" />
      <Button title="Clear Storage" onPress={handleClearStorage} variant="danger" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#F8FAFC',
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#475569',
    marginBottom: 28,
    lineHeight: 22,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 20,
  },
  cardLabel: {
    color: '#64748B',
    marginBottom: 6,
  },
  cardValue: {
    color: '#0F172A',
    fontSize: 24,
    fontWeight: '700',
  },
});

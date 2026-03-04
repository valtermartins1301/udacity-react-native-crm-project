import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import Button from '../components/Button';
import StatusBadge from '../components/StatusBadge';
import { useAppSelector } from '../features/customer/hooks';
import { Customer } from '../types/customer';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'CustomersByRegion'>;

function AnimatedCustomerCard({
  customer,
  onPress,
}: {
  customer: Customer;
  onPress: () => void;
}) {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 350,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  return (
    <Animated.View style={{ opacity: fadeAnim }}>
      <TouchableOpacity activeOpacity={0.82} onPress={onPress} style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.customerName}>{customer.name}</Text>
          <StatusBadge status={customer.status} />
        </View>
        <Text style={styles.cardDetail}>{customer.email || 'No email provided'}</Text>
        <Text style={styles.cardDetail}>{customer.phone || 'No phone provided'}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function CustomersByRegionScreen({ navigation, route }: Props) {
  const { region } = route.params;
  const insets = useSafeAreaInsets();
  const customers = useAppSelector((state) => state.customer.customers);

  const filteredCustomers = customers.filter((customer) => customer.region === region);

  return (
    <View style={[styles.container, { paddingBottom: Math.max(16, insets.bottom + 12) }]}>
      <Text style={styles.title}>{region} Customers</Text>
      <Text style={styles.subtitle}>{filteredCustomers.length} records in this region</Text>

      <FlatList
        contentContainerStyle={[styles.list, { paddingBottom: Math.max(12, insets.bottom + 8) }]}
        data={filteredCustomers}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <AnimatedCustomerCard
            customer={item}
            onPress={() => navigation.navigate('CustomerDetail', { customerId: item.id })}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No customers in this region yet.</Text>
            <Text style={styles.emptyText}>Create a customer to start your pipeline.</Text>
          </View>
        }
      />

      <Button title="Create Customer" onPress={() => navigation.navigate('NewCustomer')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F8FAFC',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0F172A',
  },
  subtitle: {
    marginTop: 2,
    color: '#64748B',
    marginBottom: 12,
  },
  list: {
    gap: 10,
    paddingBottom: 10,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    gap: 10,
  },
  customerName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    flex: 1,
  },
  cardDetail: {
    color: '#475569',
  },
  emptyState: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#CBD5E1',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  emptyTitle: {
    fontWeight: '700',
    color: '#334155',
    marginBottom: 4,
  },
  emptyText: {
    color: '#64748B',
  },
});

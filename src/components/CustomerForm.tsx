import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import React, { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { REGIONS } from '../constants/regions';
import { PENDING, REQUESTING, SUCCESS } from '../features/status';
import { CustomerFormValues } from '../types/customer';
import Button from './Button';

interface CustomerFormProps {
  title: string;
  submitLabel: string;
  initialValues: CustomerFormValues;
  onSubmit: (values: CustomerFormValues) => void;
}

interface FormErrors {
  name?: string;
  region?: string;
  status?: string;
  phone?: string;
  email?: string;
  reminderAt?: string;
}

const statusOptions = [PENDING, REQUESTING, SUCCESS] as const;

export default function CustomerForm({
  title,
  submitLabel,
  initialValues,
  onSubmit,
}: CustomerFormProps) {
  const insets = useSafeAreaInsets();
  const [values, setValues] = useState<CustomerFormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const parsedReminderDate = useMemo(() => {
    if (!values.reminderAt) {
      return new Date();
    }

    const parsed = new Date(values.reminderAt);
    return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
  }, [values.reminderAt]);

  function updateField<K extends keyof CustomerFormValues>(key: K, value: CustomerFormValues[K]) {
    setValues((previous) => ({
      ...previous,
      [key]: value,
    }));
    setErrors((previous) => ({
      ...previous,
      [key]: undefined,
    }));
  }

  function validate(): boolean {
    const nextErrors: FormErrors = {};
    const trimmedName = values.name.trim();
    const trimmedRegion = values.region.trim();
    const trimmedStatus = values.status.trim();
    const trimmedPhone = values.phone.trim();
    const trimmedEmail = values.email.trim();

    if (!trimmedName) {
      nextErrors.name = 'Name is required.';
    } else if (trimmedName.length < 2) {
      nextErrors.name = 'Name must have at least 2 characters.';
    }

    if (!trimmedRegion) {
      nextErrors.region = 'Region is required.';
    } else if (!REGIONS.includes(trimmedRegion as (typeof REGIONS)[number])) {
      nextErrors.region = 'Please select a valid region.';
    }

    if (!trimmedStatus) {
      nextErrors.status = 'Status is required.';
    } else if (!statusOptions.includes(trimmedStatus as (typeof statusOptions)[number])) {
      nextErrors.status = 'Please select a valid status.';
    }

    if (trimmedPhone) {
      const digitCount = trimmedPhone.replace(/\D/g, '').length;
      if (digitCount < 8) {
        nextErrors.phone = 'Phone must contain at least 8 digits.';
      }
    }

    if (trimmedEmail) {
      const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
      if (!isValidEmail) {
        nextErrors.email = 'Please enter a valid email.';
      }
    }

    if (values.reminderAt) {
      const reminderDate = new Date(values.reminderAt);
      if (Number.isNaN(reminderDate.getTime())) {
        nextErrors.reminderAt = 'Reminder date is invalid.';
      } else if (reminderDate.getTime() <= Date.now()) {
        nextErrors.reminderAt = 'Reminder must be in the future.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function applyDate(selectedDate: Date) {
    const current = values.reminderAt ? new Date(values.reminderAt) : new Date();
    current.setFullYear(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate());
    updateField('reminderAt', current.toISOString());
  }

  function applyTime(selectedDate: Date) {
    const current = values.reminderAt ? new Date(values.reminderAt) : new Date();
    current.setHours(selectedDate.getHours(), selectedDate.getMinutes(), 0, 0);
    updateField('reminderAt', current.toISOString());
  }

  function handleDateChange(event: DateTimePickerEvent, selectedDate?: Date) {
    setShowDatePicker(false);

    if (event.type === 'dismissed' || !selectedDate) {
      return;
    }

    applyDate(selectedDate);

    if (Platform.OS === 'android') {
      setShowTimePicker(true);
    }
  }

  function handleTimeChange(event: DateTimePickerEvent, selectedDate?: Date) {
    setShowTimePicker(false);

    if (event.type === 'dismissed' || !selectedDate) {
      return;
    }

    applyTime(selectedDate);
  }

  function handleSubmit() {
    if (!validate()) {
      return;
    }

    onSubmit({
      ...values,
      name: values.name.trim(),
      region: values.region.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      notes: values.notes.trim(),
    });
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.keyboardContainer}>
      <ScrollView
        contentContainerStyle={[styles.container, { paddingBottom: Math.max(24, insets.bottom + 16) }]}
        keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>{title}</Text>

        <Text style={styles.label}>Name *</Text>
        <TextInput
          placeholder="Customer name"
          value={values.name}
          onChangeText={(text) => updateField('name', text)}
          style={styles.input}
        />
        {errors.name ? <Text style={styles.error}>{errors.name}</Text> : null}

        <Text style={styles.label}>Region *</Text>
        <View style={styles.wrapRow}>
          {REGIONS.map((region) => {
            const selected = values.region === region;
            return (
              <TouchableOpacity
                activeOpacity={0.8}
                key={region}
                onPress={() => updateField('region', region)}
                style={[styles.choiceChip, selected && styles.choiceChipSelected]}>
                <Text style={[styles.choiceText, selected && styles.choiceTextSelected]}>{region}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
        {errors.region ? <Text style={styles.error}>{errors.region}</Text> : null}

        <Text style={styles.label}>Status *</Text>
        <View style={styles.wrapRow}>
          {statusOptions.map((status) => {
            const selected = values.status === status;
            return (
              <TouchableOpacity
                activeOpacity={0.8}
                key={status}
                onPress={() => updateField('status', status)}
                style={[styles.choiceChip, selected && styles.choiceChipSelected]}>
                <Text style={[styles.choiceText, selected && styles.choiceTextSelected]}>{status}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
        {errors.status ? <Text style={styles.error}>{errors.status}</Text> : null}

        <Text style={styles.label}>Phone</Text>
        <TextInput
          placeholder="+1 555 000 0000"
          keyboardType="phone-pad"
          value={values.phone}
          onChangeText={(text) => updateField('phone', text)}
          style={styles.input}
        />
        {errors.phone ? <Text style={styles.error}>{errors.phone}</Text> : null}

        <Text style={styles.label}>Email</Text>
        <TextInput
          placeholder="customer@email.com"
          keyboardType="email-address"
          autoCapitalize="none"
          value={values.email}
          onChangeText={(text) => updateField('email', text)}
          style={styles.input}
        />
        {errors.email ? <Text style={styles.error}>{errors.email}</Text> : null}

        <Text style={styles.label}>Notes</Text>
        <TextInput
          placeholder="Notes for next contact"
          multiline
          numberOfLines={4}
          value={values.notes}
          onChangeText={(text) => updateField('notes', text)}
          style={[styles.input, styles.notesInput]}
        />

        <Text style={styles.label}>Reminder</Text>
        <Text style={styles.reminderText}>
          {values.reminderAt ? new Date(values.reminderAt).toLocaleString() : 'No reminder set'}
        </Text>
        {errors.reminderAt ? <Text style={styles.error}>{errors.reminderAt}</Text> : null}
        <Button title="Set Reminder Date/Time" onPress={() => setShowDatePicker(true)} variant="secondary" />
        <Button
          title="Clear Reminder"
          onPress={() => updateField('reminderAt', null)}
          variant="danger"
          disabled={!values.reminderAt}
        />

        {showDatePicker ? (
          <DateTimePicker
            value={parsedReminderDate}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={handleDateChange}
          />
        ) : null}

        {showTimePicker ? (
          <DateTimePicker
            value={parsedReminderDate}
            mode="time"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={handleTimeChange}
          />
        ) : null}

        <Button title={submitLabel} onPress={handleSubmit} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
  },
  container: {
    padding: 16,
    gap: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
    color: '#0F172A',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginTop: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
  },
  notesInput: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  wrapRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  choiceChip: {
    borderWidth: 1,
    borderColor: '#94A3B8',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  choiceChipSelected: {
    backgroundColor: '#0F766E',
    borderColor: '#0F766E',
  },
  choiceText: {
    color: '#334155',
    fontWeight: '600',
  },
  choiceTextSelected: {
    color: '#FFFFFF',
  },
  reminderText: {
    color: '#475569',
    marginBottom: 4,
  },
  error: {
    color: '#B91C1C',
    fontSize: 12,
    marginTop: -2,
  },
});

import React, { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { router } from 'expo-router';

import ActionButton from '@/components/ActionButton';
import { useAnnouncementContext } from '@/context/AnnouncementContext';

type FormErrors = {
  title?: string;
  description?: string;
};

export default function SubmitAnnouncementScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState('');
  const { submittedCount, recordSubmission } = useAnnouncementContext();

  useEffect(() => {
    console.log('Announcement form mounted');
    return () => {
      console.log('Announcement form unmounted');
    };
  }, []);

  function validate() {
    const nextErrors: FormErrors = {};

    if (!title.trim()) {
      nextErrors.title = 'Enter an announcement title.';
    }

    if (!description.trim()) {
      nextErrors.description = 'Enter a description.';
    } else if (description.trim().length < 10) {
      nextErrors.description = 'Use at least 10 characters.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit() {
    if (!validate()) {
      setMessage('Please correct the highlighted fields.');
      return;
    }

    recordSubmission();
    setMessage('Announcement draft submitted successfully.');
  }

  function handleReset() {
    setTitle('');
    setDescription('');
    setErrors({});
    setMessage('');
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Back to announcements"
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Text style={styles.backButtonText}>Back</Text>
          </Pressable>

          <Text style={styles.title}>Submit Announcement</Text>
          <Text style={styles.subtitle}>Create a campus announcement draft.</Text>

          <View style={styles.countCard}>
            <Text style={styles.countLabel}>Successful submissions</Text>
            <Text style={styles.countValue}>{submittedCount}</Text>
          </View>

          <Text style={styles.label}>Announcement title</Text>
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="e.g., Campus clean-up drive"
            accessibilityLabel="Announcement title"
            style={[styles.input, errors.title ? styles.inputError : null]}
            placeholderTextColor="#94A3B8"
          />
          {errors.title ? (
            <Text accessibilityRole="alert" style={styles.error}>
              {errors.title}
            </Text>
          ) : null}

          <Text style={styles.label}>Details</Text>
          <TextInput
            value={description}
            onChangeText={setDescription}
            placeholder="Describe the event and who should attend"
            accessibilityLabel="Announcement details"
            multiline
            textAlignVertical="top"
            style={[styles.input, styles.detailsInput, errors.description ? styles.inputError : null]}
            placeholderTextColor="#94A3B8"
          />
          {errors.description ? (
            <Text accessibilityRole="alert" style={styles.error}>
              {errors.description}
            </Text>
          ) : null}

          <ActionButton
            label="Submit announcement"
            onPress={handleSubmit}
            accessibilityLabel="Submit announcement"
          />

          <ActionButton
            label="Reset"
            onPress={handleReset}
            accessibilityLabel="Reset announcement form"
            style={styles.resetButton}
          />

          {message ? (
            <Text accessibilityRole="status" style={styles.message}>
              {message}
            </Text>
          ) : null}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F4F7FB',
  },
  container: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 18,
  },
  card: {
    width: '100%',
    maxWidth: 500,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#DCE3EC',
    padding: 18,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingRight: 12,
  },
  backButtonText: {
    color: '#2563EB',
    fontSize: 14,
    fontWeight: '700',
  },
  title: {
    color: '#111827',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 6,
  },
  subtitle: {
    color: '#526070',
    fontSize: 14,
    marginBottom: 16,
  },
  countCard: {
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#BFDBFE',
    padding: 12,
    marginBottom: 18,
  },
  countLabel: {
    color: '#1E3A8A',
    fontSize: 13,
  },
  countValue: {
    color: '#1D4ED8',
    fontSize: 24,
    fontWeight: '800',
  },
  label: {
    color: '#334155',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8,
  },
  input: {
    width: '100%',
    minHeight: 48,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#FFFFFF',
    color: '#111827',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  detailsInput: {
    minHeight: 120,
  },
  inputError: {
    borderColor: '#DC2626',
  },
  error: {
    color: '#B91C1C',
    fontSize: 13,
    marginTop: 6,
    marginBottom: 14,
  },
  resetButton: {
    marginTop: 12,
    backgroundColor: '#64748B',
  },
  message: {
    color: '#166534',
    backgroundColor: '#DCFCE7',
    borderRadius: 10,
    textAlign: 'center',
    padding: 12,
    marginTop: 16,
  },
});

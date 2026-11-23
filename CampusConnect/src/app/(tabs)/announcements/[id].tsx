import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { announcements } from '../../../data/announcements';

export default function AnnouncementDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const routeId = Array.isArray(id) ? id[0] : id;
  const announcement = typeof routeId === 'string'
    ? announcements.find((item) => item.id === routeId)
    : undefined;

  if (!announcement) {
    return (
      <View style={styles.centered}>
        <Text style={styles.notFound}>Announcement not found.</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Text style={styles.backButtonText}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.category}>{announcement.category}</Text>
        <Text style={styles.title}>{announcement.title}</Text>
        <Text style={styles.description}>{announcement.description}</Text>
        <Text style={styles.status}>
          Status: {announcement.read ? 'Read' : 'Unread'}
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Text style={styles.backButtonText}>Back</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F4F7FB',
    alignItems: 'center',
    padding: 18,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F4F7FB',
    padding: 24,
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
  category: {
    color: '#526070',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  title: {
    color: '#111827',
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 12,
  },
  description: {
    color: '#334155',
    fontSize: 16,
    lineHeight: 24,
  },
  status: {
    color: '#526070',
    marginTop: 16,
    fontWeight: '600',
  },
  notFound: {
    color: '#111827',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  backButton: {
    backgroundColor: '#2563EB',
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 18,
    paddingVertical: 12,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});

import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

export default function ProfileScreen() {
  return (
    <ScrollView
      contentContainerStyle={styles.container}
    >
      <View style={styles.card}>
        <Text style={styles.title}>Student Profile</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Name</Text>
          <Text style={styles.value}>Student name placeholder</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Student ID</Text>
          <Text style={styles.value}>Not provided</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Course</Text>
          <Text style={styles.value}>Not provided</Text>
        </View>

        <View style={styles.settingsSection}>
          <Text style={styles.settingsTitle}>Settings</Text>
          <Text style={styles.settingsDescription}>
            Profile and app settings will be available in a future module.
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Text style={styles.backButtonText}>Back to Previous Screen</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    backgroundColor: '#F4F7FB',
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
  title: {
    color: '#111827',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 20,
  },
  row: {
    marginBottom: 12,
  },
  label: {
    color: '#526070',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  value: {
    color: '#111827',
    fontSize: 16,
    marginTop: 4,
  },
  settingsSection: {
    borderTopWidth: 1,
    borderTopColor: '#DCE3EC',
    marginTop: 8,
    paddingTop: 18,
  },
  settingsTitle: {
    color: '#111827',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 6,
  },
  settingsDescription: {
    color: '#526070',
    fontSize: 14,
    lineHeight: 20,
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

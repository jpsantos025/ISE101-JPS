import { router } from 'expo-router';
import { StyleSheet, ScrollView, Text, View } from 'react-native';

import AnnouncementPanel from '@/components/AnnouncementPanel';
import ActionButton from '@/components/ActionButton';
import { useAnnouncementContext } from '@/context/AnnouncementContext';

export default function AnnouncementsScreen() {
  const { submittedCount } = useAnnouncementContext();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.actions}>
        <Text style={styles.count}>Submitted drafts: {submittedCount}</Text>
        <ActionButton
          label="Submit Announcement"
          onPress={() => router.push('/announcements/submit')}
          accessibilityLabel="Open announcement submission form"
        />
        <ActionButton
          label="View Remote Announcements"
          onPress={() => router.push('/announcements/remote')}
          accessibilityLabel="Open remote announcements"
          style={styles.remoteButton}
        />
      </View>
      <AnnouncementPanel />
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
  actions: {
    width: '100%',
    maxWidth: 500,
    marginBottom: 16,
  },
  count: {
    color: '#334155',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 10,
  },
  remoteButton: {
    marginTop: 12,
  },
});

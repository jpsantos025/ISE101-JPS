import { StyleSheet, ScrollView } from 'react-native';

import AnnouncementPanel from '@/components/AnnouncementPanel';

export default function AnnouncementsScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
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
});

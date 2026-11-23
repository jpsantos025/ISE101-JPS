import { useEffect } from 'react';
import * as WebBrowser from 'expo-web-browser';
import { router, type Href } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function DocsScreen() {
  useEffect(() => {
    void WebBrowser.openBrowserAsync('https://docs.expo.dev').finally(() => {
      router.replace('/' as Href);
    });
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Opening Docs...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F4F7FB',
  },
  text: {
    color: '#526070',
  },
});

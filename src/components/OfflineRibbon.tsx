import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { useNetwork } from '../context/NetworkContext';
import { SafeAreaView } from 'react-native-safe-area-context';
const OfflineRibbon = () => {
  const { isConnected } = useNetwork();

  if (isConnected !== false) {
    return null;
  }

  return (
    <View style={styles.container}>
      <SafeAreaView>
        <View style={styles.ribbon}>
          <Text style={styles.text}>No internet connection</Text>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#000000',
    width: '100%',
    zIndex: 9999,
    position: 'absolute',
    top: 0,
  },
  ribbon: {
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: Platform.OS === 'android' ? 0 : 0, // Adjust if needed for SafeArea
  },
  text: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default OfflineRibbon;

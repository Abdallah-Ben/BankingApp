import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import SpentCard from './SpentCard';
import LimitCard from './LimitCard';

const AnalyticsSection = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionHeader}>Analytics</Text>
      <View style={styles.row}>
        <SpentCard />
        <LimitCard />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#F5F6FA',
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8F9BB3',
    marginBottom: 15,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export default AnalyticsSection;

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import AnalyticsCard from './AnalyticsCard';

const LimitCard = () => {
  return (
    <AnalyticsCard title="Left to spend">
      <View style={styles.textWrapper}>
        <View style={styles.limitRow}>
          <Text style={styles.mainValue}>£1,676</Text>
          <Text style={styles.subValue}> / £4,000</Text>
        </View>
        <Text style={styles.daysLeft}>12 days left</Text>
      </View>

      <View style={styles.progressContainer}>
        <View style={styles.progressBarBackground}>
          <View style={[styles.progressBarFill, { width: '42%' }]} />
        </View>
      </View>
    </AnalyticsCard>
  );
};

const styles = StyleSheet.create({
  textWrapper: {
    marginBottom: 10,
  },
  mainValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  limitRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  subValue: {
    fontSize: 13,
    color: '#8F9BB3',
    fontWeight: '500',
  },
  daysLeft: {
    fontSize: 13,
    color: '#8F9BB3',
    marginTop: 2,
  },
  progressContainer: {
    height: 40,
    justifyContent: 'flex-end',
    paddingBottom: 5,
  },
  progressBarBackground: {
    height: 6,
    backgroundColor: '#F0F2F5',
    borderRadius: 3,
    width: '100%',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#007AFF',
    borderRadius: 3,
  },
});

export default LimitCard;

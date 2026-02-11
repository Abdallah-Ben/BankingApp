import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';
import AnalyticsCard, { ANALYTICS_CARD_WIDTH } from './AnalyticsCard';

const SpentCard = () => {
  const barData = [
    { value: 15, frontColor: '#F0F2F5' },
    { value: 18, frontColor: '#F0F2F5' },
    { value: 25, frontColor: '#007AFF' },
    { value: 40, frontColor: '#007AFF' },
    { value: 20, frontColor: '#F0F2F5' },
    { value: 18, frontColor: '#F0F2F5' },
    { value: 15, frontColor: '#F0F2F5' },
  ];

  return (
    <AnalyticsCard title="Spent this week">
      <View style={styles.textWrapper}>
        <Text style={styles.mainValue}>£248</Text>
        <Text style={styles.trendText}>▲ £20</Text>
      </View>

      <View style={styles.chartWrapper}>
        <BarChart
          data={barData}
          width={ANALYTICS_CARD_WIDTH - 32}
          height={40}
          barWidth={6}
          spacing={8}
          barBorderRadius={3}
          hideRules={true}
          hideYAxisText={true}
          hideAxesAndRules={true}
          yAxisThickness={0}
          xAxisThickness={0}
          disablePress={true}
          initialSpacing={0}
          noOfSections={1}
        />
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
  trendText: {
    fontSize: 13,
    color: '#FF4081',
    fontWeight: '600',
  },
  chartWrapper: {
    height: 40,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
});

export default SpentCard;

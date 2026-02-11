import React from 'react';
import { View, Text, StyleSheet, Dimensions, ViewStyle } from 'react-native';

const { width } = Dimensions.get('window');
export const ANALYTICS_CARD_WIDTH = (width - 40 - 15) / 2;

interface AnalyticsCardProps {
  title: string;
  children: React.ReactNode;
  style?: ViewStyle;
}

const AnalyticsCard: React.FC<AnalyticsCardProps> = ({ title, children, style }) => {
  return (
    <View style={[styles.cardContainer, style]}>
      <Text style={styles.cardTitle}>{title}</Text>
      <View style={styles.cardContent}>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    width: ANALYTICS_CARD_WIDTH,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    height: 150,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 13,
    color: '#8F9BB3',
    fontWeight: '500',
    marginBottom: 8,
  },
  cardContent: {
    flex: 1,
    justifyContent: 'space-between',
  },
});

export default AnalyticsCard;

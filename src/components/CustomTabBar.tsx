import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StyleProp,
  ViewStyle,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

interface CustomTabBarProps {
  tabs?: string[];
  activeTab?: string;
  onTabPress?: (tab: string) => void;
  onMorePress?: () => void;
  style?: StyleProp<ViewStyle>;
}

const CustomTabBar: React.FC<CustomTabBarProps> = ({
  tabs = [],
  activeTab,
  onTabPress,
  onMorePress,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {tabs.map((tab, index) => {
          const isActive = activeTab === tab;

          return (
            <TouchableOpacity
              key={index}
              onPress={() => onTabPress?.(tab)}
              style={[styles.tabItem, isActive && styles.activeTabItem]}
              activeOpacity={0.7}
            >
              <Text style={[styles.tabText, isActive && styles.activeTabText]}>
                {tab}
              </Text>
            </TouchableOpacity>
          );
        })}

        {/* The "More" (...) Icon at the end */}
        <TouchableOpacity
          onPress={onMorePress}
          style={styles.moreButton}
          activeOpacity={0.6}
        >
          <Icon name="more-horizontal" size={24} color="#8F9BB3" />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F5F6FA', // Matches the dashboard background
    paddingVertical: 10,
  },
  scrollContent: {
    paddingHorizontal: 20, // Left/Right spacing for the whole list
    alignItems: 'center',
  },
  tabItem: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20, // Gives the pill shape
    marginRight: 10, // Space between tabs
    backgroundColor: 'transparent',
  },
  activeTabItem: {
    backgroundColor: '#FFFFFF',
    // iOS Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    // Android Shadow
    elevation: 3,
  },
  tabText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#8F9BB3', // Grey for inactive
  },
  activeTabText: {
    color: '#1A1A1A', // Dark/Black for active
    fontWeight: '700',
  },
  moreButton: {
    padding: 8,
    marginLeft: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default CustomTabBar;

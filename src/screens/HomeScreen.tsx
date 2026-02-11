import React, { useState } from 'react';
import { StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import DashboardHeader from '../components/DashboardHeader';
import CustomTabBar from '../components/CustomTabBar';
import BalanceCard from '../components/BalanceCard';
import AnalyticsSection from '../components/AnalyticsSection';

const HomeScreen = () => {
  const tabs = ['Main', 'Cards', 'Savings', 'Investments'];
  const [activeTab, setActiveTab] = useState('Main');

  return (
    <SafeAreaView style={styles.safeArea}>
      <DashboardHeader
        hasNotification={true}
        onAvatarPress={() => console.log('Avatar pressed')}
        onTrendPress={() => console.log('Trend pressed')}
        onStatsPress={() => console.log('Stats pressed')}
        onBellPress={() => console.log('Bell pressed')}
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <CustomTabBar
          tabs={tabs}
          activeTab={activeTab}
          onTabPress={setActiveTab}
          onMorePress={() => console.log('More pressed')}
          style={styles.tabBar}
        />

        <BalanceCard
          style={styles.balanceCard}
          onAddMoney={() => console.log('Add money pressed')}
          onSend={() => console.log('Send pressed')}
          onMore={() => console.log('More card pressed')}
          onSeeAll={() => console.log('See all pressed')}
        />

        <AnalyticsSection />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  tabBar: {
    marginBottom: 20,
  },
  balanceCard: {
    marginBottom: 24,
  },
});

export default HomeScreen;

import React, { useState } from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import DashboardHeader from '../components/DashboardHeader';
import CustomTabBar from '../components/CustomTabBar';
import BalanceCard from '../components/BalanceCard';
import AnalyticsSection from '../components/AnalyticsSection';
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeScreen = () => {
  const tabs = ['Accounts', 'Cards', 'Pocket', 'Linked'];
  const [activeTab, setActiveTab] = useState('Accounts');

  return (
    <SafeAreaView style={styles.safeArea}>
      <DashboardHeader
        avatarSource={require('../../assets/RandomPerson.jpg')}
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

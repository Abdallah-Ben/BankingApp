import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import DashboardHeader from '../components/DashboardHeader';
import CustomTabBar from '../components/CustomTabBar';
import BalanceCard from '../components/BalanceCard';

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

        <View style={styles.contentContainer}>
          <Text style={styles.text}>Welcome to BankingV3 Home</Text>
        </View>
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
  contentContainer: {
    paddingHorizontal: 20,
    alignItems: 'center',
    paddingBottom: 40,
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default HomeScreen;

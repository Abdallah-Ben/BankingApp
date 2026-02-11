import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ImageSourcePropType,
  ViewStyle,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

interface TransactionItemProps {
  icon: ImageSourcePropType;
  title: string;
  time: string;
  amount: string;
  iconBackgroundColor?: string;
  iconColor?: string;
}

const TransactionItem: React.FC<TransactionItemProps> = ({
  icon,
  title,
  time,
  amount,
  iconBackgroundColor,
}) => (
  <TouchableOpacity style={styles.transactionRow} activeOpacity={0.7}>
    <View style={styles.transLeft}>
      <View
        style={[
          styles.logoContainer,
          { backgroundColor: iconBackgroundColor || '#F0F0F0' },
        ]}
      >
        <Image source={icon} style={styles.logoImage} resizeMode="contain" />
      </View>
      <View>
        <Text style={styles.transTitle}>{title}</Text>
        <Text style={styles.transTime}>{time}</Text>
      </View>
    </View>
    <Text style={styles.transAmount}>{amount}</Text>
  </TouchableOpacity>
);

interface BalanceCardProps {
  balance?: string;
  currencyName?: string;
  flagIcon?: ImageSourcePropType;
  onAddMoney?: () => void;
  onSend?: () => void;
  onMore?: () => void;
  onSeeAll?: () => void;
  style?: ViewStyle;
}

const BalanceCard: React.FC<BalanceCardProps> = ({
  balance = '6,158',
  currencyName = 'British Pound',
  flagIcon,
  onAddMoney,
  onSend,
  onMore,
  onSeeAll,
  style,
}) => {
  return (
    <View style={[styles.card, style]}>
      {/* 1. TOP SECTION: Balance & Flag */}
      <View style={styles.topRow}>
        <View>
          <TouchableOpacity style={styles.balanceWrapper} activeOpacity={0.7}>
            <Text style={styles.currencySymbol}>£</Text>
            <Text style={styles.balanceText}>{balance}</Text>
            <Icon
              name="chevron-down"
              size={24}
              color="#1A1A1A"
              style={styles.chevron}
            />
          </TouchableOpacity>
          <Text style={styles.currencyName}>{currencyName}</Text>
        </View>

        <Image
          source={flagIcon || { uri: 'https://flagcdn.com/w80/gb.png' }}
          style={styles.flagIcon}
        />
      </View>

      {/* 2. ACTION BUTTONS */}
      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.actionBtn} onPress={onAddMoney}>
          <Icon name="plus" size={18} color="#007AFF" style={styles.btnIcon} />
          <Text style={styles.btnText}>Add money</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn} onPress={onSend}>
          <Icon
            name="arrow-right"
            size={18}
            color="#007AFF"
            style={styles.btnIcon}
          />
          <Text style={styles.btnText}>Send</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.moreBtn} onPress={onMore}>
          <Icon name="more-horizontal" size={20} color="#007AFF" />
        </TouchableOpacity>
      </View>

      {/* 3. TRANSACTIONS HEADER */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Transactions</Text>
        <TouchableOpacity onPress={onSeeAll}>
          <Text style={styles.seeAllText}>See all</Text>
        </TouchableOpacity>
      </View>

      {/* 4. SINGLE TRANSACTION ITEM (Reusable Example) */}
      <TransactionItem
        icon={{
          uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Airbnb_Logo_B%C3%A9lo.svg/1200px-Airbnb_Logo_B%C3%A9lo.svg.png',
        }}
        title="Airbnb"
        time="12:10"
        amount="- £99"
        iconBackgroundColor="#FF5A5F15" // Light red tint
        iconColor="#FF5A5F" // Airbnb Red
      />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    marginHorizontal: 20,
    // Shadow for depth
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
  },
  // --- Top Row ---
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  balanceWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currencySymbol: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  balanceText: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1A1A1A',
    marginRight: 8,
  },
  chevron: {
    marginTop: 4,
  },
  currencyName: {
    fontSize: 14,
    color: '#8F9BB3',
    fontWeight: '500',
    marginTop: 4,
  },
  flagIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  // --- Action Buttons ---
  actionRow: {
    flexDirection: 'row',
    marginBottom: 32,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EBF5FF',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 14,
    marginRight: 12,
  },
  moreBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#EBF5FF',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 14,
  },
  btnIcon: {
    marginRight: 6,
  },
  btnText: {
    color: '#007AFF',
    fontWeight: '600',
    fontSize: 14,
  },
  // --- Section Header ---
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8F9BB3',
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
  },
  // --- Transaction Item ---
  transactionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  transLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  logoImage: {
    width: 24,
    height: 24,
  },
  transTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  transTime: {
    fontSize: 13,
    color: '#8F9BB3',
  },
  transAmount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
});

export default BalanceCard;

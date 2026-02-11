import React from 'react';
import {
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
  ImageSourcePropType,
  ViewStyle,
} from 'react-native';
// Make sure to install: npm install react-native-vector-icons
import MaterialIcon from 'react-native-vector-icons/MaterialCommunityIcons';

interface DashboardHeaderProps {
  avatarSource?: ImageSourcePropType;
  hasNotification?: boolean;
  onAvatarPress?: () => void;
  onTrendPress?: () => void;
  onStatsPress?: () => void;
  onBellPress?: () => void;
  style?: ViewStyle | ViewStyle[];
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  avatarSource,
  hasNotification = false,
  onAvatarPress,
  onTrendPress,
  onStatsPress,
  onBellPress,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      {/* LEFT SECTION: Avatar */}
      <TouchableOpacity 
        onPress={onAvatarPress} 
        activeOpacity={0.7} 
        style={styles.avatarContainer}
      >
        {avatarSource ? (
          <Image source={avatarSource} style={styles.avatarImage} />
        ) : (
          /* Placeholder for empty profile image */
          <View style={styles.placeholderAvatar}>
             <MaterialIcon name="account" size={26} color="#A0A0A0" />
          </View>
        )}

        {/* Notification Dot */}
        {hasNotification && <View style={styles.notificationDot} />}
      </TouchableOpacity>

      {/* RIGHT SECTION: Action Icons */}
      <View style={styles.iconContainer}>
        <TouchableOpacity onPress={onTrendPress} style={styles.iconButton}>
          <MaterialIcon name="trending-up" size={26} color="#000000" />
        </TouchableOpacity>

        <TouchableOpacity onPress={onStatsPress} style={styles.iconButton}>
          <MaterialIcon name="chart-bar" size={26} color="#000000" />
        </TouchableOpacity>

        <TouchableOpacity onPress={onBellPress} style={styles.iconButton}>
          <MaterialIcon name="bell" size={26} color="#000000" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#F5F6FA', // Matches the light grey background
    width: '100%',
  },
  // --- Avatar Styles ---
  avatarContainer: {
    position: 'relative', 
  },
  avatarImage: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#E0E0E0',
  },
  placeholderAvatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationDot: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#FF4081', // Pink color
    borderWidth: 2,
    borderColor: '#F5F6FA', // Creates the "cutout" effect
    zIndex: 10,
  },
  // --- Icon Styles ---
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    marginLeft: 24, // Spacing between icons
    padding: 4, 
  },
});

export default DashboardHeader;

import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ROUTES } from '../../../navigation/navigationConfig';
import { EARNINGS_COLORS } from '../../earnings/services/earningsService';
import { PROFILE_MOCK } from '../services/profileService';

const MENU_ITEMS = [
  {
    key: 'personal',
    title: 'Personal Information',
    route: 'PersonalDetails',
    crop: { left: 32, top: 146 },
  },
  {
    key: 'earnings',
    title: 'Earnings',
    route: ROUTES.EARNINGS,
    icon: require('../../../assets/icons/local_atm.png'),
  },
  {
    key: 'payment',
    title: 'Payment History',
    route: 'PaymentHistory',
    icon: require('../../../assets/icons/account_balance_wallet.png'),
  },
  {
    key: 'delivery',
    title: 'Delivery History',
    route: ROUTES.DELIVERY_HISTORY,
    icon: require('../../../assets/icons/moped.png'),
  },
  {
    key: 'identity',
    title: 'Identity & Documentation',
    route: 'PersonalDetails',
    icon: require('../../../assets/icons/id-info.jpg'),
  },
  {
    key: 'vehicle',
    title: 'Vehicle Details',
    route: 'VehicleDetails',
    icon: require('../../../assets/icons/directions_car.png'),
  },
  {
    key: 'bank',
    title: 'Bank Accounts',
    route: 'BankAccount',
    crop: { left: 32, top: 482 },
  },
  {
    key: 'support',
    title: 'Support & FAQ',
    route: ROUTES.SUPPORT,
    crop: { left: 32, top: 538 },
  },
];

const ReferenceMenuIcon = ({ crop }) => {
  const { width } = useWindowDimensions();
  const scale = width / 430;

  return (
    <View
      style={[
        styles.referenceIconCrop,
        { width: 24 * scale, height: 24 * scale },
      ]}
    >
      <Image
        source={require('../../../assets/images/profile-menu-reference.png')}
        style={[
          styles.referenceIconImage,
          {
            width: 430 * scale,
            height: 595 * scale,
            left: -crop.left * scale,
            top: -crop.top * scale,
          },
        ]}
        resizeMode="stretch"
        pointerEvents="none"
      />
    </View>
  );
};

const MenuIcon = ({ item }) => (
  <View style={styles.menuIconBox}>
    {item.icon ? (
      <Image
        source={item.icon}
        style={styles.menuIconImage}
        resizeMode="contain"
        pointerEvents="none"
      />
    ) : (
      <ReferenceMenuIcon crop={item.crop} />
    )}
  </View>
);

const ProfileScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor={EARNINGS_COLORS.bg} />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
          activeOpacity={0.75}
        >
          <View style={styles.backChevron} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Rider Info Card */}
        <View style={styles.riderCard}>
          <View style={styles.avatarCircle}>
            <Image
              source={require('../../../assets/images/profile-avatar.png')}
              style={styles.avatarImage}
              resizeMode="cover"
            />
          </View>

          <View style={styles.riderInfo}>
            <Text style={styles.riderName}>{PROFILE_MOCK.riderName}</Text>
            <Text style={styles.partnerId}>{PROFILE_MOCK.partnerId}</Text>
            <View style={styles.activeBadge}>
              <Text style={styles.activeText}>{PROFILE_MOCK.status}</Text>
            </View>
          </View>

          <View style={styles.ratingBadge}>
            <Text style={styles.ratingText}>{PROFILE_MOCK.rating}</Text>
            <Text style={styles.starText}>★</Text>
          </View>
        </View>

        {/* Menu Card */}
        <View style={styles.menuCard}>
          {MENU_ITEMS.map((item, idx) => (
            <TouchableOpacity
              key={item.key}
              style={[
                styles.menuRow,
                idx < MENU_ITEMS.length - 1 && styles.menuRowBorder,
              ]}
              onPress={() => navigation.navigate(item.route)}
              activeOpacity={0.75}
            >
              <View style={styles.menuLeft}>
                <MenuIcon item={item} />
                <Text style={styles.menuTitle}>{item.title}</Text>
              </View>
              <View style={styles.rightChevron} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Sign Out Button */}
        <TouchableOpacity
          style={styles.signOutBtn}
          onPress={() => navigation.navigate(ROUTES.DASHBOARD)}
          activeOpacity={0.85}
        >
          <Image
            source={require('../../../assets/icons/move_item.png')}
            style={styles.signOutIcon}
            resizeMode="contain"
          />
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: EARNINGS_COLORS.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backBtn: {
    padding: 6,
    marginRight: 8,
  },
  backChevron: {
    width: 10,
    height: 10,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: EARNINGS_COLORS.textPrimary,
    transform: [{ rotate: '45deg' }],
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: EARNINGS_COLORS.textPrimary,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  riderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: EARNINGS_COLORS.white,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: EARNINGS_COLORS.border,
    marginBottom: 16,
  },
  avatarCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  riderInfo: {
    flex: 1,
    marginLeft: 14,
  },
  riderName: {
    fontSize: 16,
    fontWeight: '700',
    color: EARNINGS_COLORS.textPrimary,
  },
  partnerId: {
    fontSize: 12.5,
    color: EARNINGS_COLORS.textSecondary,
    marginTop: 2,
    marginBottom: 6,
  },
  activeBadge: {
    alignSelf: 'flex-start',
    backgroundColor: EARNINGS_COLORS.paidBg,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 6,
  },
  activeText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: EARNINGS_COLORS.paidText,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: EARNINGS_COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  ratingText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: EARNINGS_COLORS.textPrimary,
    marginRight: 3,
  },
  starText: {
    fontSize: 12,
    color: '#F59E0B',
  },
  menuCard: {
    backgroundColor: EARNINGS_COLORS.white,
    borderRadius: 16,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: EARNINGS_COLORS.border,
    marginBottom: 22,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
  },
  menuRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIconBox: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  menuIconImage: {
    width: 24,
    height: 24,
  },
  referenceIconCrop: {
    overflow: 'hidden',
  },
  referenceIconImage: {
    position: 'absolute',
  },
  menuTitle: {
    fontSize: 14.5,
    fontWeight: '500',
    color: EARNINGS_COLORS.textPrimary,
  },
  rightChevron: {
    width: 8,
    height: 8,
    borderTopWidth: 1.8,
    borderRightWidth: 1.8,
    borderColor: EARNINGS_COLORS.textSecondary,
    transform: [{ rotate: '45deg' }],
  },
  signOutBtn: {
    height: 50,
    borderRadius: 12,
    backgroundColor: EARNINGS_COLORS.coral,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  signOutIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  signOutText: {
    fontSize: 15,
    fontWeight: '600',
    color: EARNINGS_COLORS.white,
  },
});

export default ProfileScreen;

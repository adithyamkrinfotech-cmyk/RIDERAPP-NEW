import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EARNINGS_COLORS } from '../../earnings/services/earningsService';
import {
  PROFILE_MOCK,
  updatePersonalDetails,
} from '../services/profileService';

const FieldLabel = ({ label }) => (
  <Text style={styles.label}>
    {label} <Text style={styles.required}>*</Text>
  </Text>
);

const PersonalDetailsScreen = ({ navigation }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [dob, setDob] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [showCities, setShowCities] = useState(false);
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [savedBanner, setSavedBanner] = useState('');

  const handleUpdate = async () => {
    await updatePersonalDetails({
      firstName,
      lastName,
      dob,
      email,
      phone,
      city,
      address,
    });
    setSavedBanner('Personal information updated.');
  };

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
        <Text style={styles.headerTitle}>Personal Information</Text>
      </View>

      <KeyboardAvoidingView
        style={styles.flexOne}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.flexOne}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.formCard}>
            {/* Profile Avatar with Edit Indicator */}
            <View style={styles.avatarWrap}>
              <View style={styles.avatarCircle}>
                <Image
                  source={require('../../../assets/images/profile-avatar.png')}
                  style={styles.avatarImage}
                  resizeMode="cover"
                />
              </View>
              <View style={styles.editBadge}>
                <View style={styles.editPen} />
              </View>
            </View>

            <FieldLabel label="First Name" />
            <TextInput
              style={styles.input}
              value={firstName}
              onChangeText={setFirstName}
              placeholder="Enter first name here"
              placeholderTextColor="#9CA3AF"
            />

            <FieldLabel label="Last Name" />
            <TextInput
              style={styles.input}
              value={lastName}
              onChangeText={setLastName}
              placeholder="Enter last name here"
              placeholderTextColor="#9CA3AF"
            />

            <FieldLabel label="Date of Birth" />
            <View style={styles.inputWithIcon}>
              <TextInput
                style={styles.flexInput}
                value={dob}
                onChangeText={setDob}
                placeholder="dd-mm-yyyy"
                placeholderTextColor="#9CA3AF"
              />
              <View style={styles.calIcon}>
                <View style={styles.calTop} />
              </View>
            </View>

            <FieldLabel label="Email ID" />
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="Enter Email ID"
              placeholderTextColor="#9CA3AF"
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <FieldLabel label="Phone Number" />
            <View style={styles.inputWithIcon}>
              <Text style={styles.countryCode}>+91</Text>
              <View style={styles.codeDivider} />
              <TextInput
                style={styles.flexInput}
                value={phone}
                onChangeText={setPhone}
                placeholder="Enter phone number here"
                placeholderTextColor="#9CA3AF"
                keyboardType="phone-pad"
              />
              <TouchableOpacity
                onPress={() => setPhoneVerified(true)}
                activeOpacity={0.75}
              >
                <Text
                  style={[
                    styles.verifyText,
                    phoneVerified && styles.verifiedActive,
                  ]}
                >
                  {phoneVerified ? 'Verified' : 'Verify'}
                </Text>
              </TouchableOpacity>
            </View>

            <FieldLabel label="City" />
            <TouchableOpacity
              style={styles.inputWithIcon}
              onPress={() => setShowCities(prev => !prev)}
              activeOpacity={0.8}
            >
              <Text
                style={[styles.dropdownText, !city && styles.placeholderText]}
              >
                {city || 'Select City'}
              </Text>
              <View style={styles.downChevron} />
            </TouchableOpacity>

            {showCities ? (
              <View style={styles.cityDropdown}>
                {PROFILE_MOCK.cities.map(c => (
                  <TouchableOpacity
                    key={c}
                    style={styles.cityOption}
                    onPress={() => {
                      setCity(c);
                      setShowCities(false);
                    }}
                  >
                    <Text style={styles.cityOptionText}>{c}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            ) : null}

            <FieldLabel label="Address" />
            <TextInput
              style={styles.input}
              value={address}
              onChangeText={setAddress}
              placeholder="Enter complete address"
              placeholderTextColor="#9CA3AF"
            />

            {savedBanner ? (
              <Text style={styles.savedBanner}>{savedBanner}</Text>
            ) : null}

            <TouchableOpacity
              style={styles.updateBtn}
              onPress={handleUpdate}
              activeOpacity={0.85}
            >
              <Text style={styles.updateBtnText}>Update</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: EARNINGS_COLORS.bg,
  },
  flexOne: {
    flex: 1,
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
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  formCard: {
    backgroundColor: EARNINGS_COLORS.white,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: EARNINGS_COLORS.border,
  },
  avatarWrap: {
    alignSelf: 'center',
    marginBottom: 18,
    position: 'relative',
  },
  avatarCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  editBadge: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: EARNINGS_COLORS.coral,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: EARNINGS_COLORS.white,
  },
  editPen: {
    width: 8,
    height: 3,
    backgroundColor: EARNINGS_COLORS.white,
    transform: [{ rotate: '-45deg' }],
  },
  label: {
    fontSize: 13.5,
    fontWeight: '600',
    color: EARNINGS_COLORS.textPrimary,
    marginBottom: 6,
    marginTop: 10,
  },
  required: {
    color: EARNINGS_COLORS.coral,
  },
  input: {
    height: 46,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E4E8',
    paddingHorizontal: 14,
    fontSize: 14,
    color: EARNINGS_COLORS.textPrimary,
    backgroundColor: EARNINGS_COLORS.white,
  },
  inputWithIcon: {
    height: 46,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E2E4E8',
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: EARNINGS_COLORS.white,
  },
  flexInput: {
    flex: 1,
    fontSize: 14,
    color: EARNINGS_COLORS.textPrimary,
  },
  calIcon: {
    width: 16,
    height: 15,
    borderRadius: 2,
    borderWidth: 1.5,
    borderColor: EARNINGS_COLORS.textPrimary,
    overflow: 'hidden',
  },
  calTop: {
    height: 4,
    backgroundColor: EARNINGS_COLORS.textPrimary,
  },
  countryCode: {
    fontSize: 14,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  codeDivider: {
    width: 1,
    height: 20,
    backgroundColor: '#E2E4E8',
    marginHorizontal: 10,
  },
  verifyText: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#9CA3AF',
  },
  verifiedActive: {
    color: EARNINGS_COLORS.paidText,
    fontWeight: '600',
  },
  dropdownText: {
    flex: 1,
    fontSize: 14,
    color: EARNINGS_COLORS.textPrimary,
  },
  placeholderText: {
    color: '#6B7280',
  },
  downChevron: {
    width: 7,
    height: 7,
    borderRightWidth: 1.6,
    borderBottomWidth: 1.6,
    borderColor: EARNINGS_COLORS.textPrimary,
    transform: [{ rotate: '45deg' }, { translateY: -2 }],
  },
  cityDropdown: {
    marginTop: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: EARNINGS_COLORS.border,
    backgroundColor: EARNINGS_COLORS.white,
    overflow: 'hidden',
  },
  cityOption: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  cityOptionText: {
    fontSize: 14,
    color: EARNINGS_COLORS.textPrimary,
  },
  savedBanner: {
    marginTop: 12,
    fontSize: 13,
    fontWeight: '600',
    color: EARNINGS_COLORS.paidText,
    textAlign: 'center',
  },
  updateBtn: {
    height: 48,
    borderRadius: 12,
    backgroundColor: EARNINGS_COLORS.coral,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
  },
  updateBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: EARNINGS_COLORS.white,
  },
});

export default PersonalDetailsScreen;

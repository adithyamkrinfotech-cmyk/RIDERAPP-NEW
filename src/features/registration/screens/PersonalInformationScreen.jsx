import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import COLORS from '../../../constants/colors';
import StepProgress from '../components/StepProgress';
import DropdownField from '../components/DropdownField';
import CheckboxRow from '../components/CheckboxRow';
import OTPVerificationModal from '../components/OTPVerificationModal';

// PLACEHOLDER city list — replace with API data later
const CITIES = ['Bengaluru', 'Mumbai', 'Delhi', 'Hyderabad', 'Chennai'];

const PersonalInformationScreen = () => {
  const navigation = useNavigation();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [lastNameTouched, setLastNameTouched] = useState(false);
  const [dob, setDob] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isPhoneVerified, setIsPhoneVerified] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [photoFile, setPhotoFile] = useState(null);
  const [isAgreed, setIsAgreed] = useState(false);

  const showLastNameError = lastNameTouched && lastName.trim().length === 0;
  const isPhoneValid = phone.replace(/[^0-9]/g, '').length >= 10;

  const isFormValid =
    firstName.trim().length > 0 &&
    lastName.trim().length > 0 &&
    dob.trim().length > 0 &&
    email.trim().length > 0 &&
    isPhoneValid &&
    Boolean(city) &&
    address.trim().length > 0 &&
    Boolean(photoFile) &&
    isAgreed;

  const handleBrowsePhoto = () => {
    // TODO: Replace with react-native-image-picker once installed
    setPhotoFile('profile_photo.jpg');
  };

  const handleVerifyPhone = () => {
    if (!isPhoneValid) {
      return;
    }
    setShowOtpModal(true);
  };

  const handleProceed = () => {
    if (!lastName.trim()) {
      setLastNameTouched(true);
      return;
    }
    if (!isFormValid) {
      return;
    }
    navigation.navigate('VerificationHub', { completedStep: 'personalInfo' });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.peachBg} />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
            activeOpacity={0.7}
          >
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <StepProgress activeStep={1} />

          <View style={styles.card}>
            <Text style={styles.title}>Let’s Get Started</Text>
            <Text style={styles.subtitle}>
              Let’s start off by creating an account for you
            </Text>

            {/* First Name */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                First Name <Text style={styles.required}>*</Text>
              </Text>
              <TextInput
                style={styles.input}
                value={firstName}
                onChangeText={setFirstName}
                placeholder="Enter first name here"
                placeholderTextColor={COLORS.textMuted}
              />
            </View>

            {/* Last Name */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Last Name <Text style={styles.required}>*</Text>
              </Text>
              <TextInput
                style={[styles.input, showLastNameError && styles.inputError]}
                value={lastName}
                onChangeText={setLastName}
                onBlur={() => setLastNameTouched(true)}
                placeholder=""
                placeholderTextColor={COLORS.textMuted}
              />
              {showLastNameError && (
                <Text style={styles.errorText}>
                  Last Name Is Required To Proceed
                </Text>
              )}
            </View>

            {/* Date of Birth */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Date of Birth <Text style={styles.required}>*</Text>
              </Text>
              <View style={styles.inputWithIcon}>
                <TextInput
                  style={styles.flexInput}
                  value={dob}
                  onChangeText={setDob}
                  placeholder="dd-mm-yyyy"
                  placeholderTextColor={COLORS.textMuted}
                  keyboardType="numbers-and-punctuation"
                />
                <Text style={styles.calendarIcon}>📅</Text>
              </View>
            </View>

            {/* Email ID */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Email ID <Text style={styles.required}>*</Text>
              </Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="Enter Email ID"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            {/* Phone Number */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Phone Number <Text style={styles.required}>*</Text>
              </Text>
              <View style={styles.phoneRow}>
                <Text style={styles.countryCode}>+91</Text>
                <View style={styles.phoneDivider} />
                <TextInput
                  style={styles.flexInput}
                  value={phone}
                  onChangeText={(text) => {
                    setPhone(text);
                    setIsPhoneVerified(false);
                  }}
                  placeholder="Enter phone number here"
                  placeholderTextColor={COLORS.textMuted}
                  keyboardType="phone-pad"
                  maxLength={10}
                />
                <TouchableOpacity
                  onPress={handleVerifyPhone}
                  disabled={!isPhoneValid}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.verifyText,
                      isPhoneValid && styles.verifyTextActive,
                      isPhoneVerified && styles.verifiedText,
                    ]}
                  >
                    {isPhoneVerified ? 'Verified' : 'Verify'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* City */}
            <DropdownField
              label="City"
              placeholder="Select City"
              value={city}
              options={CITIES}
              onSelect={setCity}
            />

            {/* Address */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Address <Text style={styles.required}>*</Text>
              </Text>
              <TextInput
                style={styles.input}
                value={address}
                onChangeText={setAddress}
                placeholder="Enter complete address"
                placeholderTextColor={COLORS.textMuted}
              />
            </View>

            {/* Upload Photo */}
            <Text style={styles.label}>
              Upload your photo <Text style={styles.required}>*</Text>
            </Text>
            <TouchableOpacity
              style={styles.uploadBox}
              onPress={handleBrowsePhoto}
              activeOpacity={0.75}
            >
              <Text style={styles.uploadIcon}>🖼</Text>
              {photoFile ? (
                <Text style={styles.uploadedFileText}>
                  {photoFile} (Tap to replace)
                </Text>
              ) : (
                <Text style={styles.uploadText}>
                  Upload your media here.{' '}
                  <Text style={styles.browseText}>Browse</Text>
                </Text>
              )}
            </TouchableOpacity>

            {/* Terms Checkbox */}
            <CheckboxRow
              checked={isAgreed}
              onToggle={() => setIsAgreed((prev) => !prev)}
              text="By creating an account, you are agreeing with the Terms of Use and Privacy Policy."
            />

            {/* Proceed Button */}
            <TouchableOpacity
              style={[
                styles.proceedButton,
                isFormValid
                  ? styles.proceedButtonEnabled
                  : styles.proceedButtonDisabled,
              ]}
              onPress={handleProceed}
              activeOpacity={0.85}
            >
              <Text
                style={[
                  styles.proceedText,
                  isFormValid
                    ? styles.proceedTextEnabled
                    : styles.proceedTextDisabled,
                ]}
              >
                Proceed
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <OTPVerificationModal
        visible={showOtpModal}
        phoneNumber={`+91 ${phone}`}
        onClose={() => setShowOtpModal(false)}
        onEditPhoneNumber={() => setShowOtpModal(false)}
        onVerifySuccess={() => {
          setIsPhoneVerified(true);
          setShowOtpModal(false);
        }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.peachBg,
  },
  keyboardView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 4,
  },
  backButton: {
    width: 36,
    height: 36,
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 30,
    color: COLORS.black,
    lineHeight: 32,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingTop: 22,
    paddingBottom: 24,
    borderWidth: 1,
    borderColor: '#F2E6DF',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.black,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 14,
  },
  label: {
    fontSize: 13.5,
    fontWeight: '500',
    color: COLORS.textPrimary,
    marginBottom: 7,
  },
  required: {
    color: COLORS.primary,
  },
  input: {
    height: 46,
    borderWidth: 1,
    borderColor: '#D5D5D5',
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 14.5,
    color: COLORS.black,
    backgroundColor: COLORS.white,
  },
  inputError: {
    borderColor: '#D93025',
  },
  errorText: {
    fontSize: 12,
    color: '#D93025',
    marginTop: 5,
  },
  inputWithIcon: {
    height: 46,
    borderWidth: 1,
    borderColor: '#D5D5D5',
    borderRadius: 10,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
  },
  flexInput: {
    flex: 1,
    fontSize: 14.5,
    color: COLORS.black,
    paddingVertical: 0,
  },
  calendarIcon: {
    fontSize: 16,
  },
  phoneRow: {
    height: 46,
    borderWidth: 1,
    borderColor: '#D5D5D5',
    borderRadius: 10,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
  },
  countryCode: {
    fontSize: 14.5,
    color: COLORS.textMuted,
    fontWeight: '500',
  },
  phoneDivider: {
    width: 1,
    height: 20,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 10,
  },
  verifyText: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textMuted,
    marginLeft: 8,
  },
  verifyTextActive: {
    color: COLORS.primary,
  },
  verifiedText: {
    color: '#1E9E68',
  },
  uploadBox: {
    height: 92,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.primary,
    backgroundColor: '#FFF8F6',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    paddingHorizontal: 12,
    gap: 6,
  },
  uploadIcon: {
    fontSize: 20,
    color: COLORS.textSecondary,
  },
  uploadText: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  browseText: {
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  uploadedFileText: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.primary,
  },
  proceedButton: {
    height: 48,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  proceedButtonDisabled: {
    backgroundColor: '#EFEFF1',
  },
  proceedButtonEnabled: {
    backgroundColor: COLORS.primary,
  },
  proceedText: {
    fontSize: 15.5,
    fontWeight: '600',
  },
  proceedTextDisabled: {
    color: '#B5B5BA',
  },
  proceedTextEnabled: {
    color: COLORS.white,
  },
});

export default PersonalInformationScreen;

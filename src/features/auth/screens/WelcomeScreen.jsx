import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import COLORS from '../../../constants/colors';
import { ROUTES } from '../../../navigation/navigationConfig';

const appLogo = require('../../../assets/images/app-logo.png');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[0-9]{7,15}$/;

const isPhoneInput = (value) => {
  const cleaned = value.trim().replace(/[\s()-]/g, '');
  return /^[0-9+]+$/.test(cleaned) && cleaned.length > 0;
};

const isValidIdentifier = (value) => {
  const trimmed = value.trim();
  if (!trimmed) {
    return false;
  }
  return (
    EMAIL_REGEX.test(trimmed) ||
    PHONE_REGEX.test(trimmed.replace(/[\s()-]/g, ''))
  );
};

const WelcomeScreen = () => {
  const navigation = useNavigation();
  const [identifier, setIdentifier] = useState('');
  const [hasError, setHasError] = useState(false);

  const trimmed = identifier.trim();
  const isEmpty = trimmed.length === 0;
  const isContinueEnabled = !isEmpty;
  const showPhoneInfoBanner = !isEmpty && !hasError && isPhoneInput(trimmed);

  const handleChangeText = (text) => {
    setIdentifier(text);
    if (hasError) {
      setHasError(false);
    }
  };

  const handleContinue = () => {
    if (isEmpty) {
      return;
    }

    if (!isValidIdentifier(trimmed)) {
      setHasError(true);
      return;
    }

    setHasError(false);
    navigation.navigate(ROUTES.VERIFY_OTP, { identifier: trimmed });
  };

  const handleRegisterNow = () => {
    navigation.navigate('Registration');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.peachBg} />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.card}>
            <View style={styles.logoContainer}>
              <Image
                source={appLogo}
                style={styles.logo}
                resizeMode="contain"
              />
            </View>

            <Text style={styles.heading}>Welcome!</Text>
            <Text style={styles.subtitle}>
              Login and start exploring your location
            </Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Email ID / Phone Number <Text style={styles.required}>*</Text>
              </Text>
              <TextInput
                style={[styles.input, hasError && styles.inputError]}
                value={identifier}
                onChangeText={handleChangeText}
                placeholder="Enter Email or Phone Number"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />

              {showPhoneInfoBanner && (
                <View style={styles.infoBanner}>
                  <View style={styles.infoIconCircle}>
                    <Text style={styles.infoIconText}>i</Text>
                  </View>
                  <Text style={styles.infoBannerText}>
                    Enter registered Email ID / Phone Number
                  </Text>
                </View>
              )}

              {hasError && (
                <Text style={styles.errorText}>
                  {isPhoneInput(trimmed) ? 'Phone Number' : 'Email ID'} is not
                  recognised. Use a registered email / phone number to login.{' '}
                  <Text style={styles.errorLink} onPress={handleRegisterNow}>
                    Click here to Register Now
                  </Text>
                </Text>
              )}
            </View>

            <TouchableOpacity
              style={[
                styles.continueButton,
                isContinueEnabled
                  ? styles.continueButtonEnabled
                  : styles.continueButtonDisabled,
              ]}
              onPress={handleContinue}
              disabled={!isContinueEnabled}
              activeOpacity={0.85}
            >
              <Text
                style={[
                  styles.continueButtonText,
                  isContinueEnabled
                    ? styles.continueTextEnabled
                    : styles.continueTextDisabled,
                ]}
              >
                Continue
              </Text>
            </TouchableOpacity>

            <Text style={styles.noAccountText}>Do not have an account?</Text>

            <TouchableOpacity
              style={styles.registerButton}
              onPress={handleRegisterNow}
              activeOpacity={0.8}
            >
              <Text style={styles.registerButtonText}>Register Now</Text>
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
    backgroundColor: COLORS.peachBg,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingVertical: 24,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingHorizontal: 22,
    paddingTop: 32,
    paddingBottom: 28,
    borderWidth: 1,
    borderColor: '#F2E6DF',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 26,
  },
  logo: {
    width: 170,
    height: 82,
  },
  heading: {
    fontSize: 26,
    fontWeight: '600',
    color: COLORS.black,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  required: {
    color: COLORS.primary,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: '#D0D0D0',
    borderRadius: 8,
    paddingHorizontal: 14,
    fontSize: 15,
    color: COLORS.black,
    backgroundColor: COLORS.white,
  },
  inputError: {
    borderColor: '#D93025',
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EFF4FB',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginTop: 10,
    gap: 8,
  },
  infoIconCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.2,
    borderColor: '#2E3A59',
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoIconText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#2E3A59',
    lineHeight: 12,
  },
  infoBannerText: {
    fontSize: 12.5,
    color: '#2E3A59',
    flex: 1,
  },
  errorText: {
    fontSize: 12.5,
    color: '#D93025',
    marginTop: 8,
    lineHeight: 18,
  },
  errorLink: {
    color: COLORS.black,
    textDecorationLine: 'underline',
    fontWeight: '500',
  },
  continueButton: {
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  continueButtonDisabled: {
    backgroundColor: COLORS.disabledBg,
  },
  continueButtonEnabled: {
    backgroundColor: COLORS.primary,
  },
  continueButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  continueTextDisabled: {
    color: COLORS.disabledText,
  },
  continueTextEnabled: {
    color: COLORS.white,
  },
  noAccountText: {
    textAlign: 'center',
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 14,
  },
  registerButton: {
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  registerButtonText: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.black,
  },
});

export default WelcomeScreen;

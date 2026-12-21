import React, { useEffect, useRef, useState } from 'react';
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
import { useNavigation, useRoute } from '@react-navigation/native';
import COLORS from '../../../constants/colors';

const appLogo = require('../../../assets/images/app-logo.png');

const formatCountdown = (totalSeconds) => {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const secs = String(totalSeconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
};

const VerifyOTPScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const identifier = route?.params?.identifier || 'saralpv@gmail.com';
  const isPhone = /^[0-9+\s()-]+$/.test(identifier.trim());

  const [otp, setOtp] = useState(['', '', '', '']);
  const [resendCount, setResendCount] = useState(4);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (secondsLeft <= 0) {
      return undefined;
    }
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const isOtpComplete = otp.every((digit) => digit.length === 1);
  const canResend = secondsLeft === 0 && resendCount > 0;

  const handleOtpChange = (text, index) => {
    const digit = text.replace(/[^0-9]/g, '').slice(-1);
    const updated = [...otp];
    updated[index] = digit;
    setOtp(updated);

    if (digit && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleEditIdentifier = () => {
    navigation.goBack();
  };

  const handleResend = () => {
    if (!canResend) {
      return;
    }
    setResendCount((prev) => prev - 1);
    setSecondsLeft(60);
    setOtp(['', '', '', '']);
    inputRefs.current[0]?.focus();
  };

  const handleLogin = () => {
    if (!isOtpComplete) {
      return;
    }
    navigation.navigate('Main');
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

            <Text style={styles.heading}>Verify OTP</Text>
            <Text style={styles.subtitle}>
              We have sent an OTP to the verified email ID
            </Text>

            <View style={styles.emailRow}>
              <Text style={styles.emailText} numberOfLines={1}>
                {identifier}
              </Text>
              <TouchableOpacity
                style={styles.editButton}
                onPress={handleEditIdentifier}
                activeOpacity={0.7}
              >
                <Text
                  style={[styles.editIcon, isPhone && styles.editPhoneColor]}
                >
                  ✎
                </Text>
                <Text
                  style={[styles.editText, isPhone && styles.editPhoneColor]}
                >
                  {isPhone ? 'Edit Phone Number' : 'Edit Email ID'}
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.otpLabel}>
              OTP <Text style={styles.required}>*</Text>
            </Text>

            <View style={styles.otpRow}>
              {otp.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={(ref) => {
                    inputRefs.current[index] = ref;
                  }}
                  style={styles.otpBox}
                  value={digit}
                  onChangeText={(text) => handleOtpChange(text, index)}
                  onKeyPress={(e) => handleKeyPress(e, index)}
                  keyboardType="number-pad"
                  maxLength={1}
                  textAlign="center"
                  selectTextOnFocus
                />
              ))}
            </View>

            <View style={styles.resendRow}>
              <Text style={styles.didntReceiveText}>Didn't receive OTP?</Text>
              <View style={styles.resendRight}>
                <TouchableOpacity
                  onPress={handleResend}
                  disabled={!canResend}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.resendText,
                      !canResend && styles.resendDisabled,
                    ]}
                  >
                    {secondsLeft > 0
                      ? `Resend in ${formatCountdown(secondsLeft)}`
                      : 'Resend'}
                  </Text>
                </TouchableOpacity>
                <Text style={styles.remainingText}>
                  ({resendCount} Requests Remaining)
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={[
                styles.loginButton,
                isOtpComplete
                  ? styles.loginButtonEnabled
                  : styles.loginButtonDisabled,
              ]}
              onPress={handleLogin}
              disabled={!isOtpComplete}
              activeOpacity={0.85}
            >
              <Text
                style={[
                  styles.loginButtonText,
                  isOtpComplete
                    ? styles.loginTextEnabled
                    : styles.loginTextDisabled,
                ]}
              >
                Login
              </Text>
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
    paddingBottom: 30,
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
    marginBottom: 22,
  },
  emailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
    gap: 12,
  },
  emailText: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.black,
    flex: 1,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  editIcon: {
    fontSize: 15,
    color: COLORS.black,
  },
  editText: {
    fontSize: 13.5,
    fontWeight: '500',
    color: COLORS.black,
    textDecorationLine: 'underline',
  },
  editPhoneColor: {
    color: COLORS.primary,
  },
  otpLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textPrimary,
    marginBottom: 10,
  },
  required: {
    color: COLORS.primary,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 16,
  },
  otpBox: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: '#D0D0D0',
    borderRadius: 8,
    fontSize: 18,
    fontWeight: '500',
    color: COLORS.black,
    backgroundColor: COLORS.white,
  },
  resendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 26,
  },
  didntReceiveText: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
  },
  resendRight: {
    alignItems: 'flex-end',
  },
  resendText: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.black,
  },
  resendDisabled: {
    color: COLORS.disabledText,
  },
  remainingText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  loginButton: {
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginButtonDisabled: {
    backgroundColor: COLORS.disabledBg,
  },
  loginButtonEnabled: {
    backgroundColor: COLORS.primary,
  },
  loginButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  loginTextDisabled: {
    color: COLORS.disabledText,
  },
  loginTextEnabled: {
    color: COLORS.white,
  },
});

export default VerifyOTPScreen;

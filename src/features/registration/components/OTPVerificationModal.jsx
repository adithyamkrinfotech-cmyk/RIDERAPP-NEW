import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import COLORS from '../../../constants/colors';

const formatCountdown = (totalSeconds) => {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const secs = String(totalSeconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
};

const OTPVerificationModal = ({
  visible = false,
  phoneNumber = '+91 8943705339',
  onClose,
  onEditPhoneNumber,
  onVerifySuccess,
}) => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const [resendCount, setResendCount] = useState(4);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (!visible) {
      return undefined;
    }
    setOtp(['', '', '', '']);
    setSecondsLeft(60);
    return undefined;
  }, [visible]);

  useEffect(() => {
    if (!visible || secondsLeft <= 0) {
      return undefined;
    }
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [visible, secondsLeft]);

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

  const handleResend = () => {
    if (!canResend) {
      return;
    }
    setResendCount((prev) => prev - 1);
    setSecondsLeft(60);
    setOtp(['', '', '', '']);
    inputRefs.current[0]?.focus();
  };

  const handleVerify = () => {
    if (!isOtpComplete) {
      return;
    }
    if (onVerifySuccess) {
      onVerifySuccess(otp.join(''));
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.modalCard}>
          <View style={styles.headerRow}>
            <Text style={styles.heading}>Verify OTP</Text>
            <TouchableOpacity
              onPress={onClose}
              style={styles.closeButton}
              activeOpacity={0.7}
            >
              <Text style={styles.closeIcon}>✕</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.subtitle}>
            We have sent an OTP to the phone number
          </Text>

          <View style={styles.phoneRow}>
            <Text style={styles.phoneText}>{phoneNumber}</Text>
            <TouchableOpacity
              style={styles.editButton}
              onPress={onEditPhoneNumber || onClose}
              activeOpacity={0.7}
            >
              <Text style={styles.editIcon}>✎</Text>
              <Text style={styles.editText}>Edit Phone Number</Text>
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
              styles.verifyButton,
              isOtpComplete
                ? styles.verifyButtonEnabled
                : styles.verifyButtonDisabled,
            ]}
            onPress={handleVerify}
            disabled={!isOtpComplete}
            activeOpacity={0.85}
          >
            <Text
              style={[
                styles.verifyButtonText,
                isOtpComplete
                  ? styles.verifyTextEnabled
                  : styles.verifyTextDisabled,
              ]}
            >
              Verify Phone Number
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 18,
  },
  modalCard: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 24,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  heading: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.black,
  },
  closeButton: {
    padding: 4,
  },
  closeIcon: {
    fontSize: 18,
    color: COLORS.textPrimary,
  },
  subtitle: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
    marginBottom: 18,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    gap: 10,
  },
  phoneText: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.black,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  editIcon: {
    fontSize: 14,
    color: COLORS.black,
  },
  editText: {
    fontSize: 13.5,
    fontWeight: '500',
    color: COLORS.black,
    textDecorationLine: 'underline',
  },
  otpLabel: {
    fontSize: 13.5,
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
    marginBottom: 24,
  },
  didntReceiveText: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
  },
  resendRight: {
    alignItems: 'flex-end',
  },
  resendText: {
    fontSize: 14.5,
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
  verifyButton: {
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  verifyButtonDisabled: {
    backgroundColor: COLORS.disabledBg,
  },
  verifyButtonEnabled: {
    backgroundColor: COLORS.primary,
  },
  verifyButtonText: {
    fontSize: 15.5,
    fontWeight: '600',
  },
  verifyTextDisabled: {
    color: COLORS.disabledText,
  },
  verifyTextEnabled: {
    color: COLORS.white,
  },
});

export default OTPVerificationModal;

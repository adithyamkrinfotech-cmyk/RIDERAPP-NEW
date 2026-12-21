import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { DELIVERY_COLORS } from '../services/deliveryService';

const KEYPAD_ROWS = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['Clear', '0', 'BACK'],
];

const DeliveryOTP = ({
  customerName = 'Jordan M.',
  expectedOtp = '1234',
  onVerified,
}) => {
  const [digits, setDigits] = useState(['', '', '', '']);
  const [errorMessage, setErrorMessage] = useState('');
  const [showHelpHint, setShowHelpHint] = useState(false);

  const activeIndex = digits.findIndex(d => d === '');
  const code = digits.join('');

  const handleKeyPress = key => {
    setErrorMessage('');
    if (key === 'Clear') {
      setDigits(['', '', '', '']);
      return;
    }
    if (key === 'BACK') {
      const lastFilled = [...digits].reverse().findIndex(d => d !== '');
      if (lastFilled === -1) {
        return;
      }
      const idx = 3 - lastFilled;
      const next = [...digits];
      next[idx] = '';
      setDigits(next);
      return;
    }
    if (activeIndex === -1) {
      return;
    }
    const next = [...digits];
    next[activeIndex] = key;
    setDigits(next);
  };

  const handleVerify = () => {
    if (code.length < 4) {
      setErrorMessage('Please enter all 4 digits of the customer code.');
      return;
    }
    if (code !== expectedOtp) {
      setErrorMessage(`Invalid code. Demo code is ${expectedOtp}.`);
      return;
    }
    setErrorMessage('');
    if (onVerified) {
      onVerified(code);
    }
  };

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.title}>Enter customer code</Text>
        <Text style={styles.subtitle}>
          The order need a hand off. Ask {customerName} for the 4 digit code in
          the app.
        </Text>

        <Text style={styles.otpLabel}>
          OTP <Text style={styles.requiredStar}>*</Text>
        </Text>

        <View style={styles.otpRow}>
          {digits.map((digit, index) => {
            const isFocused =
              activeIndex === index || (activeIndex === -1 && index === 3);
            return (
              <View
                key={`otp-box-${index}`}
                style={[
                  styles.otpBox,
                  isFocused && styles.otpBoxActive,
                  errorMessage ? styles.otpBoxError : null,
                ]}>
                <Text style={styles.otpDigit}>{digit}</Text>
              </View>
            );
          })}
        </View>

        {errorMessage ? (
          <Text style={styles.errorText}>{errorMessage}</Text>
        ) : null}

        {showHelpHint ? (
          <Text style={styles.helpHintText}>
            Ask the customer to open their order status screen or use demo code{' '}
            {expectedOtp}.
          </Text>
        ) : null}
      </View>

      <View style={styles.bottomSection}>
        <View style={styles.keypad}>
          {KEYPAD_ROWS.map((row, rIndex) => (
            <View key={`row-${rIndex}`} style={styles.keypadRow}>
              {row.map(key => {
                const isBack = key === 'BACK';
                return (
                  <TouchableOpacity
                    key={key}
                    style={styles.keyBtn}
                    onPress={() => handleKeyPress(key)}
                    activeOpacity={0.75}>
                    {isBack ? (
                      <View style={styles.backspaceBadge}>
                        <Text style={styles.backspaceText}>×</Text>
                      </View>
                    ) : (
                      <Text
                        style={[
                          styles.keyText,
                          key === 'Clear' && styles.clearKeyText,
                        ]}>
                        {key}
                      </Text>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={styles.verifyBtn}
          onPress={handleVerify}
          activeOpacity={0.85}>
          <Text style={styles.verifyText}>Verify</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.helpLinkBtn}
          onPress={() => setShowHelpHint(prev => !prev)}
          activeOpacity={0.75}>
          <Text style={styles.helpLinkText}>Customer can’t find the code?</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 19,
    fontWeight: '700',
    color: DELIVERY_COLORS.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: DELIVERY_COLORS.textSecondary,
    marginBottom: 20,
  },
  otpLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: DELIVERY_COLORS.textPrimary,
    marginBottom: 10,
  },
  requiredStar: {
    color: DELIVERY_COLORS.coral,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  otpBox: {
    flex: 1,
    height: 52,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#E1D8D3',
    backgroundColor: '#FFF5EF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpBoxActive: {
    borderColor: DELIVERY_COLORS.coral,
    backgroundColor: DELIVERY_COLORS.white,
  },
  otpBoxError: {
    borderColor: DELIVERY_COLORS.redHigh,
  },
  otpDigit: {
    fontSize: 22,
    fontWeight: '700',
    color: DELIVERY_COLORS.textPrimary,
  },
  errorText: {
    marginTop: 10,
    fontSize: 13,
    color: DELIVERY_COLORS.redHigh,
    fontWeight: '500',
  },
  helpHintText: {
    marginTop: 10,
    fontSize: 13,
    color: DELIVERY_COLORS.textSecondary,
    backgroundColor: DELIVERY_COLORS.white,
    padding: 10,
    borderRadius: 10,
  },
  bottomSection: {
    marginTop: 16,
  },
  keypad: {
    gap: 10,
    marginBottom: 18,
  },
  keypadRow: {
    flexDirection: 'row',
    gap: 12,
  },
  keyBtn: {
    flex: 1,
    height: 54,
    borderRadius: 10,
    backgroundColor: '#F9C9BE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyText: {
    fontSize: 18,
    fontWeight: '500',
    color: DELIVERY_COLORS.textPrimary,
  },
  clearKeyText: {
    fontSize: 15,
    fontWeight: '500',
  },
  backspaceBadge: {
    borderWidth: 1.5,
    borderColor: DELIVERY_COLORS.textPrimary,
    borderRadius: 4,
    paddingHorizontal: 7,
    paddingVertical: 1,
  },
  backspaceText: {
    fontSize: 13,
    fontWeight: '700',
    color: DELIVERY_COLORS.textPrimary,
    lineHeight: 15,
  },
  verifyBtn: {
    height: 50,
    borderRadius: 12,
    backgroundColor: DELIVERY_COLORS.coral,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifyText: {
    fontSize: 15,
    fontWeight: '700',
    color: DELIVERY_COLORS.white,
  },
  helpLinkBtn: {
    marginTop: 16,
    marginBottom: 6,
    alignItems: 'center',
  },
  helpLinkText: {
    fontSize: 14,
    fontWeight: '600',
    color: DELIVERY_COLORS.coral,
  },
});

export default DeliveryOTP;

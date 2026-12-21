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
import DropdownField from '../components/DropdownField';
import CheckboxRow from '../components/CheckboxRow';
import {
  BANK_NAMES,
  ACCOUNT_TYPES,
} from '../constants/registrationPlaceholders';

const IFSC_REGEX = /^[A-Z]{4}0[A-Z0-9]{6}$/;

const BankDetailsScreen = () => {
  const navigation = useNavigation();

  const [holderName, setHolderName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [confirmAccountNumber, setConfirmAccountNumber] = useState('');
  const [ifscCode, setIfscCode] = useState('');
  const [bankName, setBankName] = useState('');
  const [accountType, setAccountType] = useState('');
  const [isConfirmed, setIsConfirmed] = useState(false);

  const isAccountMatch =
    accountNumber.trim().length > 0 &&
    accountNumber.trim() === confirmAccountNumber.trim();
  const isIfscValid = IFSC_REGEX.test(ifscCode.trim());

  const isFormValid =
    holderName.trim().length > 0 &&
    isAccountMatch &&
    isIfscValid &&
    Boolean(bankName) &&
    Boolean(accountType) &&
    isConfirmed;

  const handleProceed = () => {
    if (!isFormValid) {
      return;
    }
    navigation.navigate('VerificationHub', { completedStep: 'bank' });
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
          <View style={styles.card}>
            <Text style={styles.title}>Bank Detail</Text>
            <Text style={styles.subtitle}>
              Enter the account where your earning will be paid.
            </Text>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Account Holder Name <Text style={styles.required}>*</Text>
              </Text>
              <TextInput
                style={styles.input}
                value={holderName}
                onChangeText={setHolderName}
                placeholder="Full name as registered with bank"
                placeholderTextColor={COLORS.textMuted}
                autoCapitalize="words"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Account Number <Text style={styles.required}>*</Text>
              </Text>
              <TextInput
                style={styles.input}
                value={accountNumber}
                onChangeText={setAccountNumber}
                placeholder="Enter bank account number"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Confirm Account Number <Text style={styles.required}>*</Text>
              </Text>
              <TextInput
                style={styles.input}
                value={confirmAccountNumber}
                onChangeText={setConfirmAccountNumber}
                placeholder="Re-enter account number"
                placeholderTextColor={COLORS.textMuted}
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                IFSC Code <Text style={styles.required}>*</Text>
              </Text>
              <TextInput
                style={styles.input}
                value={ifscCode}
                onChangeText={(text) => setIfscCode(text.toUpperCase())}
                placeholder="e.g. SBIN0001234"
                placeholderTextColor={COLORS.textMuted}
                autoCapitalize="characters"
                maxLength={11}
                autoCorrect={false}
              />
            </View>

            <DropdownField
              label="Bank Name"
              placeholder="Select your bank"
              value={bankName}
              options={BANK_NAMES}
              onSelect={setBankName}
            />

            <DropdownField
              label="Account Type"
              placeholder="Select account type"
              value={accountType}
              options={ACCOUNT_TYPES}
              onSelect={setAccountType}
            />

            <CheckboxRow
              checked={isConfirmed}
              onToggle={() => setIsConfirmed((prev) => !prev)}
              text="I confirm that these are my bank details and authorize their use for delivery earning payouts."
            />

            <TouchableOpacity
              style={[
                styles.proceedButton,
                isFormValid
                  ? styles.proceedButtonEnabled
                  : styles.proceedButtonDisabled,
              ]}
              onPress={handleProceed}
              disabled={!isFormValid}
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
    paddingBottom: 6,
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
    paddingBottom: 28,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingTop: 24,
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
    fontSize: 24,
    fontWeight: '600',
    color: COLORS.black,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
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
    height: 48,
    borderWidth: 1,
    borderColor: '#D5D5D5',
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 14.5,
    color: COLORS.black,
    backgroundColor: COLORS.white,
  },
  proceedButton: {
    height: 50,
    borderRadius: 12,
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

export default BankDetailsScreen;

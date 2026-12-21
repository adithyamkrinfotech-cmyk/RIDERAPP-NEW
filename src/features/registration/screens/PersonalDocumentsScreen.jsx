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
import { ROUTES } from '../../../navigation/navigationConfig';

const LICENSE_TYPES = [
  'Two-Wheeler (MCWG)',
  'Two-Wheeler without Gear (MCWOG)',
  'Light Motor Vehicle (LMV)',
];

const PersonalDocumentsScreen = () => {
  const navigation = useNavigation();

  const [aadhaar, setAadhaar] = useState('');
  const [aadhaarFile, setAadhaarFile] = useState(null);
  const [licenseType, setLicenseType] = useState('');
  const [showLicenseDropdown, setShowLicenseDropdown] = useState(false);
  const [licenseFile, setLicenseFile] = useState(null);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const isAadhaarValid = aadhaar.replace(/\s/g, '').length >= 12;
  const isFormComplete =
    isAadhaarValid &&
    Boolean(aadhaarFile) &&
    Boolean(licenseType) &&
    Boolean(licenseFile) &&
    isConfirmed;

  const handlePickDocument = (setter, defaultName) => {
    // UI-demo placeholder until a native document/image picker package is installed
    setter(defaultName);
  };

  const handleProceed = () => {
    if (!isFormComplete) {
      return;
    }
    navigation.navigate(ROUTES.VEHICLE_REGISTRATION, {
      aadhaar: aadhaar.trim(),
      licenseType,
    });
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
            <Text style={styles.heading}>Personal Document</Text>
            <Text style={styles.subtitle}>
              Upload your documents to verify your identity.
            </Text>

            {/* Aadhaar Input */}
            <Text style={styles.label}>
              Aadhar <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              value={aadhaar}
              onChangeText={setAadhaar}
              placeholder="Enter Aadhar number"
              placeholderTextColor={COLORS.textMuted}
              keyboardType="number-pad"
              maxLength={14}
            />

            {/* Aadhaar Upload */}
            <Text style={styles.label}>
              Upload Document <Text style={styles.required}>*</Text>
            </Text>
            <TouchableOpacity
              style={styles.uploadBox}
              onPress={() =>
                handlePickDocument(setAadhaarFile, 'aadhaar_front.pdf')
              }
              activeOpacity={0.75}
            >
              <Text style={styles.uploadIcon}>🖼</Text>
              {aadhaarFile ? (
                <Text style={styles.uploadedFileText}>
                  {aadhaarFile} (Tap to replace)
                </Text>
              ) : (
                <Text style={styles.uploadText}>
                  Upload your media here.{' '}
                  <Text style={styles.browseText}>Browse</Text>
                </Text>
              )}
            </TouchableOpacity>

            {/* License Dropdown */}
            <Text style={styles.label}>
              License <Text style={styles.required}>*</Text>
            </Text>
            <TouchableOpacity
              style={styles.dropdown}
              onPress={() => setShowLicenseDropdown((prev) => !prev)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.dropdownText,
                  !licenseType && styles.placeholderText,
                ]}
              >
                {licenseType || 'Enter License number'}
              </Text>
              <Text style={styles.chevron}>⌄</Text>
            </TouchableOpacity>

            {showLicenseDropdown && (
              <View style={styles.dropdownMenu}>
                {LICENSE_TYPES.map((item) => (
                  <TouchableOpacity
                    key={item}
                    style={styles.dropdownItem}
                    onPress={() => {
                      setLicenseType(item);
                      setShowLicenseDropdown(false);
                    }}
                  >
                    <Text style={styles.dropdownItemText}>{item}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* License Upload */}
            <Text style={styles.label}>
              Upload Document <Text style={styles.required}>*</Text>
            </Text>
            <TouchableOpacity
              style={styles.uploadBox}
              onPress={() =>
                handlePickDocument(setLicenseFile, 'driving_license.pdf')
              }
              activeOpacity={0.75}
            >
              <Text style={styles.uploadIcon}>🖼</Text>
              {licenseFile ? (
                <Text style={styles.uploadedFileText}>
                  {licenseFile} (Tap to replace)
                </Text>
              ) : (
                <Text style={styles.uploadText}>
                  Upload your media here.{' '}
                  <Text style={styles.browseText}>Browse</Text>
                </Text>
              )}
            </TouchableOpacity>

            {/* Confirmation Checkbox */}
            <TouchableOpacity
              style={styles.checkboxRow}
              onPress={() => setIsConfirmed((prev) => !prev)}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.checkbox,
                  isConfirmed && styles.checkboxChecked,
                ]}
              >
                {isConfirmed && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <Text style={styles.checkboxLabel}>
                I confirm that the personal details and documents submitted are
                accurate and belong to me.
                <Text style={styles.required}>*</Text>
              </Text>
            </TouchableOpacity>

            {/* Security / Privacy Info */}
            <View style={styles.privacyRow}>
              <View style={styles.shieldBadge}>
                <Text style={styles.shieldText}>!</Text>
              </View>
              <Text style={styles.privacyText}>
                Your documents will be handled securely and used for identity
                verification in accordance with our{' '}
                <Text style={styles.privacyLink}>Privacy Policy</Text>.
              </Text>
            </View>

            {/* Proceed Button */}
            <TouchableOpacity
              style={[
                styles.proceedButton,
                isFormComplete
                  ? styles.proceedButtonEnabled
                  : styles.proceedButtonDisabled,
              ]}
              onPress={handleProceed}
              disabled={!isFormComplete}
              activeOpacity={0.85}
            >
              <Text
                style={[
                  styles.proceedText,
                  isFormComplete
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
    paddingBottom: 24,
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
  heading: {
    fontSize: 22,
    fontWeight: '600',
    color: COLORS.black,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
    marginBottom: 18,
  },
  label: {
    fontSize: 13.5,
    fontWeight: '500',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  required: {
    color: COLORS.primary,
  },
  input: {
    height: 46,
    borderWidth: 1,
    borderColor: '#D5D5D5',
    borderRadius: 8,
    paddingHorizontal: 14,
    fontSize: 14.5,
    color: COLORS.black,
    backgroundColor: COLORS.white,
    marginBottom: 16,
  },
  uploadBox: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.primary,
    backgroundColor: '#FFF8F6',
    borderRadius: 8,
    paddingVertical: 18,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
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
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  uploadedFileText: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.primary,
  },
  dropdown: {
    height: 46,
    borderWidth: 1,
    borderColor: '#D5D5D5',
    borderRadius: 8,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    backgroundColor: COLORS.white,
  },
  dropdownText: {
    fontSize: 14.5,
    color: COLORS.black,
  },
  placeholderText: {
    color: COLORS.textMuted,
  },
  chevron: {
    fontSize: 18,
    color: COLORS.textSecondary,
    marginTop: -4,
  },
  dropdownMenu: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    backgroundColor: COLORS.white,
    marginBottom: 14,
    overflow: 'hidden',
  },
  dropdownItem: {
    paddingVertical: 11,
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F2',
  },
  dropdownItemText: {
    fontSize: 14,
    color: COLORS.textPrimary,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginTop: 4,
    marginBottom: 14,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: '#D0D0D0',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  checkmark: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
  },
  checkboxLabel: {
    flex: 1,
    fontSize: 13,
    color: COLORS.textPrimary,
    lineHeight: 18,
  },
  privacyRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 20,
  },
  shieldBadge: {
    width: 18,
    height: 20,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  shieldText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: '700',
  },
  privacyText: {
    flex: 1,
    fontSize: 11.5,
    color: COLORS.textSecondary,
    lineHeight: 16,
  },
  privacyLink: {
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  proceedButton: {
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  proceedButtonDisabled: {
    backgroundColor: COLORS.disabledBg,
  },
  proceedButtonEnabled: {
    backgroundColor: COLORS.primary,
  },
  proceedText: {
    fontSize: 15.5,
    fontWeight: '600',
  },
  proceedTextDisabled: {
    color: COLORS.disabledText,
  },
  proceedTextEnabled: {
    color: COLORS.white,
  },
});

export default PersonalDocumentsScreen;

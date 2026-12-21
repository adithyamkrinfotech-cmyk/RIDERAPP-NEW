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
  VEHICLE_TYPES,
  INDIAN_STATES,
} from '../constants/registrationPlaceholders';

const VehicleRegistrationScreen = () => {
  const navigation = useNavigation();

  const [vehicleType, setVehicleType] = useState('');
  const [stateOfReg, setStateOfReg] = useState('');
  const [regNumber, setRegNumber] = useState('');
  const [rcFile, setRcFile] = useState(null);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const isFormValid =
    Boolean(vehicleType) &&
    Boolean(stateOfReg) &&
    regNumber.trim().length > 0 &&
    Boolean(rcFile) &&
    isConfirmed;

  const handleBrowseRC = () => {
    // TODO: Replace with react-native-document-picker / react-native-image-picker once installed
    setRcFile('vehicle_rc.pdf');
  };

  const handleProceed = () => {
    if (!isFormValid) {
      return;
    }
    navigation.navigate('VerificationHub', { completedStep: 'vehicle' });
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
            <Text style={styles.title}>Vehicle Registration</Text>
            <Text style={styles.subtitle}>
              Enter the details exactly as shown on your Registration
              Certificate (RC).
            </Text>

            <DropdownField
              label="Vehicle"
              placeholder="Select vehicle type"
              value={vehicleType}
              options={VEHICLE_TYPES}
              onSelect={setVehicleType}
            />

            <DropdownField
              label="State of Registration"
              placeholder="Select state"
              value={stateOfReg}
              options={INDIAN_STATES}
              onSelect={setStateOfReg}
            />

            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Vehicle Registration Number{' '}
                <Text style={styles.required}>*</Text>
              </Text>
              <TextInput
                style={styles.input}
                value={regNumber}
                onChangeText={(text) => setRegNumber(text.toUpperCase())}
                placeholder="e.g. KA 03 AB 1234"
                placeholderTextColor={COLORS.textMuted}
                autoCapitalize="characters"
                autoCorrect={false}
              />
            </View>

            <Text style={styles.label}>
              Upload Registration Certificate (RC){' '}
              <Text style={styles.required}>*</Text>
            </Text>
            <TouchableOpacity
              style={styles.uploadBox}
              onPress={handleBrowseRC}
              activeOpacity={0.75}
            >
              <Text style={styles.uploadIcon}>🖼</Text>
              {rcFile ? (
                <Text style={styles.uploadedFileText}>
                  {rcFile} (Tap to replace)
                </Text>
              ) : (
                <Text style={styles.uploadText}>
                  Upload your media here.{' '}
                  <Text style={styles.browseText}>Browse</Text>
                </Text>
              )}
            </TouchableOpacity>

            <CheckboxRow
              checked={isConfirmed}
              onToggle={() => setIsConfirmed((prev) => !prev)}
              text="I confirm that the vehicle details provided are accurate and match my Registration Certificate (RC)."
            />

            <View style={styles.securityRow}>
              <View style={styles.shieldBadge}>
                <Text style={styles.shieldText}>!</Text>
              </View>
              <Text style={styles.securityText}>
                Your vehicle details are secure and will only be used for
                verification..
              </Text>
            </View>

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
    lineHeight: 20,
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
  uploadBox: {
    height: 100,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: COLORS.primary,
    backgroundColor: '#FFF8F6',
    borderRadius: 12,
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
    fontSize: 13.5,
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
  securityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 22,
  },
  shieldBadge: {
    width: 16,
    height: 18,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shieldText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '700',
  },
  securityText: {
    flex: 1,
    fontSize: 11.5,
    color: COLORS.textSecondary,
  },
  proceedButton: {
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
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

export default VehicleRegistrationScreen;

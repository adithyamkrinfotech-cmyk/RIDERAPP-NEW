import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import COLORS from '../../../constants/colors';
import { ROUTES } from '../../../navigation/navigationConfig';
import StepProgress from '../components/StepProgress';
import VerificationRow from '../components/VerificationRow';

const VerificationHubScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const [completedSteps, setCompletedSteps] = useState({
    personalInfo: true,
    personalDocs: false,
    vehicle: false,
    bank: false,
  });

  useEffect(() => {
    const step = route?.params?.completedStep;
    if (
      step &&
      ['personalInfo', 'personalDocs', 'vehicle', 'bank'].includes(step)
    ) {
      setCompletedSteps((prev) => ({ ...prev, [step]: true }));
    }
  }, [route?.params?.completedStep]);

  const allCompleted = Object.values(completedSteps).every(Boolean);

  const handleSubmit = () => {
    if (!allCompleted) {
      return;
    }
    navigation.navigate('VerificationStatus');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.peachBg} />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bodyWrapper}>
        {/* Dark slate band behind the white card */}
        <View style={styles.slateBand} />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.card}>
            <StepProgress activeStep={2} />

            <Text style={styles.title}>Just Few More Steps</Text>
            <Text style={styles.subtitle}>Last few steps to go</Text>

            <Text style={styles.sectionLabel}>Verification Documents</Text>

            <View style={styles.rowsContainer}>
              <VerificationRow
                title="Personal Information"
                iconType={completedSteps.personalInfo ? 'completed' : null}
                onPress={() => navigation.navigate(ROUTES.PERSONAL_INFO)}
              />
              <VerificationRow
                title="Personal Documents"
                iconType={completedSteps.personalDocs ? 'completed' : null}
                highlighted={!completedSteps.personalDocs}
                onPress={() => navigation.navigate(ROUTES.PERSONAL_DOCUMENTS)}
              />
              <VerificationRow
                title="Vehicle Registration"
                iconType={completedSteps.vehicle ? 'completed' : null}
                onPress={() => navigation.navigate(ROUTES.VEHICLE_REGISTRATION)}
              />
              <VerificationRow
                title="Bank Details"
                iconType={completedSteps.bank ? 'completed' : null}
                onPress={() => navigation.navigate(ROUTES.BANK_DETAILS)}
              />
            </View>

            <TouchableOpacity
              style={[
                styles.submitButton,
                allCompleted
                  ? styles.submitButtonEnabled
                  : styles.submitButtonDisabled,
              ]}
              onPress={handleSubmit}
              disabled={!allCompleted}
              activeOpacity={0.85}
            >
              <Text
                style={[
                  styles.submitText,
                  allCompleted
                    ? styles.submitTextEnabled
                    : styles.submitTextDisabled,
                ]}
              >
                Submit
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.peachBg,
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
  bodyWrapper: {
    flex: 1,
    position: 'relative',
  },
  slateBand: {
    position: 'absolute',
    top: 12,
    bottom: 24,
    left: 0,
    right: 0,
    backgroundColor: '#4A5563',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 28,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingTop: 24,
    paddingBottom: 24,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: COLORS.black,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.textPrimary,
    marginBottom: 14,
  },
  rowsContainer: {
    gap: 14,
    marginBottom: 56,
  },
  submitButton: {
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  submitButtonDisabled: {
    backgroundColor: '#EFEFF1',
  },
  submitButtonEnabled: {
    backgroundColor: COLORS.primary,
  },
  submitText: {
    fontSize: 15.5,
    fontWeight: '600',
  },
  submitTextDisabled: {
    color: '#B5B5BA',
  },
  submitTextEnabled: {
    color: COLORS.white,
  },
});

export default VerificationHubScreen;

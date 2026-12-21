import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import COLORS from '../../../constants/colors';
import { ROUTES } from '../../../navigation/navigationConfig';
import StepProgress from '../components/StepProgress';
import VerificationRow from '../components/VerificationRow';
import { MOCK_VERIFICATION_STATUS } from '../constants/registrationPlaceholders';

const ROW_ROUTES = {
  personalInfo: ROUTES.PERSONAL_INFO,
  personalDoc: ROUTES.PERSONAL_DOCUMENTS,
  vehicle: ROUTES.VEHICLE_REGISTRATION,
  bank: ROUTES.BANK_DETAILS,
};

const VerificationStatusScreen = () => {
  const navigation = useNavigation();

  const allApproved = MOCK_VERIFICATION_STATUS.every(
    (item) => item.status === 'approved'
  );

  const handleGoToDashboard = () => {
    if (!allApproved) {
      return;
    }
    navigation.navigate('Main');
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

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <StepProgress activeStep={3} />

          <Text style={styles.title}>Almost Done</Text>
          <Text style={styles.subtitle}>Verifying to start</Text>

          <Text style={styles.sectionLabel}>Verification Documents</Text>

          <View style={styles.rowsContainer}>
            {MOCK_VERIFICATION_STATUS.map((item) => (
              <React.Fragment key={item.id}>
                <VerificationRow
                  title={item.title}
                  iconType={item.status}
                  badgeType={item.status}
                  onPress={() => {
                    const targetRoute = ROW_ROUTES[item.id];
                    if (targetRoute) {
                      navigation.navigate(targetRoute);
                    }
                  }}
                />
                {item.status === 'rejected' && item.rejectionReason && (
                  <View style={styles.rejectionCard}>
                    <Text style={styles.rejectionTitle}>Rejection reason</Text>
                    <Text style={styles.rejectionReason}>
                      {item.rejectionReason}
                    </Text>
                  </View>
                )}
              </React.Fragment>
            ))}
          </View>

          <TouchableOpacity
            style={[
              styles.dashboardButton,
              allApproved
                ? styles.dashboardButtonEnabled
                : styles.dashboardButtonDisabled,
            ]}
            onPress={handleGoToDashboard}
            disabled={!allApproved}
            activeOpacity={0.85}
          >
            <Text
              style={[
                styles.dashboardText,
                allApproved
                  ? styles.dashboardTextEnabled
                  : styles.dashboardTextDisabled,
              ]}
            >
              Go to Dashboard
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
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
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingTop: 24,
    paddingBottom: 24,
    borderWidth: 1,
    borderColor: '#F2E6DF',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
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
    marginBottom: 36,
  },
  rejectionCard: {
    borderWidth: 1,
    borderColor: '#E57368',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: COLORS.white,
  },
  rejectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.black,
    marginBottom: 6,
  },
  rejectionReason: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
  },
  dashboardButton: {
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dashboardButtonDisabled: {
    backgroundColor: '#EFEFF1',
  },
  dashboardButtonEnabled: {
    backgroundColor: COLORS.primary,
  },
  dashboardText: {
    fontSize: 15.5,
    fontWeight: '600',
  },
  dashboardTextDisabled: {
    color: '#B5B5BA',
  },
  dashboardTextEnabled: {
    color: COLORS.white,
  },
});

export default VerificationStatusScreen;

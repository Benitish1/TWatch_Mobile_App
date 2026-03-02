import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../constants/theme';
import Header from '../../components/Header';

const { width } = Dimensions.get('window');

export default function EmergencyScreen({ navigation }) {
  const [flashlightOn, setFlashlightOn] = useState(false);

  return (
    <View style={styles.container}>
      <Header title="Emergency Actions" onBack={() => navigation.goBack()} />

      <View style={styles.content}>
        {/* SOS Header */}
        <View style={styles.sosSection}>
          <View style={styles.sosPulse}>
            <LinearGradient
              colors={[COLORS.danger, COLORS.dangerDark]}
              style={styles.sosBg}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="warning" size={48} color={COLORS.white} />
            </LinearGradient>
          </View>
          <Text style={styles.sosTitle}>Emergency Mode</Text>
          <Text style={styles.sosSubtitle}>Quick access to emergency tools</Text>
        </View>

        {/* Emergency Buttons */}
        <View style={styles.buttonsContainer}>
          {/* Report Danger */}
          <TouchableOpacity
            style={styles.emergencyBtn}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('ReportIncident')}
          >
            <LinearGradient
              colors={[COLORS.danger, COLORS.dangerDark]}
              style={styles.btnGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.btnIconBg}>
                <Ionicons name="alert-circle" size={32} color={COLORS.danger} />
              </View>
              <Text style={styles.btnTitle}>Report Danger</Text>
              <Text style={styles.btnSubtitle}>Report an active threat or hazard</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Emergency Call */}
          <TouchableOpacity
            style={styles.emergencyBtn}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={[COLORS.primary, COLORS.primaryDark]}
              style={styles.btnGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.btnIconBg}>
                <Ionicons name="call" size={32} color={COLORS.primary} />
              </View>
              <Text style={styles.btnTitle}>Emergency Call</Text>
              <Text style={styles.btnSubtitle}>Call emergency services immediately</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Flashlight */}
          <TouchableOpacity
            style={[
              styles.flashlightBtn,
              flashlightOn && styles.flashlightBtnActive,
            ]}
            activeOpacity={0.8}
            onPress={() => setFlashlightOn(!flashlightOn)}
          >
            <View style={[styles.flashIcon, flashlightOn && styles.flashIconActive]}>
              <Ionicons
                name={flashlightOn ? 'flashlight' : 'flashlight-outline'}
                size={28}
                color={flashlightOn ? COLORS.warning : COLORS.textSecondary}
              />
            </View>
            <View style={styles.flashInfo}>
              <Text style={styles.flashTitle}>Flashlight</Text>
              <Text style={styles.flashSubtitle}>
                {flashlightOn ? 'Tap to turn off' : 'Tap to turn on'}
              </Text>
            </View>
            <View style={[styles.toggleTrack, flashlightOn && styles.toggleTrackActive]}>
              <View style={[styles.toggleThumb, flashlightOn && styles.toggleThumbActive]} />
            </View>
          </TouchableOpacity>
        </View>

        {/* Safety Note */}
        <View style={styles.safetyNote}>
          <Ionicons name="information-circle" size={18} color={COLORS.primary} />
          <Text style={styles.safetyText}>
            Stay calm and move to a safe distance. Do not touch any exposed wires or damaged equipment.
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
  },
  sosSection: {
    alignItems: 'center',
    paddingVertical: SPACING.xxl,
  },
  sosPulse: {
    marginBottom: SPACING.lg,
  },
  sosBg: {
    width: 100,
    height: 100,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.large,
  },
  sosTitle: {
    ...FONTS.h2,
    color: COLORS.danger,
    marginBottom: SPACING.xs,
  },
  sosSubtitle: {
    ...FONTS.bodySmall,
    color: COLORS.textTertiary,
  },
  buttonsContainer: {
    gap: SPACING.lg,
  },
  emergencyBtn: {
    borderRadius: RADIUS.xl,
    overflow: 'hidden',
    ...SHADOWS.medium,
  },
  btnGradient: {
    padding: SPACING.xl,
    alignItems: 'center',
  },
  btnIconBg: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  btnTitle: {
    ...FONTS.h3,
    color: COLORS.white,
    marginBottom: SPACING.xs,
  },
  btnSubtitle: {
    ...FONTS.bodySmall,
    color: 'rgba(255,255,255,0.8)',
  },
  flashlightBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    ...SHADOWS.small,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  flashlightBtnActive: {
    borderColor: COLORS.warning,
    backgroundColor: COLORS.warningLight,
  },
  flashIcon: {
    width: 52,
    height: 52,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  flashIconActive: {
    backgroundColor: 'rgba(255,152,0,0.15)',
  },
  flashInfo: {
    flex: 1,
  },
  flashTitle: {
    ...FONTS.h4,
    marginBottom: 2,
  },
  flashSubtitle: {
    ...FONTS.caption,
  },
  toggleTrack: {
    width: 48,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.border,
    padding: 3,
    justifyContent: 'center',
  },
  toggleTrackActive: {
    backgroundColor: COLORS.warning,
  },
  toggleThumb: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.white,
    ...SHADOWS.small,
  },
  toggleThumbActive: {
    alignSelf: 'flex-end',
  },
  safetyNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.sm,
    backgroundColor: COLORS.infoLight,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    marginTop: SPACING.xxl,
  },
  safetyText: {
    ...FONTS.bodySmall,
    flex: 1,
    color: COLORS.primaryDark,
    lineHeight: 20,
  },
});

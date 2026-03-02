import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../constants/theme';
import Header from '../../components/Header';
import Card from '../../components/Card';

export default function SettingsScreen({ navigation }) {
  const [incidentUpdates, setIncidentUpdates] = useState(true);
  const [safetyAlerts, setSafetyAlerts] = useState(true);
  const [dailyReminders, setDailyReminders] = useState(false);
  const [promotional, setPromotional] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const SettingToggle = ({ label, subtitle, value, onValueChange, icon, iconColor, iconBg }) => (
    <View style={styles.settingRow}>
      <View style={[styles.settingIcon, { backgroundColor: iconBg }]}>
        <Ionicons name={icon} size={20} color={iconColor} />
      </View>
      <View style={styles.settingInfo}>
        <Text style={styles.settingLabel}>{label}</Text>
        {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: COLORS.border, true: COLORS.primaryLight }}
        thumbColor={value ? COLORS.primary : '#f4f3f4'}
      />
    </View>
  );

  const SettingLink = ({ label, value, icon, iconColor, iconBg, onPress }) => (
    <TouchableOpacity style={styles.settingRow} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.settingIcon, { backgroundColor: iconBg }]}>
        <Ionicons name={icon} size={20} color={iconColor} />
      </View>
      <View style={styles.settingInfo}>
        <Text style={styles.settingLabel}>{label}</Text>
        {value && <Text style={styles.settingValue}>{value}</Text>}
      </View>
      <Ionicons name="chevron-forward" size={20} color={COLORS.textTertiary} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Header title="Settings" onBack={() => navigation.goBack()} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Notification Preferences */}
        <Text style={styles.sectionTitle}>Notification Preferences</Text>
        <Card style={styles.sectionCard}>
          <SettingToggle
            label="Incident Updates"
            subtitle="Receive status or incident status changes"
            value={incidentUpdates}
            onValueChange={setIncidentUpdates}
            icon="notifications"
            iconColor={COLORS.primary}
            iconBg={COLORS.primaryLight}
          />
          <View style={styles.separator} />
          <SettingToggle
            label="Safety Alerts"
            subtitle="Get notifications for critical safety information"
            value={safetyAlerts}
            onValueChange={setSafetyAlerts}
            icon="shield-checkmark"
            iconColor={COLORS.success}
            iconBg={COLORS.successLight}
          />
          <View style={styles.separator} />
          <SettingToggle
            label="Daily Reminders"
            subtitle="Periodic reminders to check and report issues"
            value={dailyReminders}
            onValueChange={setDailyReminders}
            icon="alarm"
            iconColor={COLORS.warning}
            iconBg={COLORS.warningLight}
          />
          <View style={styles.separator} />
          <SettingToggle
            label="Promotional Content"
            subtitle="Opt in for TWatch news and offers"
            value={promotional}
            onValueChange={setPromotional}
            icon="megaphone"
            iconColor="#9C27B0"
            iconBg="#F3E5F5"
          />
        </Card>

        {/* Permissions */}
        <Text style={styles.sectionTitle}>Permissions</Text>
        <Card style={styles.sectionCard}>
          <SettingLink
            label="Location Access"
            value="Always On"
            icon="location"
            iconColor={COLORS.primary}
            iconBg={COLORS.primaryLight}
          />
          <View style={styles.separator} />
          <SettingLink
            label="Camera Access"
            value="Allowed"
            icon="camera"
            iconColor="#009688"
            iconBg="#E0F2F1"
          />
        </Card>

        {/* General */}
        <Text style={styles.sectionTitle}>General</Text>
        <Card style={styles.sectionCard}>
          <SettingLink
            label="Language"
            value="English"
            icon="language"
            iconColor={COLORS.primary}
            iconBg={COLORS.primaryLight}
          />
          <View style={styles.separator} />
          <SettingToggle
            label="Dark Mode"
            subtitle="Enable dark theme to save battery"
            value={darkMode}
            onValueChange={setDarkMode}
            icon="moon"
            iconColor="#5C6BC0"
            iconBg="#E8EAF6"
          />
        </Card>

        {/* Account */}
        <Text style={styles.sectionTitle}>Account</Text>
        <Card style={styles.sectionCard}>
          <SettingLink
            label="Manage Account"
            icon="person-circle"
            iconColor={COLORS.primary}
            iconBg={COLORS.primaryLight}
          />
          <View style={styles.separator} />
          <SettingLink
            label="Privacy & Security"
            icon="lock-closed"
            iconColor="#E91E63"
            iconBg="#FCE4EC"
          />
          <View style={styles.separator} />
          <SettingLink
            label="Data & Storage"
            icon="cloud"
            iconColor="#00BCD4"
            iconBg="#E0F7FA"
          />
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: SPACING.huge,
  },
  sectionTitle: {
    ...FONTS.h4,
    marginBottom: SPACING.md,
    marginTop: SPACING.xl,
    marginLeft: SPACING.xs,
  },
  sectionCard: {
    padding: 0,
    overflow: 'hidden',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.lg,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  settingInfo: {
    flex: 1,
  },
  settingLabel: {
    ...FONTS.body,
    fontWeight: '500',
  },
  settingSubtitle: {
    ...FONTS.caption,
    marginTop: 2,
  },
  settingValue: {
    ...FONTS.caption,
    color: COLORS.primary,
    fontWeight: '500',
    marginTop: 2,
  },
  separator: {
    height: 1,
    backgroundColor: COLORS.borderLight,
    marginHorizontal: SPACING.lg,
  },
});

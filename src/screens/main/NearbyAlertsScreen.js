import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../constants/theme';
import Header from '../../components/Header';
import Badge from '../../components/Badge';
import Card from '../../components/Card';

const { width } = Dimensions.get('window');

const NEARBY_ALERTS = [
  {
    id: '1',
    title: 'Copper Cable Theft',
    description: 'Report of a crime from a transformer in the industrial zone.',
    distance: '2.0 km',
    time: '5 mins ago',
    status: 'Urgent',
    icon: 'flash',
    iconBg: COLORS.dangerLight,
    iconColor: COLORS.danger,
  },
  {
    id: '2',
    title: 'Damaged Transformer Pole',
    description: 'Transformer pole leaning precariously near residential area.',
    distance: '1.2 km',
    time: '35 mins ago',
    status: 'Reported',
    icon: 'construct',
    iconBg: COLORS.warningLight,
    iconColor: COLORS.warning,
  },
  {
    id: '3',
    title: 'Illegal Connection Detected',
    description: 'Sparking on wiring observed leading from a public transformer.',
    distance: '2.1 km',
    time: '2 hours ago',
    status: 'Rejected',
    icon: 'git-network',
    iconBg: '#F5F5F5',
    iconColor: COLORS.textTertiary,
  },
  {
    id: '4',
    title: 'Minor Oil Leak Reported',
    description: 'Maintenance team confirmed and fixed a minor oil leak.',
    distance: '6.7 km',
    time: 'Yesterday',
    status: 'Resolved',
    icon: 'water',
    iconBg: COLORS.successLight,
    iconColor: COLORS.success,
  },
];

export default function NearbyAlertsScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Header title="Nearby Alerts" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Map Placeholder */}
        <View style={styles.mapContainer}>
          <View style={styles.mapPlaceholder}>
            <Ionicons name="map" size={64} color={COLORS.primary} />
            <Text style={styles.mapTitle}>Live Alert Map</Text>
            <Text style={styles.mapSubtitle}>Showing incidents in your area</Text>
          </View>
          {/* Floating pins */}
          <View style={[styles.mapPin, { top: 40, left: 60 }]}>
            <Ionicons name="location" size={28} color={COLORS.danger} />
          </View>
          <View style={[styles.mapPin, { top: 80, right: 80 }]}>
            <Ionicons name="location" size={28} color={COLORS.warning} />
          </View>
          <View style={[styles.mapPin, { bottom: 60, left: 120 }]}>
            <Ionicons name="location" size={28} color={COLORS.success} />
          </View>
        </View>

        {/* Report New Button */}
        <TouchableOpacity
          style={styles.reportNewBtn}
          onPress={() => navigation.navigate('ReportIncident')}
          activeOpacity={0.8}
        >
          <Ionicons name="add-circle" size={20} color={COLORS.white} />
          <Text style={styles.reportNewText}>Report New Incident</Text>
        </TouchableOpacity>

        {/* Alerts List */}
        <Text style={styles.alertsHeader}>Nearby Alerts</Text>

        {NEARBY_ALERTS.map((alert) => (
          <Card key={alert.id} style={styles.alertCard} onPress={() => navigation.navigate('IncidentDetails', { report: alert })}>
            <View style={styles.alertTop}>
              <View style={[styles.alertIcon, { backgroundColor: alert.iconBg }]}>
                <Ionicons name={alert.icon} size={20} color={alert.iconColor} />
              </View>
              <View style={styles.alertInfo}>
                <View style={styles.alertTitleRow}>
                  <Text style={styles.alertTitle}>{alert.title}</Text>
                  <Badge status={alert.status} size="small" />
                </View>
                <Text style={styles.alertDesc} numberOfLines={2}>
                  {alert.description}
                </Text>
              </View>
            </View>
            <View style={styles.alertBottom}>
              <View style={styles.alertMeta}>
                <Ionicons name="navigate-outline" size={14} color={COLORS.textTertiary} />
                <Text style={styles.alertMetaText}>{alert.distance}</Text>
              </View>
              <View style={styles.alertMeta}>
                <Ionicons name="time-outline" size={14} color={COLORS.textTertiary} />
                <Text style={styles.alertMetaText}>{alert.time}</Text>
              </View>
              <TouchableOpacity style={styles.viewDetailsBtn}>
                <Text style={styles.viewDetailsText}>View Details</Text>
              </TouchableOpacity>
            </View>
          </Card>
        ))}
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
    paddingBottom: SPACING.huge,
  },
  mapContainer: {
    height: 220,
    backgroundColor: COLORS.primaryLight + '20',
    position: 'relative',
    marginBottom: SPACING.lg,
  },
  mapPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapTitle: {
    ...FONTS.h4,
    color: COLORS.primary,
    marginTop: SPACING.sm,
  },
  mapSubtitle: {
    ...FONTS.caption,
    color: COLORS.textTertiary,
  },
  mapPin: {
    position: 'absolute',
  },
  reportNewBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.primary,
    marginHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.lg,
    ...SHADOWS.glow,
  },
  reportNewText: {
    ...FONTS.buttonSmall,
    color: COLORS.white,
  },
  alertsHeader: {
    ...FONTS.h3,
    marginHorizontal: SPACING.lg,
    marginTop: SPACING.xxl,
    marginBottom: SPACING.md,
  },
  alertCard: {
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
    padding: SPACING.lg,
  },
  alertTop: {
    flexDirection: 'row',
    marginBottom: SPACING.md,
  },
  alertIcon: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  alertInfo: {
    flex: 1,
  },
  alertTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  alertTitle: {
    ...FONTS.h4,
    fontSize: 15,
    flex: 1,
    marginRight: SPACING.sm,
  },
  alertDesc: {
    ...FONTS.bodySmall,
    lineHeight: 18,
  },
  alertBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    paddingTop: SPACING.md,
  },
  alertMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginRight: SPACING.lg,
  },
  alertMetaText: {
    ...FONTS.caption,
  },
  viewDetailsBtn: {
    marginLeft: 'auto',
    backgroundColor: COLORS.primaryLight + '40',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 2,
    borderRadius: RADIUS.sm,
  },
  viewDetailsText: {
    ...FONTS.caption,
    color: COLORS.primary,
    fontWeight: '600',
  },
});

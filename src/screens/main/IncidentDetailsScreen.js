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
import Button from '../../components/Button';

const { width } = Dimensions.get('window');

export default function IncidentDetailsScreen({ navigation, route }) {
  const report = route?.params?.report || {
    title: 'Illegal Connection',
    status: 'Under Review',
    date: '10/26/2023, 10:28:00 AM',
  };

  return (
    <View style={styles.container}>
      <Header title="Incident Details" onBack={() => navigation.goBack()} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Image */}
        <View style={styles.heroImage}>
          <View style={styles.heroOverlay}>
            <Ionicons name="flash" size={56} color={COLORS.white} />
            <Text style={styles.heroText}>Incident Photo</Text>
          </View>
        </View>

        {/* Incident Details Card */}
        <Card style={styles.detailsCard}>
          <View style={styles.headerRow}>
            <Text style={styles.detailsTitle}>Incident Details</Text>
            <Badge status={report.status} />
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Type: </Text>
            <Text style={styles.infoValue}>{report.title || 'Illegal Connection'}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Reported: </Text>
            <Text style={styles.infoValue}>{report.date || '10/26/2023, 10:28:00 AM'}</Text>
          </View>
          <Text style={styles.description}>
            Noticed several makeshift wires connected directly to the transformer. This appears to be a bypass of the meter. The wires are exposed and pose a severe safety hazard to the community. It has been like this for at least two days now, increasing the risk of electrocution or fire. The area is also quite busy with children playing nearby.
          </Text>
        </Card>

        {/* Location Card */}
        <Card style={styles.locationCard}>
          <View style={styles.locationHeader}>
            <Ionicons name="location" size={22} color={COLORS.primary} />
            <Text style={styles.locationTitle}>Location</Text>
          </View>
          <View style={styles.mapPlaceholder}>
            <Ionicons name="map" size={48} color={COLORS.primary} />
            <Text style={styles.mapText}>Map View</Text>
          </View>
          <Text style={styles.addressText}>123 Main Street, Cityville, State 90210</Text>
        </Card>

        {/* Administrative Response */}
        <Card style={styles.responseCard}>
          <Text style={styles.responseTitle}>Administrative Response</Text>
          <Text style={styles.responseText}>
            Report received. Field team dispatched for immediate inspection. Safety assessment pending. Local power authority has been notified to investigate further and ensure public safety measures are put in place.
          </Text>
        </Card>

        {/* Action Buttons */}
        <Button
          title="Follow Up / Add Info"
          onPress={() => {}}
          icon="chatbubble-ellipses-outline"
          style={{ marginBottom: SPACING.md }}
        />

        <TouchableOpacity style={styles.shareBtn}>
          <Ionicons name="share-social-outline" size={20} color={COLORS.primary} />
          <Text style={styles.shareText}>Share Report</Text>
        </TouchableOpacity>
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
  heroImage: {
    width: '100%',
    height: 200,
    backgroundColor: COLORS.primaryDark,
  },
  heroOverlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(25,118,210,0.3)',
  },
  heroText: {
    ...FONTS.bodySmall,
    color: COLORS.white,
    marginTop: SPACING.sm,
  },
  detailsCard: {
    margin: SPACING.lg,
    padding: SPACING.lg,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  detailsTitle: {
    ...FONTS.h3,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: SPACING.xs,
  },
  infoLabel: {
    ...FONTS.bodySmall,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  infoValue: {
    ...FONTS.bodySmall,
    color: COLORS.textPrimary,
  },
  description: {
    ...FONTS.body,
    marginTop: SPACING.md,
    lineHeight: 24,
  },
  locationCard: {
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
    padding: SPACING.lg,
  },
  locationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  locationTitle: {
    ...FONTS.h4,
  },
  mapPlaceholder: {
    height: 140,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.primaryLight + '30',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  mapText: {
    ...FONTS.bodySmall,
    color: COLORS.primary,
    marginTop: SPACING.sm,
  },
  addressText: {
    ...FONTS.body,
  },
  responseCard: {
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.xxl,
    padding: SPACING.lg,
  },
  responseTitle: {
    ...FONTS.h4,
    marginBottom: SPACING.md,
  },
  responseText: {
    ...FONTS.body,
    lineHeight: 24,
    color: COLORS.textSecondary,
  },
  shareBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    marginHorizontal: SPACING.lg,
    paddingVertical: SPACING.lg,
    marginBottom: SPACING.xxl,
  },
  shareText: {
    ...FONTS.buttonSmall,
    color: COLORS.primary,
  },
});

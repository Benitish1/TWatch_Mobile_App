import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../constants/theme';
import Header from '../../components/Header';
import Button from '../../components/Button';
import Input from '../../components/Input';
import Card from '../../components/Card';

const { width } = Dimensions.get('window');

const INCIDENT_TYPES = [
  { id: 'theft', label: 'Theft', icon: 'flash', color: COLORS.primary },
  { id: 'fire', label: 'Fire', icon: 'flame', color: '#FF5722' },
  { id: 'illegal', label: 'Illegal Connection', icon: 'warning', color: '#FF9800' },
  { id: 'damage', label: 'Damage', icon: 'construct', color: '#9C27B0' },
  { id: 'oil_leak', label: 'Oil Leak', icon: 'water', color: '#795548' },
  { id: 'other', label: 'Other', icon: 'ellipsis-horizontal', color: '#607D8B' },
];

export default function ReportIncidentScreen({ navigation }) {
  const [selectedType, setSelectedType] = useState('theft');
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState([]);

  return (
    <View style={styles.container}>
      <Header title="Report Incident" onBack={() => navigation.goBack()} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Incident Type */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Incident Type</Text>
          <View style={styles.typeGrid}>
            {INCIDENT_TYPES.map((type) => (
              <TouchableOpacity
                key={type.id}
                style={[
                  styles.typeChip,
                  selectedType === type.id && {
                    backgroundColor: type.color,
                    borderColor: type.color,
                  },
                ]}
                onPress={() => setSelectedType(type.id)}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={type.icon}
                  size={18}
                  color={selectedType === type.id ? COLORS.white : type.color}
                />
                <Text
                  style={[
                    styles.typeLabel,
                    selectedType === type.id && { color: COLORS.white },
                  ]}
                >
                  {type.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        {/* Description */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.sectionHelper}>Provide a brief overview of the incident.</Text>
          <Input
            placeholder="e.g., Transformer sparking, wires cut, suspicious activity..."
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            style={{ marginBottom: 0 }}
          />
        </Card>

        {/* Location */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Location</Text>
          <Text style={styles.sectionHelper}>Auto-detected from your device.</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location" size={20} color={COLORS.primary} />
            <Text style={styles.locationText}>123 Main St, Anytown, USA</Text>
          </View>
          <View style={styles.mapPlaceholder}>
            <View style={styles.mapOverlay}>
              <Ionicons name="map" size={48} color={COLORS.primary} />
              <Text style={styles.mapText}>Map Preview</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.viewMapBtn}>
            <Text style={styles.viewMapText}>View Full Map</Text>
          </TouchableOpacity>
        </Card>

        {/* Date & Time */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Date & Time</Text>
          <Text style={styles.sectionHelper}>Auto-filled based on current device time.</Text>
          <View style={styles.dateRow}>
            <Ionicons name="calendar" size={20} color={COLORS.primary} />
            <Text style={styles.dateText}>
              {new Date().toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}{' '}
              at{' '}
              {new Date().toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Text>
          </View>
        </Card>

        {/* Photos & Videos */}
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Photos & Videos</Text>
          <Text style={styles.sectionHelper}>Add visual evidence (up to 5 files)</Text>
          <TouchableOpacity style={styles.addPhotoBtn} activeOpacity={0.7}>
            <Ionicons name="camera" size={22} color={COLORS.primary} />
            <Text style={styles.addPhotoText}>Add Photo / Video</Text>
          </TouchableOpacity>
        </Card>

        {/* Submit Buttons */}
        <TouchableOpacity style={styles.draftBtn}>
          <Text style={styles.draftText}>Save Draft (Submit Later)</Text>
        </TouchableOpacity>

        <Button
          title="Submit Report"
          onPress={() => navigation.goBack()}
          icon="send"
          style={{ marginBottom: SPACING.xxl }}
        />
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
  section: {
    marginBottom: SPACING.lg,
    padding: SPACING.lg,
  },
  sectionTitle: {
    ...FONTS.h4,
    marginBottom: SPACING.xs,
  },
  sectionHelper: {
    ...FONTS.bodySmall,
    marginBottom: SPACING.md,
  },
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  typeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm + 2,
    borderRadius: RADIUS.full,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    gap: SPACING.sm,
  },
  typeLabel: {
    ...FONTS.buttonSmall,
    color: COLORS.textPrimary,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  locationText: {
    ...FONTS.body,
  },
  mapPlaceholder: {
    height: 140,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.primaryLight + '30',
    overflow: 'hidden',
    marginBottom: SPACING.md,
  },
  mapOverlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapText: {
    ...FONTS.bodySmall,
    color: COLORS.primary,
    marginTop: SPACING.sm,
  },
  viewMapBtn: {
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.md,
  },
  viewMapText: {
    ...FONTS.buttonSmall,
    color: COLORS.primary,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  dateText: {
    ...FONTS.body,
  },
  addPhotoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    paddingVertical: SPACING.md,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: RADIUS.md,
    borderStyle: 'dashed',
  },
  addPhotoText: {
    ...FONTS.buttonSmall,
    color: COLORS.primary,
  },
  draftBtn: {
    alignItems: 'center',
    paddingVertical: SPACING.lg,
  },
  draftText: {
    ...FONTS.buttonSmall,
    color: COLORS.primary,
  },
});

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../constants/theme';
import Header from '../../components/Header';
import Card from '../../components/Card';

const TIPS = [
  {
    id: '1',
    icon: 'flash',
    color: COLORS.danger,
    bg: COLORS.dangerLight,
    title: 'Understanding Transformer Safety',
    content:
      'Transformers are critical infrastructure and can be extremely dangerous. Always maintain a safe distance and never attempt to tamper with them. Unauthorized access can lead to fatal injury or death.',
  },
  {
    id: '2',
    icon: 'hand-left',
    color: COLORS.warning,
    bg: COLORS.warningLight,
    title: 'Never Touch Exposed Wires',
    content:
      'If you see exposed or fallen wires near a transformer, do not touch them under any circumstances. Call emergency services immediately and keep others at a safe distance of at least 10 meters.',
  },
  {
    id: '3',
    icon: 'eye',
    color: COLORS.primary,
    bg: COLORS.primaryLight,
    title: 'Reporting Suspicious Activities',
    content:
      'If you notice suspicious activities around transformers such as unauthorized people, unusual vehicles, or signs of tampering, report immediately through TWatch. Your reports help prevent theft and damage.',
  },
  {
    id: '4',
    icon: 'water',
    color: '#795548',
    bg: '#EFEBE9',
    title: 'Recognizing Oil Leaks',
    content:
      'Oil stains or puddles beneath a transformer indicate a potential oil leak. This is hazardous and should be reported immediately. Transformer oil is toxic and flammable.',
  },
  {
    id: '5',
    icon: 'flame',
    color: '#FF5722',
    bg: '#FBE9E7',
    title: 'Fire Safety Near Transformers',
    content:
      'Never store flammable materials near transformers. If you see smoke or fire coming from a transformer, evacuate the area immediately and call emergency services. Do not attempt to extinguish the fire yourself.',
  },
  {
    id: '6',
    icon: 'people',
    color: COLORS.success,
    bg: COLORS.successLight,
    title: 'Community Awareness',
    content:
      'Educate your family and community about electrical safety. Children should be taught to stay away from transformer stations. Report any broken fences or open gates around transformer areas.',
  },
];

export default function SafetyTipsScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Header title="Safety Tips" onBack={() => navigation.goBack()} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Banner */}
        <LinearGradient
          colors={[COLORS.primaryGradientStart, COLORS.primaryGradientEnd]}
          style={styles.heroBanner}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Ionicons name="shield-checkmark" size={40} color={COLORS.white} />
          <Text style={styles.heroTitle}>Stay Safe, Stay Informed</Text>
          <Text style={styles.heroSubtitle}>
            Essential safety tips for protecting yourself and your community around electrical infrastructure
          </Text>
        </LinearGradient>

        {/* Tips Cards */}
        {TIPS.map((tip, index) => (
          <Card key={tip.id} style={styles.tipCard}>
            <View style={styles.tipHeader}>
              <View style={[styles.tipIcon, { backgroundColor: tip.bg }]}>
                <Ionicons name={tip.icon} size={22} color={tip.color} />
              </View>
              <View style={styles.tipNumberBadge}>
                <Text style={styles.tipNumber}>{index + 1}</Text>
              </View>
            </View>
            <Text style={styles.tipTitle}>{tip.title}</Text>
            <Text style={styles.tipContent}>{tip.content}</Text>
          </Card>
        ))}

        {/* Emergency Contact */}
        <Card style={styles.emergencyCard}>
          <View style={styles.emergencyHeader}>
            <Ionicons name="call" size={24} color={COLORS.danger} />
            <Text style={styles.emergencyTitle}>Emergency Contacts</Text>
          </View>
          <Text style={styles.emergencyText}>
            In case of immediate danger, always call your local emergency number first.
          </Text>
          <TouchableOpacity style={styles.emergencyBtn}>
            <Ionicons name="call" size={18} color={COLORS.white} />
            <Text style={styles.emergencyBtnText}>Call Emergency Services</Text>
          </TouchableOpacity>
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
  heroBanner: {
    borderRadius: RADIUS.xl,
    padding: SPACING.xxl,
    alignItems: 'center',
    marginBottom: SPACING.xl,
    ...SHADOWS.glow,
  },
  heroTitle: {
    ...FONTS.h3,
    color: COLORS.white,
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  heroSubtitle: {
    ...FONTS.bodySmall,
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
    lineHeight: 20,
  },
  tipCard: {
    marginBottom: SPACING.md,
    padding: SPACING.lg,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  tipIcon: {
    width: 46,
    height: 46,
    borderRadius: RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipNumberBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipNumber: {
    ...FONTS.buttonSmall,
    color: COLORS.textTertiary,
  },
  tipTitle: {
    ...FONTS.h4,
    marginBottom: SPACING.sm,
  },
  tipContent: {
    ...FONTS.body,
    color: COLORS.textSecondary,
    lineHeight: 22,
  },
  emergencyCard: {
    marginTop: SPACING.lg,
    padding: SPACING.xl,
    borderWidth: 1.5,
    borderColor: COLORS.dangerLight,
    backgroundColor: COLORS.dangerLight + '30',
  },
  emergencyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  emergencyTitle: {
    ...FONTS.h4,
    color: COLORS.danger,
  },
  emergencyText: {
    ...FONTS.body,
    color: COLORS.textSecondary,
    marginBottom: SPACING.lg,
    lineHeight: 22,
  },
  emergencyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.danger,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.lg,
    ...SHADOWS.medium,
  },
  emergencyBtnText: {
    ...FONTS.buttonSmall,
    color: COLORS.white,
  },
});

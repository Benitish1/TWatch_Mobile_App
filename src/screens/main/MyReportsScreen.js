import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, RADIUS, SHADOWS } from '../../constants/theme';
import Header from '../../components/Header';
import Badge from '../../components/Badge';

const REPORTS = [
  {
    id: '1',
    title: 'Transformer Theft',
    date: 'Oct 26, 2023',
    status: 'High Priority',
    icon: 'flash',
    iconColor: COLORS.danger,
    iconBg: COLORS.dangerLight,
  },
  {
    id: '2',
    title: 'Faulty Transformer',
    date: 'Oct 26, 2023',
    status: 'Under Review',
    icon: 'build',
    iconColor: COLORS.warning,
    iconBg: COLORS.warningLight,
  },
  {
    id: '3',
    title: 'Illegal Connection',
    date: 'Oct 26, 2023',
    status: 'Submitted',
    icon: 'flash',
    iconColor: COLORS.primary,
    iconBg: COLORS.primaryLight,
  },
  {
    id: '4',
    title: 'Severe Weather Damage',
    date: 'Oct 26, 2023',
    status: 'Resolved',
    icon: 'thunderstorm',
    iconColor: COLORS.success,
    iconBg: COLORS.successLight,
  },
  {
    id: '5',
    title: 'Attempted Cable Theft',
    date: 'Oct 26, 2023',
    status: 'Resolved',
    icon: 'flash',
    iconColor: COLORS.success,
    iconBg: COLORS.successLight,
  },
  {
    id: '6',
    title: 'Ongoing Buzzing Sound',
    date: 'Oct 26, 2023',
    status: 'Under Review',
    icon: 'volume-high',
    iconColor: COLORS.warning,
    iconBg: COLORS.warningLight,
  },
  {
    id: '7',
    title: 'New Illegal Connection',
    date: 'Oct 26, 2023',
    status: 'Submitted',
    icon: 'git-network',
    iconColor: COLORS.primary,
    iconBg: COLORS.primaryLight,
  },
];

export default function MyReportsScreen({ navigation }) {
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.reportCard}
      activeOpacity={0.7}
      onPress={() => navigation.navigate('IncidentDetails', { report: item })}
    >
      <View style={[styles.iconContainer, { backgroundColor: item.iconBg }]}>
        <Ionicons name={item.icon} size={22} color={item.iconColor} />
      </View>
      <View style={styles.reportInfo}>
        <Text style={styles.reportTitle}>{item.title}</Text>
        <Text style={styles.reportDate}>{item.date}</Text>
      </View>
      <View style={styles.rightSection}>
        <Badge status={item.status} size="small" />
        <Ionicons
          name="chevron-forward"
          size={18}
          color={COLORS.textTertiary}
          style={{ marginLeft: SPACING.sm }}
        />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Header title="My Incident Reports" onBack={() => navigation.goBack()} />
      <FlatList
        data={REPORTS}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: SPACING.md }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    padding: SPACING.lg,
    paddingBottom: SPACING.huge,
  },
  reportCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    ...SHADOWS.small,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING.md,
  },
  reportInfo: {
    flex: 1,
  },
  reportTitle: {
    ...FONTS.h4,
    fontSize: 15,
    marginBottom: 2,
  },
  reportDate: {
    ...FONTS.caption,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

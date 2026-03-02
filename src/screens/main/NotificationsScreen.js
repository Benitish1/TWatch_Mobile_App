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

const NOTIFICATIONS = [
  {
    id: '1',
    type: 'Incident Update',
    title: 'Transformer Vandalism Reported',
    desc: 'Incident #12345 has been reported near Central Park.',
    time: '5m ago',
    read: false,
  },
  {
    id: '2',
    type: 'Incident Update',
    title: 'Oil Leak Investigation Update',
    desc: 'Field team has arrived at location. Assessment in progress.',
    time: '15m ago',
    read: false,
  },
  {
    id: '3',
    type: 'Incident Update',
    title: 'Cable Theft Case Resolved',
    desc: 'Your reported incident #11234 has been resolved and closed.',
    time: '1h ago',
    read: true,
  },
  {
    id: '4',
    type: 'Incident Update',
    title: 'Transformer Vandalism Reported',
    desc: 'Incident #12345 has been reported near Central Park.',
    time: '2h ago',
    read: true,
  },
  {
    id: '5',
    type: 'Incident Update',
    title: 'New Safety Advisory',
    desc: 'Power authority has issued a safety advisory for your area.',
    time: '5h ago',
    read: true,
  },
  {
    id: '6',
    type: 'Incident Update',
    title: 'Weekly Report Summary',
    desc: 'Your weekly incident monitoring summary is ready.',
    time: '1d ago',
    read: true,
  },
];

export default function NotificationsScreen({ navigation }) {
  const renderNotification = ({ item }) => (
    <View style={[styles.notifCard, !item.read && styles.notifUnread]}>
      {!item.read && <View style={styles.unreadDot} />}
      <View style={styles.notifContent}>
        <View style={styles.notifHeader}>
          <Badge status={item.type} size="small" />
          <Text style={styles.notifTime}>{item.time}</Text>
        </View>
        <Text style={styles.notifTitle}>{item.title}</Text>
        <Text style={styles.notifDesc} numberOfLines={2}>{item.desc}</Text>
        <View style={styles.notifActions}>
          <TouchableOpacity style={styles.actionBtn}>
            <Text style={styles.actionBtnText}>View Details</Text>
          </TouchableOpacity>
          {!item.read && (
            <TouchableOpacity>
              <Text style={styles.markReadText}>Mark as Read</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Header
        title="Notifications"
        rightIcon="checkmark-done"
        onRightPress={() => {}}
      />
      <FlatList
        data={NOTIFICATIONS}
        renderItem={renderNotification}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: SPACING.md }} />}
        ListHeaderComponent={
          <Text style={styles.listHeader}>
            Stay informed with the latest updates on incidents and important safety alerts.
          </Text>
        }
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
  listHeader: {
    ...FONTS.bodySmall,
    color: COLORS.textTertiary,
    marginBottom: SPACING.lg,
    lineHeight: 20,
  },
  notifCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    ...SHADOWS.small,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
  },
  notifUnread: {
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight + '15',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    marginRight: SPACING.md,
    marginTop: 6,
  },
  notifContent: {
    flex: 1,
  },
  notifHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  notifTime: {
    ...FONTS.caption,
    color: COLORS.textTertiary,
  },
  notifTitle: {
    ...FONTS.h4,
    fontSize: 15,
    marginBottom: SPACING.xs,
  },
  notifDesc: {
    ...FONTS.bodySmall,
    lineHeight: 18,
    marginBottom: SPACING.md,
  },
  notifActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.lg,
  },
  actionBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: RADIUS.sm,
  },
  actionBtnText: {
    ...FONTS.caption,
    color: COLORS.white,
    fontWeight: '600',
  },
  markReadText: {
    ...FONTS.caption,
    color: COLORS.textTertiary,
    fontWeight: '500',
  },
});

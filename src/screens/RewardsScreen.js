import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  SafeAreaView,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useCart, POINT_VALUE_UGX } from '../context/CartContext';
import WebHeader from '../components/WebHeader';
import { colors, formatUGX } from '../theme';

const STEPS = [
  {
    icon: 'cart-outline',
    title: 'Order local food',
    text: 'Earn 1 point for every UGX 1,000 you spend.',
  },
  {
    icon: 'gift-outline',
    title: 'Points add up',
    text: 'Every point is worth UGX 100 off your next order.',
  },
  {
    icon: 'checkmark-circle-outline',
    title: 'Save at checkout',
    text: 'Your points are applied automatically when you place an order.',
  },
];

const RewardsScreen = () => {
  const navigation = useNavigation();
  const { width } = useWindowDimensions();
  const isDesktop = width >= 860;
  const { points, lastOrder, totals } = useCart();

  const rewardSize = Math.round(1000 / POINT_VALUE_UGX);
  const worth = points * POINT_VALUE_UGX;
  const step = points % rewardSize;
  const progress = Math.min(100, (step / rewardSize) * 100);
  const remaining = rewardSize - step;
  const progressText =
    points === 0
      ? 'Place your first order to start earning points.'
      : step === 0
        ? 'Your reward is ready. It is applied automatically at checkout.'
        : `${remaining} more ${remaining === 1 ? 'point' : 'points'} to unlock ${formatUGX(1000)} off.`;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        <WebHeader active="rewards" />

        <View style={styles.container}>
          <Text style={styles.kicker}>NJALA REWARDS</Text>
          <Text style={styles.pageTitle}>Good food gives back.</Text>
          <Text style={styles.pageSub}>
            One balance across the whole app. The same points show in the header, your cart and at
            checkout.
          </Text>

          <View style={[styles.layout, isDesktop && styles.layoutDesktop]}>
            <View style={[styles.balanceCard, isDesktop && styles.balanceCardDesktop]}>
              <View style={styles.balanceTop}>
                <View style={styles.giftWrap}>
                  <Ionicons name="gift" style={styles.giftIcon} />
                </View>
                <Text style={styles.balanceLabel}>Your points</Text>
              </View>
              <Text style={styles.balanceValue}>{points} pts</Text>
              <Text style={styles.balanceWorth}>
                Worth {formatUGX(worth)} off your next order.
              </Text>
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${progress}%` }]} />
              </View>
              <Text style={styles.progressText}>{progressText}</Text>
              <View style={styles.balanceActions}>
                <Pressable
                  style={styles.primaryBtn}
                  onPress={() => navigation.navigate('Search', { section: 'kitchens', t: Date.now() })}
                  accessibilityRole="button"
                >
                  <Text style={styles.primaryBtnText}>Browse kitchens</Text>
                  <Ionicons name="arrow-forward" style={styles.primaryBtnIcon} />
                </Pressable>
                <Pressable
                  style={styles.secondaryBtn}
                  onPress={() => navigation.navigate('Cart')}
                  accessibilityRole="button"
                >
                  <Ionicons name="cart-outline" style={styles.secondaryBtnIcon} />
                  <Text style={styles.secondaryBtnText}>
                    Cart{totals.itemCount > 0 ? ` (${totals.itemCount})` : ''}
                  </Text>
                </Pressable>
              </View>
            </View>

            <View style={[styles.sideCol, isDesktop && styles.sideColDesktop]}>
              {lastOrder ? (
                <View style={styles.orderCard}>
                  <Text style={styles.cardLabel}>LATEST ORDER</Text>
                  <Text style={styles.orderNumber}>{lastOrder.orderNumber}</Text>
                  <View style={styles.orderRow}>
                    <Text style={styles.orderText}>
                      {lastOrder.itemCount} {lastOrder.itemCount === 1 ? 'item' : 'items'}
                    </Text>
                    <Text style={styles.orderTotal}>{formatUGX(lastOrder.total)}</Text>
                  </View>
                  <View style={styles.orderRow}>
                    <Text style={styles.orderText}>Points earned</Text>
                    <Text style={styles.orderEarned}>+{lastOrder.earned} pts</Text>
                  </View>
                </View>
              ) : (
                <View style={styles.orderCard}>
                  <Text style={styles.cardLabel}>LATEST ORDER</Text>
                  <Text style={styles.emptyOrderTitle}>No order yet</Text>
                  <Text style={styles.emptyOrderText}>
                    Your first order will appear here with the points it earned.
                  </Text>
                </View>
              )}
            </View>
          </View>

          <Text style={styles.sectionTitle}>How it works</Text>
          <View style={styles.steps}>
            {STEPS.map((item, index) => (
              <View key={item.title} style={[styles.stepCard, isDesktop && styles.stepCardDesktop]}>
                <View style={styles.stepIconWrap}>
                  <Ionicons name={item.icon} style={styles.stepIcon} />
                </View>
                <Text style={styles.stepNumber}>Step {index + 1}</Text>
                <Text style={styles.stepTitle}>{item.title}</Text>
                <Text style={styles.stepText}>{item.text}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.note}>
            Points are used automatically at checkout, in blocks of {rewardSize} points
            ({formatUGX(1000)} off).
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.canvas },
  scroll: { flex: 1, backgroundColor: colors.canvas },
  content: { paddingBottom: 56 },
  container: {
    width: '100%',
    maxWidth: 1100,
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingTop: 36,
  },
  kicker: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.2,
    color: colors.accent,
    marginBottom: 8,
  },
  pageTitle: {
    fontSize: 38,
    fontWeight: '900',
    color: colors.ink,
    letterSpacing: -1.2,
    lineHeight: 42,
  },
  pageSub: {
    fontSize: 15,
    color: colors.soft,
    lineHeight: 22,
    fontWeight: '500',
    marginTop: 8,
    maxWidth: 600,
  },
  layout: { marginTop: 26, gap: 18 },
  layoutDesktop: { flexDirection: 'row', alignItems: 'flex-start' },
  balanceCard: {
    width: '100%',
    backgroundColor: colors.accent,
    borderRadius: 26,
    padding: 24,
    overflow: 'hidden',
  },
  balanceCardDesktop: { flex: 1, width: 'auto', minWidth: 0 },
  balanceTop: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 18 },
  giftWrap: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  giftIcon: { fontSize: 20, color: '#fff' },
  balanceLabel: { fontSize: 13, fontWeight: '800', color: 'rgba(255,255,255,0.85)' },
  balanceValue: { fontSize: 52, fontWeight: '900', color: '#fff', letterSpacing: -1.8 },
  balanceWorth: { fontSize: 15, fontWeight: '700', color: 'rgba(255,255,255,0.9)', marginTop: 4 },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.22)',
    marginTop: 22,
    overflow: 'hidden',
  },
  progressFill: { height: 8, borderRadius: 4, backgroundColor: '#ffd166' },
  progressText: { fontSize: 12, fontWeight: '700', color: 'rgba(255,255,255,0.9)', marginTop: 9 },
  balanceActions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 22 },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: '#fff',
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 13,
  },
  primaryBtnText: { fontSize: 13, fontWeight: '900', color: colors.ink },
  primaryBtnIcon: { fontSize: 14, color: colors.ink },
  secondaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.65)',
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  secondaryBtnIcon: { fontSize: 15, color: '#fff' },
  secondaryBtnText: { fontSize: 13, fontWeight: '900', color: '#fff' },
  sideCol: { width: '100%' },
  sideColDesktop: { width: 360, flexShrink: 0 },
  orderCard: {
    backgroundColor: colors.cream,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 22,
    padding: 20,
  },
  cardLabel: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.8,
    color: colors.muted,
    marginBottom: 8,
  },
  orderNumber: { fontSize: 24, fontWeight: '900', color: colors.ink, letterSpacing: -0.6 },
  orderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    gap: 10,
  },
  orderText: { fontSize: 13, fontWeight: '600', color: colors.soft },
  orderTotal: { fontSize: 14, fontWeight: '900', color: colors.ink },
  orderEarned: { fontSize: 14, fontWeight: '900', color: colors.accent },
  emptyOrderTitle: { fontSize: 18, fontWeight: '900', color: colors.ink, marginBottom: 5 },
  emptyOrderText: { fontSize: 13, color: colors.soft, lineHeight: 19, fontWeight: '600' },
  sectionTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: colors.ink,
    letterSpacing: -0.7,
    marginTop: 38,
    marginBottom: 14,
  },
  steps: { flexDirection: 'row', flexWrap: 'wrap', gap: 14 },
  stepCard: {
    flexGrow: 1,
    flexBasis: 240,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 20,
    padding: 18,
  },
  stepCardDesktop: { flexBasis: 0 },
  stepIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  stepIcon: { fontSize: 20, color: colors.accent },
  stepNumber: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 0.8,
    color: colors.muted,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  stepTitle: { fontSize: 15, fontWeight: '900', color: colors.ink, marginBottom: 4 },
  stepText: { fontSize: 13, color: colors.soft, lineHeight: 19, fontWeight: '600' },
  note: {
    fontSize: 12,
    color: colors.muted,
    fontWeight: '600',
    marginTop: 22,
    lineHeight: 18,
  },
});

export default RewardsScreen;

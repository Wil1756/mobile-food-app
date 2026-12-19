import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useCart } from '../context/CartContext';
import WebHeader from '../components/WebHeader';
import { colors, formatUGX } from '../theme';

const OrderSuccessScreen = () => {
  const navigation = useNavigation();
  const { lastOrder, points } = useCart();

  if (!lastOrder) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <WebHeader active="cart" />
        <View style={styles.center}>
          <Text style={styles.title}>No order yet</Text>
          <Pressable style={styles.primaryBtn} onPress={() => navigation.navigate('Search')}>
            <Text style={styles.primaryBtnText}>Browse kitchens</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const {
    orderNumber,
    items,
    itemCount,
    subtotal,
    deliveryFee,
    discount,
    redeemed,
    total,
    earned,
    customer,
  } = lastOrder;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <WebHeader active="cart" />
        <View style={styles.container}>
          <View style={styles.badgeWrap}>
            <View style={styles.badge}>
              <Ionicons name="checkmark" style={styles.badgeIcon} />
            </View>
          </View>
          <Text style={styles.title}>Order placed!</Text>
          <Text style={styles.subtitle}>
            Order {orderNumber} is confirmed. The kitchen will start preparing it now.
          </Text>

          <View style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.label}>Order number</Text>
              <Text style={styles.value}>{orderNumber}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Type</Text>
              <Text style={styles.value}>{customer.mode === 'pickup' ? 'Pickup' : 'Delivery'}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Name</Text>
              <Text style={styles.value}>{customer.name}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Phone</Text>
              <Text style={styles.value}>{customer.phone}</Text>
            </View>
            {customer.mode === 'delivery' && customer.address ? (
              <View style={styles.row}>
                <Text style={styles.label}>Address</Text>
                <Text style={styles.value}>{customer.address}</Text>
              </View>
            ) : null}
          </View>

          <Text style={styles.sectionLabel}>Items ({itemCount})</Text>
          <View style={styles.card}>
            {items.map((item) => (
              <View key={item.key} style={styles.row}>
                <Text style={styles.label} numberOfLines={1}>
                  {item.qty}× {item.name}
                </Text>
                <Text style={styles.value}>{formatUGX(item.qty * item.price)}</Text>
              </View>
            ))}
            <View style={styles.row}>
              <Text style={styles.label}>Subtotal</Text>
              <Text style={styles.value}>{formatUGX(subtotal)}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Delivery</Text>
              <Text style={styles.value}>{deliveryFee === 0 ? 'Free' : formatUGX(deliveryFee)}</Text>
            </View>
            {redeemed > 0 ? (
              <View style={styles.row}>
                <Text style={styles.label}>Rewards ({redeemed} pts)</Text>
                <Text style={[styles.value, styles.discountValue]}>-{formatUGX(discount)}</Text>
              </View>
            ) : null}
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total paid</Text>
              <Text style={styles.totalValue}>{formatUGX(total)}</Text>
            </View>
          </View>

          <View style={styles.rewards}>
            <Ionicons name="gift" style={styles.rewardsIcon} />
            <Text style={styles.rewardsText}>
              You earned {earned} reward points. You now have {points} points.
            </Text>
          </View>

          <Pressable
            style={styles.primaryBtn}
            onPress={() => navigation.navigate('Search')}
            accessibilityRole="button"
          >
            <Text style={styles.primaryBtnText}>Order again</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.canvas,
  },
  scroll: { flex: 1, backgroundColor: colors.canvas },
  content: { paddingBottom: 48 },
  container: {
    width: '100%',
    maxWidth: 720,
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 20,
  },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  badgeWrap: { alignItems: 'center', marginBottom: 14 },
  badge: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeIcon: { fontSize: 38, color: colors.accent },
  title: {
    fontSize: 30,
    fontWeight: '900',
    color: colors.ink,
    textAlign: 'center',
    letterSpacing: -0.7,
  },
  subtitle: {
    fontSize: 14,
    color: colors.soft,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 22,
    lineHeight: 20,
    fontWeight: '600',
  },
  card: {
    backgroundColor: colors.cream,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 18,
    padding: 18,
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  label: { fontSize: 13, color: colors.soft, fontWeight: '600', flexShrink: 1 },
  value: { fontSize: 13, color: colors.ink, fontWeight: '800', flexShrink: 1, textAlign: 'right' },
  discountValue: { color: colors.accent },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingTop: 10,
    marginTop: 2,
  },
  totalLabel: { fontSize: 15, fontWeight: '900', color: colors.ink },
  totalValue: { fontSize: 16, fontWeight: '900', color: colors.ink },
  sectionLabel: {
    marginTop: 20,
    marginBottom: 10,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  rewards: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.accentSoft,
    borderRadius: 16,
    padding: 14,
    marginTop: 16,
  },
  rewardsIcon: { fontSize: 20, color: colors.accent },
  rewardsText: { flex: 1, fontSize: 13, fontWeight: '700', color: colors.accentDark, lineHeight: 18 },
  primaryBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.ink,
    borderRadius: 999,
    paddingVertical: 16,
    marginTop: 20,
  },
  primaryBtnText: { color: '#fff', fontSize: 15, fontWeight: '900' },
});

export default OrderSuccessScreen;

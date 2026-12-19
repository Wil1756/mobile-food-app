import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Pressable,
  TextInput,
  SafeAreaView,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useCart, POINT_VALUE_UGX } from '../context/CartContext';
import WebHeader from '../components/WebHeader';
import { colors, formatUGX } from '../theme';

const MAX_WIDTH = 1100;
const PADDING = 24;

const CartScreen = () => {
  const navigation = useNavigation();
  const { width } = useWindowDimensions();
  const isDesktop = width >= 900;
  const { items, totals, setQty, removeItem, clearCart, placeOrder, points } = useCart();
  const [mode, setMode] = useState('delivery');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');

  const delivery = mode === 'pickup' ? 0 : totals.deliveryFee;
  const grandTotal = totals.subtotal + delivery;
  const redeemable = Math.min(points, Math.floor(grandTotal / POINT_VALUE_UGX));
  const discount = redeemable * POINT_VALUE_UGX;
  const payable = grandTotal - discount;
  const earnAfter = Math.floor(payable / 1000);

  const place = () => {
    if (items.length === 0) return;
    if (!name.trim()) return setError('Enter your name.');
    if (!phone.trim()) return setError('Enter your phone number.');
    if (mode === 'delivery' && !address.trim()) return setError('Enter your delivery address.');
    setError('');
    placeOrder({
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      mode,
      redeemPoints: redeemable,
    });
    navigation.replace('OrderSuccess');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        <WebHeader active="cart" />
        <View style={styles.container}>
          <View style={styles.pageHead}>
            <Text style={styles.pageTitle}>Your order</Text>
            {items.length > 0 ? (
              <Pressable onPress={clearCart} style={styles.clearBtn} accessibilityLabel="Clear cart">
                <Ionicons name="trash-outline" style={styles.clearGlyph} />
                <Text style={styles.clearText}>Clear cart</Text>
              </Pressable>
            ) : null}
          </View>

          {items.length === 0 ? (
            <View style={styles.emptyWrap}>
              <Ionicons name="basket-outline" style={styles.emptyIcon} />
              <Text style={styles.emptyTitle}>Your cart is empty</Text>
              <Text style={styles.emptyText}>Add dishes from any kitchen to start an order.</Text>
              <Pressable
                style={styles.primaryBtn}
                onPress={() => navigation.navigate('Search')}
                accessibilityRole="button"
              >
                <Text style={styles.primaryBtnText}>Browse kitchens</Text>
              </Pressable>
            </View>
          ) : (
            <View style={[styles.columns, isDesktop && styles.columnsDesktop]}>
              <View style={styles.mainCol}>
                <View style={styles.list}>
                  {items.map((item) => (
                    <View key={item.key} style={styles.item}>
                      <Image source={item.image} style={styles.itemImage} resizeMode="cover" />
                      <View style={styles.itemText}>
                        <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
                        <Text style={styles.itemPlace} numberOfLines={1}>
                          {item.restaurantName} · {item.district}
                        </Text>
                        <Text style={styles.itemPrice}>{formatUGX(item.price)}</Text>
                      </View>
                      <View style={styles.qtyBox}>
                        <Pressable
                          style={styles.qtyBtn}
                          onPress={() => setQty(item.key, item.qty - 1)}
                          accessibilityLabel={`Remove one ${item.name}`}
                        >
                          <Ionicons name="remove" style={styles.qtyGlyph} />
                        </Pressable>
                        <Text style={styles.qtyValue}>{item.qty}</Text>
                        <Pressable
                          style={styles.qtyBtn}
                          onPress={() => setQty(item.key, item.qty + 1)}
                          accessibilityLabel={`Add one ${item.name}`}
                        >
                          <Ionicons name="add" style={styles.qtyGlyph} />
                        </Pressable>
                      </View>
                    </View>
                  ))}
                </View>

                <Text style={styles.sectionLabel}>How do you want it?</Text>
                <View style={styles.modeRow}>
                  {[
                    { id: 'delivery', label: 'Delivery', icon: 'bicycle-outline' },
                    { id: 'pickup', label: 'Pickup', icon: 'cafe-outline' },
                  ].map((opt) => {
                    const active = mode === opt.id;
                    return (
                      <Pressable
                        key={opt.id}
                        style={[styles.modeChip, active && styles.modeChipActive]}
                        onPress={() => setMode(opt.id)}
                        accessibilityRole="button"
                        accessibilityState={{ selected: active }}
                      >
                        <Ionicons name={opt.icon} style={[styles.modeIcon, active && styles.modeIconActive]} />
                        <Text style={[styles.modeText, active && styles.modeTextActive]}>{opt.label}</Text>
                      </Pressable>
                    );
                  })}
                </View>

                <Text style={styles.sectionLabel}>Your details</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Full name"
                  placeholderTextColor={colors.muted}
                  value={name}
                  onChangeText={setName}
                  accessibilityLabel="Full name"
                />
                <TextInput
                  style={styles.input}
                  placeholder="Phone number (e.g. 0772 000 000)"
                  placeholderTextColor={colors.muted}
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                  accessibilityLabel="Phone number"
                />
                {mode === 'delivery' ? (
                  <TextInput
                    style={styles.input}
                    placeholder="Delivery address (street, area, district)"
                    placeholderTextColor={colors.muted}
                    value={address}
                    onChangeText={setAddress}
                    accessibilityLabel="Delivery address"
                  />
                ) : null}
              </View>

              <View style={[styles.sideCol, isDesktop && styles.sideColDesktop]}>
                <View style={styles.summary}>
                  <Text style={styles.summaryTitle}>Order summary</Text>
                  <View style={styles.sumRow}>
                    <Text style={styles.sumLabel}>
                      Subtotal ({totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'})
                    </Text>
                    <Text style={styles.sumValue}>{formatUGX(totals.subtotal)}</Text>
                  </View>
                  <View style={styles.sumRow}>
                    <Text style={styles.sumLabel}>Delivery</Text>
                    <Text style={styles.sumValue}>
                      {delivery === 0 ? 'Free' : formatUGX(delivery)}
                    </Text>
                  </View>
                  {redeemable > 0 ? (
                    <View style={styles.sumRow}>
                      <Text style={styles.sumLabel}>Rewards ({redeemable} pts)</Text>
                      <Text style={[styles.sumValue, styles.discount]}>-{formatUGX(discount)}</Text>
                    </View>
                  ) : null}
                  <View style={styles.totalRow}>
                    <Text style={styles.totalLabel}>Total</Text>
                    <Text style={styles.totalValue}>{formatUGX(payable)}</Text>
                  </View>
                  <Text style={styles.rewardsNote}>
                    You&apos;ll earn {earnAfter} reward points on this order. Balance: {points} pts.
                  </Text>
                </View>

                {error ? <Text style={styles.error}>{error}</Text> : null}

                <Pressable style={styles.primaryBtn} onPress={place} accessibilityRole="button">
                  <Text style={styles.primaryBtnText}>Place order · {formatUGX(payable)}</Text>
                  <Ionicons name="checkmark-circle" style={styles.primaryBtnIcon} />
                </Pressable>
              </View>
            </View>
          )}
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
    maxWidth: MAX_WIDTH,
    alignSelf: 'center',
    paddingHorizontal: PADDING,
    paddingTop: 28,
  },
  pageHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
    gap: 12,
  },
  pageTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: colors.ink,
    letterSpacing: -0.8,
  },
  clearBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.surfaceMuted,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  clearGlyph: { fontSize: 15, color: colors.soft },
  clearText: { fontSize: 12, fontWeight: '800', color: colors.soft },
  emptyWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 72,
    paddingHorizontal: 32,
  },
  emptyIcon: { fontSize: 46, color: colors.muted, marginBottom: 12 },
  emptyTitle: { fontSize: 20, fontWeight: '900', color: colors.ink, marginBottom: 6 },
  emptyText: {
    fontSize: 13,
    color: colors.soft,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 19,
  },
  columns: {
    gap: 24,
  },
  columnsDesktop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  mainCol: {
    flex: 1,
    minWidth: 0,
  },
  sideCol: {
    width: '100%',
  },
  sideColDesktop: {
    width: 380,
    flexShrink: 0,
  },
  list: { gap: 10 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 18,
    padding: 10,
  },
  itemImage: {
    width: 62,
    height: 62,
    borderRadius: 13,
    backgroundColor: colors.surfaceMuted,
    marginRight: 12,
  },
  itemText: { flex: 1, minWidth: 0, paddingRight: 8 },
  itemName: { fontSize: 15, fontWeight: '800', color: colors.ink },
  itemPlace: { fontSize: 12, color: colors.soft, marginTop: 1, fontWeight: '600' },
  itemPrice: { fontSize: 13, fontWeight: '900', color: colors.accent, marginTop: 3 },
  qtyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceMuted,
    borderRadius: 999,
    padding: 3,
  },
  qtyBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyGlyph: { fontSize: 16, color: colors.ink },
  qtyValue: { minWidth: 24, textAlign: 'center', fontSize: 14, fontWeight: '900', color: colors.ink },
  sectionLabel: {
    marginTop: 24,
    marginBottom: 10,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  modeRow: { flexDirection: 'row', gap: 10 },
  modeChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 13,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: colors.line,
    backgroundColor: colors.surface,
  },
  modeChipActive: { backgroundColor: colors.ink, borderColor: colors.ink },
  modeIcon: { fontSize: 17, color: colors.ink },
  modeIconActive: { color: '#fff' },
  modeText: { fontSize: 14, fontWeight: '800', color: colors.ink },
  modeTextActive: { color: '#fff' },
  input: {
    height: 50,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    paddingHorizontal: 14,
    fontSize: 14,
    color: colors.ink,
    fontWeight: '600',
    marginBottom: 10,
  },
  summary: {
    backgroundColor: colors.cream,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 20,
    padding: 18,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: colors.ink,
    marginBottom: 12,
  },
  sumRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 9,
  },
  sumLabel: { fontSize: 13, color: colors.soft, fontWeight: '600' },
  sumValue: { fontSize: 13, color: colors.ink, fontWeight: '800' },
  discount: { color: colors.accent },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingTop: 12,
    marginTop: 4,
  },
  totalLabel: { fontSize: 17, fontWeight: '900', color: colors.ink },
  totalValue: { fontSize: 18, fontWeight: '900', color: colors.ink },
  rewardsNote: { fontSize: 11, color: colors.muted, marginTop: 10, fontWeight: '600' },
  error: { color: '#b3261e', fontSize: 13, fontWeight: '700', marginTop: 14 },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
    borderRadius: 999,
    paddingVertical: 16,
    marginTop: 16,
    gap: 8,
  },
  primaryBtnText: { color: '#fff', fontSize: 15, fontWeight: '900' },
  primaryBtnIcon: { color: '#fff', fontSize: 18 },
});

export default CartScreen;

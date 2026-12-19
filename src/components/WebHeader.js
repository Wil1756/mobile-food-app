import React from 'react';
import { View, Text, StyleSheet, Pressable, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useCart } from '../context/CartContext';
import { colors } from '../theme';

const WebHeader = ({ active = 'home' }) => {
  const navigation = useNavigation();
  const { totals, points } = useCart();
  const { width } = useWindowDimensions();
  const compact = width < 720;

  const go = (screen) => {
    if (screen === 'Search') navigation.navigate('Search');
    else navigation.navigate(screen);
  };

  return (
    <View style={styles.wrap}>
      <View style={styles.bar}>
        <Pressable style={styles.brandWrap} onPress={() => go('Search')} accessibilityLabel="Njala home">
          <Text style={styles.brand}>Njala</Text>
          {!compact ? <Text style={styles.tagline}>Uganda&apos;s local kitchens</Text> : null}
        </Pressable>

        {compact ? (
          <View style={styles.nav}>
            <Pressable
              style={styles.iconBtn}
              onPress={() => go('Cart')}
              accessibilityRole="button"
              accessibilityLabel={`Open cart, ${totals.itemCount} items`}
            >
              <Ionicons name="bag-outline" style={styles.iconGlyph} />
              {totals.itemCount > 0 ? (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{totals.itemCount}</Text>
                </View>
              ) : null}
            </Pressable>
          </View>
        ) : (
          <View style={styles.nav}>
            <Pressable
              style={[styles.navLink, active === 'home' && styles.navLinkActive]}
              onPress={() => go('Search')}
              accessibilityRole="button"
            >
              <Text style={[styles.navLinkText, active === 'home' && styles.navLinkTextActive]}>
                Home
              </Text>
            </Pressable>
            <Pressable
              style={[styles.navLink, active === 'kitchens' && styles.navLinkActive]}
              onPress={() => go('Search')}
              accessibilityRole="button"
            >
              <Text style={[styles.navLinkText, active === 'kitchens' && styles.navLinkTextActive]}>
                Kitchens
              </Text>
            </Pressable>
            <View style={styles.pointsPill}>
              <Ionicons name="gift-outline" style={styles.pointsIcon} />
              <Text style={styles.pointsText}>{points} pts</Text>
            </View>
            <Pressable
              style={[styles.cartBtn, active === 'cart' && styles.cartBtnActive]}
              onPress={() => go('Cart')}
              accessibilityRole="button"
              accessibilityLabel={`Open cart, ${totals.itemCount} items`}
            >
              <Ionicons name="bag-outline" style={styles.cartBtnIcon} />
              <Text style={styles.cartBtnText}>Cart</Text>
              {totals.itemCount > 0 ? (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{totals.itemCount}</Text>
                </View>
              ) : null}
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    width: '100%',
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  bar: {
    width: '100%',
    maxWidth: 1180,
    alignSelf: 'center',
    paddingHorizontal: 24,
    minHeight: 68,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
  },
  brandWrap: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 10,
  },
  brand: {
    fontSize: 26,
    fontWeight: '900',
    color: colors.ink,
    letterSpacing: -1,
  },
  tagline: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.muted,
  },
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  navLink: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 999,
  },
  navLinkActive: {
    backgroundColor: colors.surfaceMuted,
  },
  navLinkText: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.soft,
  },
  navLinkTextActive: {
    color: colors.ink,
  },
  pointsPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.accentSoft,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  pointsIcon: {
    fontSize: 14,
    color: colors.accent,
  },
  pointsText: {
    fontSize: 12,
    fontWeight: '900',
    color: colors.accentDark,
  },
  cartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.ink,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  cartBtnActive: {
    backgroundColor: colors.accent,
  },
  cartBtnIcon: {
    fontSize: 16,
    color: '#fff',
  },
  cartBtnText: {
    fontSize: 13,
    fontWeight: '900',
    color: '#fff',
  },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconGlyph: {
    fontSize: 20,
    color: colors.ink,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '900',
  },
});

export default WebHeader;

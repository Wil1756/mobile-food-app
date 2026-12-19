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
  const compact = width < 760;

  const go = (screen, params) => {
    if (screen === 'Search') navigation.navigate('Search', { ...params, t: Date.now() });
    else navigation.navigate(screen);
  };

  const home = () => go('Search', { section: 'top' });
  const kitchens = () => go('Search', { section: 'kitchens' });
  const dishes = () => go('Search', { section: 'dishes' });
  const rewards = () => navigation.navigate('Rewards');
  const cart = () => navigation.navigate('Cart');

  const cartAccessibility = `Open cart, ${totals.itemCount} items`;

  return (
    <View style={styles.wrap}>
      <View style={[styles.bar, compact && styles.barCompact]}>
        <Pressable
          style={styles.brandWrap}
          onPress={home}
          accessibilityRole="button"
          accessibilityLabel="Njala home"
        >
          <Text style={styles.brand}>Njala</Text>
          {!compact ? <Text style={styles.tagline}>Pearl of African dishes</Text> : null}
        </Pressable>

        {compact ? (
          <View style={styles.nav}>
            {[
              { id: 'home', icon: active === 'home' ? 'home' : 'home-outline', label: 'Home', onPress: home },
              {
                id: 'kitchens',
                icon: active === 'kitchens' ? 'fast-food' : 'fast-food-outline',
                label: 'Kitchens',
                onPress: kitchens,
              },
              {
                id: 'dishes',
                icon: active === 'dishes' ? 'restaurant' : 'restaurant-outline',
                label: 'Dishes',
                onPress: dishes,
              },
              {
                id: 'rewards',
                icon: active === 'rewards' ? 'gift' : 'gift-outline',
                label: `Rewards, ${points} points`,
                onPress: rewards,
              },
            ].map((item) => (
              <Pressable
                key={item.id}
                style={[styles.iconBtn, active === item.id && styles.iconBtnActive]}
                onPress={item.onPress}
                accessibilityRole="button"
                accessibilityLabel={item.label}
                accessibilityState={{ selected: active === item.id }}
              >
                <Ionicons
                  name={item.icon}
                  style={[styles.iconGlyph, active === item.id && styles.iconGlyphActive]}
                />
              </Pressable>
            ))}
            <Pressable
              style={[styles.iconBtn, styles.iconBtnCart, active === 'cart' && styles.iconBtnCartActive]}
              onPress={cart}
              accessibilityRole="button"
              accessibilityLabel={cartAccessibility}
            >
              <Ionicons name="cart-outline" style={[styles.iconGlyph, styles.iconGlyphCart]} />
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
              onPress={home}
              accessibilityRole="button"
              accessibilityState={{ selected: active === 'home' }}
            >
              <Text style={[styles.navLinkText, active === 'home' && styles.navLinkTextActive]}>
                Home
              </Text>
            </Pressable>
            <Pressable
              style={[styles.navLink, active === 'kitchens' && styles.navLinkActive]}
              onPress={kitchens}
              accessibilityRole="button"
              accessibilityState={{ selected: active === 'kitchens' }}
            >
              <Text style={[styles.navLinkText, active === 'kitchens' && styles.navLinkTextActive]}>
                Kitchens
              </Text>
            </Pressable>
            <Pressable
              style={[styles.navLink, active === 'dishes' && styles.navLinkActive]}
              onPress={dishes}
              accessibilityRole="button"
              accessibilityState={{ selected: active === 'dishes' }}
            >
              <Text style={[styles.navLinkText, active === 'dishes' && styles.navLinkTextActive]}>
                Dishes
              </Text>
            </Pressable>
            <Pressable
              style={[styles.pointsPill, active === 'rewards' && styles.pointsPillActive]}
              onPress={rewards}
              accessibilityRole="button"
              accessibilityLabel={`Open rewards, ${points} points`}
              accessibilityState={{ selected: active === 'rewards' }}
            >
              <Ionicons
                name="gift-outline"
                style={[styles.pointsIcon, active === 'rewards' && styles.pointsIconActive]}
              />
              <Text style={[styles.pointsText, active === 'rewards' && styles.pointsTextActive]}>
                {points} pts
              </Text>
            </Pressable>
            <Pressable
              style={[styles.cartBtn, active === 'cart' && styles.cartBtnActive]}
              onPress={cart}
              accessibilityRole="button"
              accessibilityLabel={cartAccessibility}
              accessibilityState={{ selected: active === 'cart' }}
            >
              <Ionicons name="cart-outline" style={styles.cartBtnIcon} />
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
    zIndex: 20,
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
  barCompact: {
    paddingHorizontal: 12,
    gap: 8,
    minHeight: 60,
  },
  brandWrap: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 10,
    flexShrink: 0,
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
    gap: 6,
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
  pointsPillActive: {
    backgroundColor: colors.accent,
  },
  pointsIcon: {
    fontSize: 14,
    color: colors.accent,
  },
  pointsIconActive: {
    color: '#fff',
  },
  pointsText: {
    fontSize: 12,
    fontWeight: '900',
    color: colors.accentDark,
  },
  pointsTextActive: {
    color: '#fff',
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
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnActive: {
    backgroundColor: colors.ink,
  },
  iconGlyph: {
    fontSize: 17,
    color: colors.ink,
  },
  iconGlyphActive: {
    color: '#fff',
  },
  iconBtnCart: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.ink,
  },
  iconBtnCartActive: {
    backgroundColor: colors.accent,
  },
  iconGlyphCart: {
    color: '#fff',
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

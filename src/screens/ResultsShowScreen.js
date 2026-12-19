import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  ActivityIndicator,
  Pressable,
  Linking,
  SafeAreaView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import yelp, { hasYelpKey } from '../api/yelp';
import { findDemoBusiness } from '../data/restaurants';
import { describeKitchen } from '../ai/recommender';
import Reveal from '../components/Reveal';
import PressableScale from '../components/PressableScale';
import { colors, formatUGX } from '../theme';

const resolveImage = (photo) => (typeof photo === 'string' ? { uri: photo } : photo);

const ResultsShowScreen = ({ route }) => {
  const navigation = useNavigation();
  const { id, business } = route.params || {};
  const [result, setResult] = useState(business || null);
  const [isLoading, setIsLoading] = useState(!business);
  const [error, setError] = useState('');

  const getResult = useCallback(async () => {
    if (business) return;

    setIsLoading(true);
    setError('');

    if (hasYelpKey) {
      try {
        const response = await yelp.get(`/${id}`);
        setResult(response.data);
        setIsLoading(false);
        return;
      } catch (err) {
        // Fall through to demo data.
      }
    }

    const demo = findDemoBusiness(id);
    if (demo) {
      setResult(demo);
    } else {
      setError('We could not load this kitchen.');
    }
    setIsLoading(false);
  }, [business, id]);

  useEffect(() => {
    getResult();
  }, [getResult]);

  const menu = useMemo(() => (result && result.menu) || [], [result]);
  // Gallery only shows this kitchen's own dishes so photos always match the food.
  const photos = useMemo(() => {
    if (!result) return [];
    const own = menu.map((dish) => dish.image).filter(Boolean);
    if (own.length > 0) {
      const seen = new Set();
      return own.filter((img) => {
        const key = typeof img === 'string' ? img : img;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    }
    return result.photos || [];
  }, [result, menu]);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.centerBox}>
        <ActivityIndicator size="large" color={colors.accent} />
      </SafeAreaView>
    );
  }

  if (error || !result) {
    return (
      <SafeAreaView style={styles.centerBox}>
        <Ionicons name="alert-circle-outline" style={styles.errorIcon} />
        <Text style={styles.errorText}>{error || 'Kitchen not found.'}</Text>
        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>Back to kitchens</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const address = result.location?.display_address?.join(', ');
  const categories = (result.categories || []).map((category) => category.title).join(' · ');
  const heroSource = result.image ? result.image : { uri: result.image_url };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.webFrame}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <Reveal>
            <View style={styles.heroWrap}>
              <Image
                source={heroSource}
                style={styles.heroImage}
                resizeMode="cover"
                accessibilityLabel={`${result.name} photo`}
              />
              <PressableScale
                style={styles.floatingBack}
                onPress={() => navigation.goBack()}
                accessibilityRole="button"
                accessibilityLabel="Go back"
              >
                <Ionicons name="arrow-back" style={styles.floatingBackIcon} />
              </PressableScale>
              {result.deliveryTime ? (
                <View style={styles.heroBadge}>
                  <Ionicons name="time-outline" style={styles.heroBadgeIcon} />
                  <Text style={styles.heroBadgeText}>{result.deliveryTime}</Text>
                </View>
              ) : null}
            </View>
          </Reveal>

          <Reveal delay={90}>
            <View style={styles.body}>
              <Text style={styles.name}>{result.name}</Text>

              <View style={styles.ratingRow}>
                <Ionicons name="star" style={styles.starIcon} />
                <Text style={styles.rating}>{result.rating}</Text>
                <Text style={styles.reviews}>({result.review_count} reviews)</Text>
                {result.price ? <Text style={styles.price}>{result.price}</Text> : null}
              </View>

              {categories ? <Text style={styles.categories}>{categories}</Text> : null}

              {result.subregion || result.district ? (
                <View style={styles.areaRow}>
                  <Ionicons name="map-outline" style={styles.areaIcon} />
                  <Text style={styles.areaText}>
                    {[result.subregion, result.district, 'Uganda'].filter(Boolean).join(' · ')}
                  </Text>
                  <View style={styles.topRatedBadge}>
                    <Ionicons name="ribbon" style={styles.topRatedIcon} />
                    <Text style={styles.topRatedText}>Top rated</Text>
                  </View>
                </View>
              ) : null}

              {result.menu && result.menu.length > 0 ? (
                <View style={styles.aiBox}>
                  <View style={styles.aiBoxHeader}>
                    <Ionicons name="flash" style={styles.aiBoxIcon} />
                    <Text style={styles.aiBoxTitle}>AI kitchen profile</Text>
                  </View>
                  <Text style={styles.aiBoxText}>{describeKitchen(result)}</Text>
                </View>
              ) : null}

              {result.tags && result.tags.length > 0 ? (
                <View style={styles.tagsRow}>
                  {result.tags.map((tag) => (
                    <View key={tag} style={styles.tag}>
                      <Text style={styles.tagText}>{tag}</Text>
                    </View>
                  ))}
                </View>
              ) : null}

              <View style={styles.infoCard}>
                {address ? (
                  <View style={styles.infoRow}>
                    <Ionicons name="location-outline" style={styles.infoIcon} />
                    <Text style={styles.infoText}>{address}</Text>
                  </View>
                ) : null}

                {result.display_phone ? (
                  <View style={styles.infoRow}>
                    <Ionicons name="call-outline" style={styles.infoIcon} />
                    <Text style={styles.infoText}>{result.display_phone}</Text>
                  </View>
                ) : null}

                {result.deliveryFee ? (
                  <View style={styles.infoRow}>
                    <Ionicons name="bicycle-outline" style={styles.infoIcon} />
                    <Text style={styles.infoText}>
                      Delivery {formatUGX(result.deliveryFee)} · {result.deliveryTime || '25–35 min'}
                    </Text>
                  </View>
                ) : null}
              </View>

              {result.display_phone ? (
                <PressableScale
                  style={styles.orderButton}
                  onPress={() => Linking.openURL(`tel:${result.display_phone.replace(/\s/g, '')}`)}
                  accessibilityRole="link"
                >
                  <Text style={styles.orderButtonText}>Call to order</Text>
                  <Ionicons name="call" style={styles.orderButtonIcon} />
                </PressableScale>
              ) : null}

              {result.url ? (
                <Pressable
                  style={styles.secondaryButton}
                  onPress={() => Linking.openURL(result.url)}
                  accessibilityRole="link"
                >
                  <Text style={styles.secondaryButtonText}>View on Yelp</Text>
                  <Ionicons name="arrow-forward" style={styles.secondaryButtonIcon} />
                </Pressable>
              ) : null}

              {menu.length > 0 && (
                <>
                  <Text style={styles.sectionTitle}>Menu</Text>
                  <View style={styles.menuList}>
                    {menu.map((dish, index) => (
                      <Reveal key={dish.name} delay={Math.min(index, 5) * 30}>
                        <View style={styles.menuItem}>
                          <Image
                            source={dish.image}
                            style={styles.menuItemImage}
                            resizeMode="cover"
                            accessibilityLabel={dish.name}
                          />
                          <View style={styles.menuItemText}>
                            <Text style={styles.menuItemName}>{dish.name}</Text>
                            {dish.description ? (
                              <Text style={styles.menuItemDescription}>{dish.description}</Text>
                            ) : null}
                          </View>
                          <Text style={styles.menuItemPrice}>{formatUGX(dish.price)}</Text>
                        </View>
                      </Reveal>
                    ))}
                  </View>
                </>
              )}

              {photos.length > 0 && (
                <>
                  <Text style={styles.sectionTitle}>Photos</Text>
                  <View style={styles.photoGrid}>
                    {photos.map((photo, index) => (
                      <Image
                        key={index}
                        source={resolveImage(photo)}
                        style={styles.photo}
                        resizeMode="cover"
                        accessibilityLabel={`${result.name} photo`}
                      />
                    ))}
                  </View>
                </>
              )}
            </View>
          </Reveal>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Platform.OS === 'web' ? colors.surfaceMuted : colors.canvas,
  },
  webFrame: {
    flex: 1,
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    backgroundColor: colors.canvas,
    ...(Platform.OS === 'web'
      ? {
          shadowColor: '#000',
          shadowOpacity: 0.08,
          shadowRadius: 30,
          shadowOffset: { width: 0, height: 0 },
        }
      : {}),
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingBottom: 44,
  },
  centerBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.canvas,
    padding: 24,
  },
  errorIcon: {
    fontSize: 36,
    color: colors.muted,
    marginBottom: 8,
  },
  errorText: {
    fontSize: 14,
    color: colors.soft,
    textAlign: 'center',
    marginBottom: 16,
  },
  backButton: {
    backgroundColor: colors.ink,
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 11,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '800',
  },
  heroWrap: {
    padding: 12,
    paddingBottom: 0,
  },
  heroImage: {
    width: '100%',
    height: 270,
    borderRadius: 26,
    backgroundColor: colors.surfaceMuted,
  },
  floatingBack: {
    position: 'absolute',
    top: 24,
    left: 24,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  floatingBackIcon: {
    fontSize: 20,
    color: colors.ink,
  },
  heroBadge: {
    position: 'absolute',
    right: 24,
    bottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  heroBadgeIcon: {
    fontSize: 13,
    color: colors.ink,
    marginRight: 4,
  },
  heroBadgeText: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.ink,
  },
  body: {
    padding: 20,
  },
  name: {
    fontSize: 28,
    fontWeight: '900',
    color: colors.ink,
    letterSpacing: -0.8,
    marginBottom: 8,
    lineHeight: 33,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  starIcon: {
    fontSize: 15,
    color: colors.star,
    marginRight: 4,
  },
  rating: {
    fontSize: 15,
    fontWeight: '900',
    color: colors.ink,
    marginRight: 6,
  },
  reviews: {
    fontSize: 13,
    color: colors.soft,
    fontWeight: '600',
  },
  price: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.accent,
    marginLeft: 8,
  },
  categories: {
    fontSize: 13,
    color: colors.soft,
    marginBottom: 10,
    fontWeight: '600',
  },
  areaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 12,
  },
  areaIcon: {
    fontSize: 13,
    color: colors.accent,
  },
  areaText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.soft,
    marginRight: 4,
  },
  topRatedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: colors.accentSoft,
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 4,
  },
  topRatedIcon: {
    fontSize: 10,
    color: colors.accent,
  },
  topRatedText: {
    fontSize: 10,
    fontWeight: '900',
    color: colors.accentDark,
  },
  aiBox: {
    backgroundColor: colors.cream,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
  },
  aiBoxHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 5,
  },
  aiBoxIcon: {
    fontSize: 12,
    color: colors.accent,
  },
  aiBoxTitle: {
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    color: colors.accentDark,
  },
  aiBoxText: {
    fontSize: 12,
    color: colors.ink,
    lineHeight: 18,
    fontWeight: '500',
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 14,
  },
  tag: {
    backgroundColor: colors.accentSoft,
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 5,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.accentDark,
  },
  infoCard: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: 18,
    padding: 14,
    gap: 10,
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  infoIcon: {
    fontSize: 16,
    color: colors.muted,
    marginRight: 8,
    marginTop: 1,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: colors.ink,
    lineHeight: 20,
    fontWeight: '600',
  },
  orderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
    borderRadius: 999,
    paddingVertical: 15,
    marginBottom: 8,
  },
  orderButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '900',
  },
  orderButtonIcon: {
    color: '#fff',
    fontSize: 15,
    marginLeft: 7,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.line,
    borderRadius: 999,
    paddingVertical: 13,
  },
  secondaryButtonText: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '800',
  },
  secondaryButtonIcon: {
    color: colors.ink,
    fontSize: 15,
    marginLeft: 6,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: colors.ink,
    letterSpacing: -0.5,
    marginTop: 28,
    marginBottom: 12,
  },
  menuList: {
    gap: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 18,
    padding: 10,
  },
  menuItemImage: {
    width: 58,
    height: 58,
    borderRadius: 13,
    backgroundColor: colors.surfaceMuted,
    marginRight: 12,
  },
  menuItemText: {
    flex: 1,
    paddingRight: 10,
  },
  menuItemName: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.ink,
    marginBottom: 3,
  },
  menuItemDescription: {
    fontSize: 12,
    color: colors.soft,
    lineHeight: 17,
  },
  menuItemPrice: {
    fontSize: 13,
    fontWeight: '900',
    color: colors.accent,
  },
  photoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  photo: {
    width: '48%',
    aspectRatio: 1.35,
    borderRadius: 16,
    backgroundColor: colors.surfaceMuted,
  },
});

export default ResultsShowScreen;

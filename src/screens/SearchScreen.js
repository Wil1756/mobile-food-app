import React, { useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  SafeAreaView,
  Image,
  Pressable,
  TextInput,
  Modal,
  Platform,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import ResultsList from '../components/ResultsList';
import SearchBar from '../components/SearchBar';
import Reveal from '../components/Reveal';
import HeroReel from '../components/HeroReel';
import PressableScale from '../components/PressableScale';
import useResults from '../hooks/useResults';
import {
  CATEGORIES,
  DEMO_BUSINESSES,
  REGIONS,
  getDistricts,
  getRegionName,
  getTrendingDishes,
} from '../data/restaurants';
import { getAiPicks, getCravingExamples, recommendDishes } from '../ai/recommender';
import { colors, formatUGX } from '../theme';

const HERO_IMAGE = require('../../assets/food/hero.jpg');
const SERVING_ROLEX = require('../../assets/food/serving-rolex.jpg');
const SERVING_PLATTER = require('../../assets/food/serving-platter.jpg');
const HERO_IMAGES = [HERO_IMAGE, SERVING_ROLEX, SERVING_PLATTER];

const SearchScreen = () => {
  const navigation = useNavigation();
  const { width } = useWindowDimensions();
  const isNarrow = width < 380;
  const [term, setTerm] = useState('');
  const [category, setCategory] = useState('All');
  const [region, setRegion] = useState('all');
  const [district, setDistrict] = useState('all');
  const [craving, setCraving] = useState('');
  const [cravingQuery, setCravingQuery] = useState('');
  const [aiResults, setAiResults] = useState([]);
  const [showDistricts, setShowDistricts] = useState(false);
  const scrollRef = useRef(null);
  const { searchApi, results, isLoading, isDemo } = useResults();

  const districts = useMemo(
    () => getDistricts(region).filter((name) => DEMO_BUSINESSES.some((item) => item.district === name)),
    [region]
  );
  const regionName = getRegionName(region);

  const matchesCategory = (business) => {
    if (category === 'All') return true;
    const haystack = [
      business.name,
      ...(business.categories || []).map((item) => item.title),
      ...(business.menu || []).map((dish) => dish.name),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(category.toLowerCase());
  };

  const matchesArea = (business) => {
    if (region !== 'all' && business.region !== region) return false;
    if (district !== 'all' && business.district !== district) return false;
    return true;
  };

  const filteredResults = results.filter(matchesCategory).filter(matchesArea);
  const hasResults = filteredResults.length > 0;
  const showTrending = category === 'All' && !term.trim() && isDemo;

  const trending = useMemo(() => {
    const pool = getTrendingDishes(40).filter((dish) => {
      if (region !== 'all' && dish.region !== region) return false;
      if (district !== 'all' && dish.district !== district) return false;
      return true;
    });
    return pool.slice(0, 8);
  }, [region, district]);

  const aiPicks = useMemo(
    () => getAiPicks({ region, district, limit: 3 }),
    [region, district]
  );

  const cravingExamples = useMemo(() => getCravingExamples(region), [region]);

  const handleCategory = (label) => {
    setCategory(label);
    if (label === 'All') {
      setTerm('');
      searchApi('');
    }
  };

  const resetToList = () => {
    setCategory('All');
    setTerm('');
    searchApi('');
    setCravingQuery('');
    setAiResults([]);
  };

  const handleRegion = (nextRegion) => {
    setRegion(nextRegion);
    setDistrict('all');
    resetToList();
  };

  const handleDistrict = (nextDistrict) => {
    setDistrict(nextDistrict);
    resetToList();
    setShowDistricts(false);
  };

  const openDistrictSheet = () => {
    setShowDistricts(true);
  };

  const selectDistrictFromSheet = (name) => {
    const place = DEMO_BUSINESSES.find((item) => item.district === name);
    setRegion(place ? place.region : 'all');
    setDistrict(name);
    resetToList();
    setShowDistricts(false);
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({ y: 760, animated: true });
    });
  };

  const showAllDistrictsFromSheet = () => {
    setRegion('all');
    setDistrict('all');
    resetToList();
    setShowDistricts(false);
  };

  const runCraving = (text) => {
    const value = (text ?? craving).trim();
    if (!value) return;
    setCraving(value);
    setCravingQuery(value);
    setAiResults(recommendDishes(value, { region, district, limit: 3 }));
  };

  const openDish = (dish) => {
    const business = DEMO_BUSINESSES.find((item) => item.id === dish.restaurantId);
    navigation.navigate('Results', { id: dish.restaurantId, business });
  };

  const areaLabel = district !== 'all' ? district : region !== 'all' ? regionName : 'Uganda';

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.webFrame}>
        <ScrollView
          ref={scrollRef}
          style={styles.viewStyle}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Reveal>
          <View style={styles.topBar}>
            <View style={{ flex: 1 }}>
              <Text style={styles.brand}>Njala</Text>
              <View style={styles.locationRow}>
                <Ionicons name="location" style={styles.locationIcon} />
                <Text style={styles.locationLabel} numberOfLines={1}>
                  Eating in {district !== 'all' ? `${district}, ${regionName}` : regionName}
                </Text>
              </View>
            </View>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>W</Text>
            </View>
          </View>
          </Reveal>

          <Reveal delay={40}>
          <HeroReel
            images={HERO_IMAGES}
            style={[styles.hero, isNarrow && styles.heroCompact]}
          >
            <View style={styles.heroOverlay}>
              <Text style={styles.heroKicker}>NJALA · UGANDAN FOOD, DISTRICT TO DISTRICT</Text>
              <Text style={styles.heroTitle}>Top tastes from every corner of Uganda.</Text>
              <Text style={styles.heroSub}>
                Rolex in Jinja, malewa in Mbale, eshabwe in Mbarara, kalo in Gulu and much more.
              </Text>
              <PressableScale
                style={styles.heroButton}
                onPress={openDistrictSheet}
                accessibilityRole="button"
                accessibilityLabel="Explore all districts in Uganda"
              >
                <Text style={styles.heroButtonText}>Explore all districts</Text>
                <Ionicons name="arrow-forward" style={styles.heroButtonIcon} />
              </PressableScale>
            </View>
          </HeroReel>
          </Reveal>

          <Reveal delay={80}>
          <View style={styles.searchWrap}>
            <SearchBar
              term={term}
              onTermChange={setTerm}
              onTermSubmit={() => searchApi(term)}
            />
          </View>
          </Reveal>

          <Reveal delay={110}>
          <Text style={styles.pickerLabel}>Choose your region</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.regionRow}
          >
            {REGIONS.map((item) => {
              const active = region === item.id;
              return (
                <Pressable
                  key={item.id}
                  style={[styles.regionChip, active && styles.regionChipActive]}
                  onPress={() => handleRegion(item.id)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                >
                  <Text style={[styles.regionChipText, active && styles.regionChipTextActive]}>
                    {item.name}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {districts.length > 0 && (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.districtRow}
            >
              <Pressable
                style={[styles.districtChip, district === 'all' && styles.districtChipActive]}
                onPress={() => handleDistrict('all')}
              >
                <Text
                  style={[
                    styles.districtChipText,
                    district === 'all' && styles.districtChipTextActive,
                  ]}
                >
                  All districts
                </Text>
              </Pressable>
              {districts.map((item) => {
                const active = district === item;
                return (
                  <Pressable
                    key={item}
                    style={[styles.districtChip, active && styles.districtChipActive]}
                    onPress={() => handleDistrict(item)}
                    accessibilityState={{ selected: active }}
                  >
                    <Text
                      style={[
                        styles.districtChipText,
                        active && styles.districtChipTextActive,
                      ]}
                    >
                      {item}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          )}
          </Reveal>

          {/* AI craving finder */}
          <Reveal delay={140}>
          <View style={styles.aiCard}>
            <View style={styles.aiHeader}>
              <View style={styles.aiIconWrap}>
                <Ionicons name="sparkles" style={styles.aiIcon} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.aiTitle}>AI craving finder</Text>
                <Text style={styles.aiSub}>
                  Tell us what you feel like eating in {areaLabel}. We pick the best dish and kitchen.
                </Text>
              </View>
            </View>
            <View style={styles.aiInputRow}>
              <TextInput
                style={styles.aiInput}
                value={craving}
                onChangeText={setCraving}
                onSubmitEditing={() => runCraving()}
                placeholder="e.g. spicy dinner under 15k in Gulu"
                placeholderTextColor={colors.muted}
                returnKeyType="search"
                accessibilityLabel="Describe what you want to eat"
              />
              <PressableScale
                style={styles.aiButton}
                onPress={() => runCraving()}
                accessibilityRole="button"
                accessibilityLabel="Find my dish"
              >
                <Ionicons name="arrow-forward" style={styles.aiButtonIcon} />
              </PressableScale>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.aiExamples}
            >
              {cravingExamples.map((example) => (
                <Pressable
                  key={example}
                  style={styles.aiExampleChip}
                  onPress={() => runCraving(example)}
                >
                  <Text style={styles.aiExampleText}>{example}</Text>
                </Pressable>
              ))}
            </ScrollView>

            {cravingQuery.length > 0 && (
              <View style={styles.aiResults}>
                <Text style={styles.aiResultsTitle}>
                  {aiResults.length > 0
                    ? `AI picks for “${cravingQuery}”`
                    : `No strong match for “${cravingQuery}”`}
                </Text>
                {aiResults.length === 0 ? (
                  <Text style={styles.aiEmpty}>
                    Try a dish name, a district, a budget like “under 10k”, or “vegetarian”.
                  </Text>
                ) : (
                  aiResults.map((dish, index) => (
                    <Reveal key={`${dish.restaurantId}-${dish.name}`} delay={Math.min(index, 4) * 30}>
                    <Pressable
                      style={styles.aiResultRow}
                      onPress={() => openDish(dish)}
                    >
                      <Image source={dish.image} style={styles.aiResultImage} />
                      <View style={{ flex: 1, minWidth: 0 }}>
                        <Text style={styles.aiResultName} numberOfLines={1}>{dish.name}</Text>
                        <Text style={styles.aiResultPlace} numberOfLines={1}>
                          {dish.restaurantName} · {dish.district}
                        </Text>
                        <Text style={styles.aiResultReason} numberOfLines={2}>{dish.reason}</Text>
                      </View>
                      <Text style={styles.aiResultPrice}>{formatUGX(dish.price)}</Text>
                    </Pressable>
                    </Reveal>
                  ))
                )}
              </View>
            )}
          </View>
          </Reveal>

          {/* Category chips */}
          <Reveal delay={170}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categories}
          >
            {CATEGORIES.map((item) => {
              const active = category === item.label;
              return (
                <Pressable
                  key={item.label}
                  style={[styles.categoryChip, active && styles.categoryChipActive]}
                  onPress={() => handleCategory(item.label)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                >
                  <Text style={styles.categoryEmoji}>{item.emoji}</Text>
                  <Text style={[styles.categoryLabel, active && styles.categoryLabelActive]}>
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
          </Reveal>

          {isDemo && (
            <View style={styles.demoBanner}>
              <Ionicons name="shield-checkmark-outline" style={styles.demoIcon} />
              <Text style={styles.demoText}>
                Curated top-rated kitchens across Uganda. Add a Yelp API key for live results.
              </Text>
            </View>
          )}

          {/* AI picks */}
          {aiPicks.length > 0 && (
            <Reveal delay={190}>
            <View style={styles.trendingSection}>
              <View style={styles.sectionHeader}>
                <View>
                  <Text style={styles.sectionTitle}>AI picks for you</Text>
                  <Text style={styles.sectionSub}>Top dishes in {areaLabel}</Text>
                </View>
                <Ionicons name="sparkles-outline" style={styles.sectionIcon} />
              </View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.dishRow}
              >
                {aiPicks.map((dish, index) => (
                  <Reveal key={`${dish.restaurantId}-${dish.name}`} delay={Math.min(index, 4) * 35}>
                  <PressableScale
                    style={[styles.dishCard, isNarrow && styles.dishCardNarrow]}
                    onPress={() => openDish(dish)}
                    accessibilityRole="button"
                    accessibilityLabel={`${dish.name} at ${dish.restaurantName}`}
                  >
                    <Image source={dish.image} style={styles.dishImage} />
                    <View style={styles.aiTag}>
                      <Ionicons name="sparkles" style={styles.aiTagIcon} />
                      <Text style={styles.aiTagText}>AI pick</Text>
                    </View>
                    <Text style={styles.dishName} numberOfLines={1}>{dish.name}</Text>
                    <Text style={styles.dishRestaurant} numberOfLines={1}>
                      {dish.restaurantName} · {dish.district}
                    </Text>
                    <Text style={styles.dishReason} numberOfLines={1}>{dish.reason}</Text>
                    <View style={styles.dishPriceRow}>
                      <Text style={styles.dishPrice}>{formatUGX(dish.price)}</Text>
                      <View style={styles.dishRating}>
                        <Ionicons name="star" style={styles.dishStar} />
                        <Text style={styles.dishRatingText}>{dish.rating}</Text>
                      </View>
                    </View>
                  </PressableScale>
                  </Reveal>
                ))}
              </ScrollView>
            </View>
            </Reveal>
          )}

          {isLoading ? (
            <View style={styles.loadingBox}>
              <ActivityIndicator size="large" color={colors.accent} />
              <Text style={styles.loadingText}>Finding kitchens...</Text>
            </View>
          ) : !hasResults ? (
            <View style={styles.emptyBox}>
              <Ionicons name="restaurant-outline" style={styles.emptyIcon} />
              <Text style={styles.emptyTitle}>No kitchens found</Text>
              <Text style={styles.emptyText}>
                Try another dish, kitchen, or district in Uganda.
              </Text>
            </View>
          ) : (
            <>
              {showTrending && trending.length > 0 && (
                <Reveal delay={200}>
                <View style={styles.trendingSection}>
                  <View style={styles.sectionHeader}>
                    <View>
                      <Text style={styles.sectionTitle}>Dishes people love</Text>
                      <Text style={styles.sectionSub}>Across {areaLabel}</Text>
                    </View>
                    <Text style={styles.sectionHint}>Tap to view</Text>
                  </View>
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.dishRow}
                  >
                    {trending.map((dish, index) => (
                      <Reveal key={`${dish.restaurantId}-${dish.name}`} delay={Math.min(index, 4) * 35}>
                      <PressableScale
                        style={styles.dishCard}
                        onPress={() => openDish(dish)}
                        accessibilityRole="button"
                        accessibilityLabel={`${dish.name} at ${dish.restaurantName}`}
                      >
                        <Image source={dish.image} style={styles.dishImage} />
                        <Text style={styles.dishName} numberOfLines={1}>{dish.name}</Text>
                        <Text style={styles.dishRestaurant} numberOfLines={1}>
                          {dish.restaurantName} · {dish.district}
                        </Text>
                        <View style={styles.dishPriceRow}>
                          <Text style={styles.dishPrice}>{formatUGX(dish.price)}</Text>
                          <View style={styles.dishRating}>
                            <Ionicons name="star" style={styles.dishStar} />
                            <Text style={styles.dishRatingText}>{dish.rating}</Text>
                          </View>
                        </View>
                      </PressableScale>
                      </Reveal>
                    ))}
                  </ScrollView>
                </View>
                </Reveal>
              )}

              <ResultsList
                title={
                  category === 'All'
                    ? `Top-rated kitchens in ${areaLabel}`
                    : `${category} in ${areaLabel}`
                }
                subtitle={`${filteredResults.length} kitchens · 4.6+ rated`}
                results={filteredResults}
              />
            </>
          )}

          <Text style={styles.footerNote}>
            Prices in UGX · {DEMO_BUSINESSES.length} curated top-rated kitchens across{' '}
            {new Set(DEMO_BUSINESSES.map((item) => item.district)).size} districts of Uganda
          </Text>
        </ScrollView>
      </View>

      <Modal
        visible={showDistricts}
        transparent
        animationType="fade"
        onRequestClose={() => setShowDistricts(false)}
      >
        <View style={styles.sheetOverlay}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={() => setShowDistricts(false)}
            accessibilityLabel="Close district list"
          />
          <View style={styles.sheet}>
            <View style={styles.sheetHeader}>
              <View style={{ flex: 1, paddingRight: 12 }}>
                <Text style={styles.sheetTitle}>All districts</Text>
                <Text style={styles.sheetSub}>
                  Pick a district to see its top-rated kitchens.
                </Text>
              </View>
              <PressableScale
                style={styles.sheetClose}
                onPress={() => setShowDistricts(false)}
                accessibilityRole="button"
                accessibilityLabel="Close district list"
              >
                <Ionicons name="close" style={styles.sheetCloseIcon} />
              </PressableScale>
            </View>
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.sheetBody}
            >
              {REGIONS.filter((item) => item.id !== 'all').map((item) => (
                <View key={item.id} style={styles.sheetGroup}>
                  <Text style={styles.sheetGroupTitle}>{item.name} Uganda</Text>
                  <View style={styles.sheetGrid}>
                    {getDistricts(item.id)
                      .map((name) => ({
                        name,
                        count: DEMO_BUSINESSES.filter((business) => business.district === name).length,
                      }))
                      .filter((entry) => entry.count > 0)
                      .map(({ name, count }) => {
                      const active = district === name;
                      return (
                        <Pressable
                          key={name}
                          style={[styles.sheetChip, active && styles.sheetChipActive]}
                          onPress={() => selectDistrictFromSheet(name)}
                          accessibilityRole="button"
                          accessibilityLabel={`Show kitchens in ${name}`}
                          accessibilityState={{ selected: active }}
                        >
                          <Text
                            style={[
                              styles.sheetChipText,
                              active && styles.sheetChipTextActive,
                            ]}
                          >
                            {name}
                          </Text>
                          <Text
                            style={[
                              styles.sheetChipCount,
                              active && styles.sheetChipTextActive,
                            ]}
                          >
                            {count} {count === 1 ? 'kitchen' : 'kitchens'}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </View>
              ))}
              <PressableScale
                style={styles.sheetAllButton}
                onPress={showAllDistrictsFromSheet}
                accessibilityRole="button"
                accessibilityLabel="Show kitchens in all districts"
              >
                <Text style={styles.sheetAllButtonText}>Show all districts</Text>
              </PressableScale>
            </ScrollView>
          </View>
        </View>
      </Modal>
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
  viewStyle: {
    flex: 1,
    backgroundColor: colors.canvas,
  },
  content: {
    paddingBottom: 36,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 12,
    gap: 12,
  },
  brand: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.ink,
    letterSpacing: -0.8,
    marginBottom: 1,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  locationIcon: {
    fontSize: 13,
    color: colors.accent,
    marginRight: 4,
  },
  locationLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  locationValue: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.ink,
    letterSpacing: -0.3,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '800',
  },
  hero: {
    marginHorizontal: 20,
    height: 230,
    borderRadius: 20,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  heroCompact: {
    height: 210,
  },
  heroOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 18,
    backgroundColor: 'rgba(0, 0, 0, 0.46)',
  },
  heroKicker: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.1,
    color: '#ffd9d4',
    marginBottom: 6,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: -0.6,
    lineHeight: 29,
    marginBottom: 6,
  },
  heroSub: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.92)',
    lineHeight: 18,
    marginBottom: 12,
    maxWidth: 320,
  },
  heroButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accent,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 9,
  },
  heroButtonText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '800',
  },
  heroButtonIcon: {
    color: '#fff',
    fontSize: 14,
    marginLeft: 6,
  },
  searchWrap: {
    marginTop: 16,
  },
  pickerLabel: {
    marginTop: 18,
    marginHorizontal: 20,
    marginBottom: 8,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  regionRow: {
    paddingHorizontal: 20,
    gap: 8,
  },
  regionChip: {
    backgroundColor: colors.surface,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: colors.line,
  },
  regionChipActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  regionChipText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.ink,
  },
  regionChipTextActive: {
    color: '#fff',
  },
  districtRow: {
    paddingHorizontal: 20,
    paddingTop: 8,
    gap: 6,
  },
  districtChip: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: colors.line,
  },
  districtChipActive: {
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
  districtChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.soft,
  },
  districtChipTextActive: {
    color: '#fff',
  },
  /* AI card */
  aiCard: {
    marginHorizontal: 20,
    marginTop: 18,
    borderRadius: 18,
    padding: 16,
    backgroundColor: '#fff8f6',
    borderWidth: 1,
    borderColor: '#ffdcd5',
  },
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 12,
  },
  aiIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiIcon: {
    fontSize: 17,
    color: '#fff',
  },
  aiTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.ink,
    letterSpacing: -0.3,
  },
  aiSub: {
    fontSize: 12,
    color: colors.soft,
    lineHeight: 17,
    marginTop: 2,
  },
  aiInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  aiInput: {
    flex: 1,
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#ffd0c8',
    backgroundColor: colors.surface,
    paddingHorizontal: 14,
    fontSize: 14,
    color: colors.ink,
  },
  aiButton: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiButtonIcon: {
    fontSize: 19,
    color: '#fff',
  },
  aiExamples: {
    paddingTop: 10,
    gap: 6,
  },
  aiExampleChip: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: '#ffdcd5',
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 6,
  },
  aiExampleText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.soft,
  },
  aiResults: {
    marginTop: 14,
    gap: 8,
  },
  aiResultsTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.ink,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  aiEmpty: {
    fontSize: 12,
    color: colors.soft,
    lineHeight: 17,
  },
  aiResultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: '#ffe3dd',
    borderRadius: 14,
    padding: 8,
  },
  aiResultImage: {
    width: 54,
    height: 54,
    borderRadius: 10,
    backgroundColor: colors.surfaceMuted,
  },
  aiResultName: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.ink,
  },
  aiResultPlace: {
    fontSize: 11,
    color: colors.soft,
    marginTop: 1,
  },
  aiResultReason: {
    fontSize: 10,
    color: colors.muted,
    marginTop: 2,
    lineHeight: 14,
  },
  aiResultPrice: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.accent,
  },
  categories: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 4,
    gap: 8,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceMuted,
    borderRadius: 999,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: colors.line,
  },
  categoryChipActive: {
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
  categoryEmoji: {
    fontSize: 14,
    marginRight: 5,
  },
  categoryLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.ink,
  },
  categoryLabelActive: {
    color: '#fff',
  },
  demoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 14,
    paddingVertical: 8,
    paddingHorizontal: 10,
    backgroundColor: colors.accentSoft,
    borderRadius: 10,
  },
  demoIcon: {
    fontSize: 16,
    color: colors.accent,
    marginRight: 6,
  },
  demoText: {
    flex: 1,
    fontSize: 12,
    color: colors.accentDark,
    lineHeight: 16,
  },
  trendingSection: {
    marginTop: 22,
    marginBottom: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginBottom: 12,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.ink,
    letterSpacing: -0.4,
  },
  sectionSub: {
    fontSize: 12,
    color: colors.muted,
    marginTop: 1,
  },
  sectionHint: {
    fontSize: 12,
    color: colors.muted,
  },
  sectionIcon: {
    fontSize: 20,
    color: colors.accent,
  },
  dishRow: {
    paddingLeft: 20,
    paddingRight: 8,
    gap: 12,
  },
  dishCard: {
    width: 164,
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 1,
  },
  dishCardNarrow: {
    width: 148,
  },
  dishImage: {
    width: '100%',
    height: 96,
    borderRadius: 11,
    backgroundColor: colors.surfaceMuted,
    marginBottom: 8,
  },
  aiTag: {
    position: 'absolute',
    top: 14,
    left: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(25,25,25,0.82)',
    borderRadius: 999,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  aiTagIcon: {
    fontSize: 9,
    color: '#ffd166',
  },
  aiTagText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#fff',
  },
  dishName: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.ink,
    marginBottom: 2,
  },
  dishRestaurant: {
    fontSize: 11,
    color: colors.soft,
    marginBottom: 4,
  },
  dishReason: {
    fontSize: 10,
    color: colors.muted,
    marginBottom: 6,
  },
  dishPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dishPrice: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.accent,
  },
  dishRating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dishStar: {
    fontSize: 10,
    color: colors.star,
    marginRight: 2,
  },
  dishRatingText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.ink,
  },
  loadingBox: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 13,
    color: colors.soft,
  },
  emptyBox: {
    alignItems: 'center',
    paddingVertical: 48,
    paddingHorizontal: 32,
  },
  emptyIcon: {
    fontSize: 36,
    color: colors.muted,
    marginBottom: 10,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.ink,
    marginBottom: 4,
  },
  emptyText: {
    fontSize: 13,
    color: colors.soft,
    textAlign: 'center',
  },
  footerNote: {
    textAlign: 'center',
    fontSize: 11,
    color: colors.muted,
    marginTop: 12,
    paddingHorizontal: 20,
    lineHeight: 16,
  },
  /* District sheet */
  sheetOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  sheet: {
    width: '100%',
    maxWidth: 520,
    maxHeight: '84%',
    backgroundColor: colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 18,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  sheetTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: colors.ink,
    letterSpacing: -0.4,
  },
  sheetSub: {
    fontSize: 12,
    color: colors.soft,
    marginTop: 3,
    lineHeight: 17,
  },
  sheetClose: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetCloseIcon: {
    fontSize: 18,
    color: colors.ink,
  },
  sheetBody: {
    paddingHorizontal: 20,
    paddingBottom: 28,
  },
  sheetGroup: {
    marginBottom: 16,
  },
  sheetGroupTitle: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: colors.muted,
    marginBottom: 8,
  },
  sheetGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  sheetChip: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  sheetChipActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  sheetChipText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.ink,
  },
  sheetChipCount: {
    fontSize: 10,
    color: colors.muted,
    marginTop: 1,
  },
  sheetChipTextActive: {
    color: '#fff',
  },
  sheetAllButton: {
    alignItems: 'center',
    backgroundColor: colors.ink,
    borderRadius: 999,
    paddingVertical: 13,
    marginTop: 4,
  },
  sheetAllButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '800',
  },
});

export default SearchScreen;

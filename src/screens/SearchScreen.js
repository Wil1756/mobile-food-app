import React, { useEffect, useMemo, useRef, useState } from 'react';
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
import WebHeader from '../components/WebHeader';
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

const HERO_SPREAD = require('../../assets/food/hero.jpg');
const HERO_LUWOMBO = require('../../assets/food/luwombo.jpg');
const HERO_FISH = require('../../assets/food/fish.jpg');
const HERO_MUCHOMO = require('../../assets/food/muchomo.jpg');
const HERO_ROLEX = require('../../assets/food/rolex.jpg');
const HERO_MATOOKE = require('../../assets/food/matooke-groundnut.jpg');
const HERO_IMAGES = [HERO_SPREAD, HERO_LUWOMBO, HERO_FISH, HERO_MUCHOMO, HERO_ROLEX, HERO_MATOOKE];

const MAX_WIDTH = 1180;
const PADDING = 24;
const DISH_GAP = 14;

const FEATURES = [
  { icon: 'ribbon-outline', title: 'Top local kitchens', sub: 'Every kitchen rated 4.6 or higher.' },
  { icon: 'map-outline', title: 'District to district', sub: 'From Kampala to Karamoja.' },
  { icon: 'pricetag-outline', title: 'Real menu prices', sub: 'Pay in UGX, no surprises.' },
];

const SearchScreen = ({ route }) => {
  const navigation = useNavigation();
  const { width } = useWindowDimensions();
  const contentWidth = Math.max(280, Math.min(width, MAX_WIDTH) - PADDING * 2);
  const isDesktop = contentWidth >= 860;
  const heroHeight = isDesktop ? 620 : 580;
  const dishCols = contentWidth >= 940 ? 4 : contentWidth >= 660 ? 3 : contentWidth >= 420 ? 2 : 1;
  const dishWidth = Math.floor((contentWidth - DISH_GAP * (dishCols - 1)) / dishCols);

  const [term, setTerm] = useState('');
  const [category, setCategory] = useState('All');
  const [region, setRegion] = useState('all');
  const [district, setDistrict] = useState('all');
  const [craving, setCraving] = useState('');
  const [cravingQuery, setCravingQuery] = useState('');
  const [aiResults, setAiResults] = useState([]);
  const [showDistricts, setShowDistricts] = useState(false);
  const scrollRef = useRef(null);
  const containerY = useRef(0);
  const kitchensY = useRef(0);
  const dishesY = useRef(0);
  const pendingSection = useRef(null);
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
    return pool.slice(0, dishCols * 2);
  }, [region, district, dishCols]);

  const aiPicks = useMemo(() => getAiPicks({ region, district, limit: dishCols }), [region, district, dishCols]);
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
      scrollRef.current?.scrollTo({ y: 640, animated: true });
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
  const activeNav =
    route.params?.section === 'kitchens'
      ? 'kitchens'
      : route.params?.section === 'dishes'
        ? 'dishes'
        : 'home';

  const scrollToSection = (section) => {
    if (section === 'top') {
      scrollRef.current?.scrollTo({ y: 0, animated: true });
      return;
    }
    const relY = section === 'kitchens' ? kitchensY.current : dishesY.current;
    if (relY > 0) {
      const headerOffset = width < 760 ? 60 : 68;
      scrollRef.current?.scrollTo({
        y: Math.max(containerY.current + relY - headerOffset, 0),
        animated: true,
      });
    }
  };

  const handleKitchensLayout = (event) => {
    kitchensY.current = event.nativeEvent.layout.y;
    if (pendingSection.current === 'kitchens') {
      pendingSection.current = null;
      requestAnimationFrame(() => scrollToSection('kitchens'));
    }
  };

  const handleDishesLayout = (event) => {
    dishesY.current = event.nativeEvent.layout.y;
    if (pendingSection.current === 'dishes') {
      pendingSection.current = null;
      requestAnimationFrame(() => scrollToSection('dishes'));
    }
  };

  useEffect(() => {
    const section = route.params?.section;
    if (!section) return undefined;
    if (section === 'top') {
      scrollToSection('top');
      return undefined;
    }
    if (section === 'dishes') {
      setCategory('All');
      setTerm('');
      searchApi('');
      setCravingQuery('');
      setAiResults([]);
    }
    pendingSection.current = section;
    const timer = setTimeout(() => {
      const relY = section === 'kitchens' ? kitchensY.current : dishesY.current;
      if (relY > 0 && containerY.current > 0) {
        pendingSection.current = null;
        scrollToSection(section);
      }
    }, section === 'dishes' ? 360 : 240);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route.params?.section, route.params?.t, searchApi]);

  useEffect(() => {
    const section = pendingSection.current;
    if (!section || isLoading) return undefined;
    const timer = setTimeout(() => {
      if (pendingSection.current !== section) return;
      const relY = section === 'kitchens' ? kitchensY.current : dishesY.current;
      if (relY > 0 && containerY.current > 0) {
        pendingSection.current = null;
        scrollToSection(section);
      }
    }, 160);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading, showTrending, filteredResults.length, trending.length, route.params?.t]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        ref={scrollRef}
        style={styles.viewStyle}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
      >
        <WebHeader active={activeNav} />

        {/* Hero */}
        <View style={styles.heroSection}>
          <HeroReel
            images={HERO_IMAGES}
            interval={4200}
            style={[styles.heroReel, { height: heroHeight }]}
          >
            <View style={styles.heroTint} />
            <View style={[styles.heroInner, isDesktop && styles.heroInnerDesktop]}>
              <View style={styles.container}>
                <View style={styles.kickerPill}>
                  <Ionicons name="ribbon" style={styles.kickerIcon} />
                  <Text style={styles.kickerText}>THE PEARL OF AFRICAN DISHES</Text>
                </View>
                <Text style={[styles.heroTitle, isDesktop && styles.heroTitleDesktop]}>
                  The pearl of{'\n'}African dishes.
                </Text>
                <Text style={styles.heroSub}>
                  Order from Uganda&apos;s best local kitchens. Rolex in Jinja, malewa in Mbale,
                  eshabwe in Mbarara. District to district.
                </Text>
                <View style={styles.searchWrap}>
                  <SearchBar
                    term={term}
                    onTermChange={setTerm}
                    onTermSubmit={() => searchApi(term)}
                  />
                </View>
                <View style={styles.heroActions}>
                  <PressableScale
                    style={styles.heroPrimaryBtn}
                    onPress={openDistrictSheet}
                    accessibilityRole="button"
                    accessibilityLabel="Explore all districts in Uganda"
                  >
                    <Text style={styles.heroPrimaryBtnText}>Explore all districts</Text>
                    <Ionicons name="arrow-forward" style={styles.heroPrimaryBtnIcon} />
                  </PressableScale>
                  <PressableScale
                    style={styles.heroSecondaryBtn}
                    onPress={() => scrollToSection('kitchens')}
                    accessibilityRole="button"
                    accessibilityLabel="Browse kitchens"
                  >
                    <Ionicons name="restaurant-outline" style={styles.heroSecondaryBtnIcon} />
                    <Text style={styles.heroSecondaryBtnText}>Browse kitchens</Text>
                  </PressableScale>
                </View>
                <View style={styles.heroStatsRow}>
                  <View style={styles.heroStat}>
                    <Text style={styles.heroStatValue}>{DEMO_BUSINESSES.length}</Text>
                    <Text style={styles.heroStatLabel}>local kitchens</Text>
                  </View>
                  <View style={styles.heroStatDivider} />
                  <View style={styles.heroStat}>
                    <Text style={styles.heroStatValue}>
                      {new Set(DEMO_BUSINESSES.map((i) => i.district)).size}
                    </Text>
                    <Text style={styles.heroStatLabel}>districts</Text>
                  </View>
                  <View style={styles.heroStatDivider} />
                  <View style={styles.heroStat}>
                    <Text style={styles.heroStatValue}>4.6+</Text>
                    <Text style={styles.heroStatLabel}>top rated</Text>
                  </View>
                </View>
              </View>
            </View>
          </HeroReel>
        </View>

        <View
          style={styles.container}
          onLayout={(event) => {
            containerY.current = event.nativeEvent.layout.y;
          }}
        >
          {/* Feature strip */}
          <Reveal delay={130}>
            <View style={styles.featureStrip}>
              {FEATURES.map((item) => (
                <View key={item.title} style={styles.feature}>
                  <View style={styles.featureIconWrap}>
                    <Ionicons name={item.icon} style={styles.featureIcon} />
                  </View>
                  <Text style={styles.featureTitle}>{item.title}</Text>
                  <Text style={styles.featureSub}>{item.sub}</Text>
                </View>
              ))}
            </View>
          </Reveal>

          {/* Categories */}
          <Reveal delay={160}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Craving something?</Text>
            </View>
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

          {/* Region / district pickers */}
          <Reveal delay={185}>
            <Text style={styles.pickerLabel}>Where are you eating?</Text>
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
                      <Text style={[styles.districtChipText, active && styles.districtChipTextActive]}>
                        {item}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
            )}
          </Reveal>

          {/* AI craving finder */}
          <Reveal delay={210}>
            <View style={[styles.aiCard, isDesktop && styles.aiCardDesktop]}>
              <View style={styles.aiHeader}>
                <View style={styles.aiIconWrap}>
                  <Ionicons name="flash" style={styles.aiIcon} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.aiTitle}>Order with AI</Text>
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
                      ? `AI picks for "${cravingQuery}"`
                      : `No strong match for "${cravingQuery}"`}
                  </Text>
                  {aiResults.length === 0 ? (
                    <Text style={styles.aiEmpty}>
                      Try a dish name, a district, a budget like &quot;under 10k&quot;, or &quot;vegetarian&quot;.
                    </Text>
                  ) : (
                    aiResults.map((dish, index) => (
                      <Reveal key={`${dish.restaurantId}-${dish.name}`} delay={Math.min(index, 4) * 30}>
                        <Pressable style={styles.aiResultRow} onPress={() => openDish(dish)}>
                          <Image source={dish.image} style={styles.aiResultImage} resizeMode="cover" />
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
            <Reveal delay={230}>
              <View style={styles.trendingSection}>
                <View style={styles.sectionHeaderRow}>
                  <View>
                    <Text style={styles.sectionTitle}>Picked for you</Text>
                    <Text style={styles.sectionSub}>Top dishes in {areaLabel}</Text>
                  </View>
                  <View style={styles.pickPill}>
                    <Ionicons name="flash" style={styles.pickPillIcon} />
                    <Text style={styles.pickPillText}>AI</Text>
                  </View>
                </View>
                <View style={styles.dishGrid}>
                  {aiPicks.map((dish, index) => (
                    <Reveal key={`${dish.restaurantId}-${dish.name}`} delay={Math.min(index, 4) * 35}>
                      <PressableScale
                        style={[styles.dishCard, { width: dishWidth }]}
                        onPress={() => openDish(dish)}
                        accessibilityRole="button"
                        accessibilityLabel={`${dish.name} at ${dish.restaurantName}`}
                      >
                        <Image source={dish.image} style={styles.dishImage} resizeMode="cover" />
                        <View style={styles.aiTag}>
                          <Ionicons name="flash" style={styles.aiTagIcon} />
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
                </View>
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
              <Text style={styles.emptyText}>Try another dish, kitchen, or district in Uganda.</Text>
            </View>
          ) : (
            <>
              {showTrending && trending.length > 0 && (
                <View onLayout={handleDishesLayout}>
                  <Reveal delay={250}>
                    <View style={styles.trendingSection}>
                    <View style={styles.sectionHeaderRow}>
                      <View>
                        <Text style={styles.sectionTitle}>Dishes people love</Text>
                        <Text style={styles.sectionSub}>Across {areaLabel}</Text>
                      </View>
                      <Text style={styles.sectionHint}>Tap to view</Text>
                    </View>
                    <View style={styles.dishGrid}>
                      {trending.map((dish, index) => (
                        <Reveal key={`${dish.restaurantId}-${dish.name}`} delay={Math.min(index, 4) * 35}>
                          <PressableScale
                            style={[styles.dishCard, { width: dishWidth }]}
                            onPress={() => openDish(dish)}
                            accessibilityRole="button"
                            accessibilityLabel={`${dish.name} at ${dish.restaurantName}`}
                          >
                            <Image source={dish.image} style={styles.dishImage} resizeMode="cover" />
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
                    </View>
                    </View>
                  </Reveal>
                </View>
              )}

              <View onLayout={handleKitchensLayout}>
                <ResultsList
                  title={
                    category === 'All'
                      ? `Top-rated kitchens in ${areaLabel}`
                      : `${category} in ${areaLabel}`
                  }
                  subtitle={`${filteredResults.length} kitchens · 4.6+ rated`}
                  results={filteredResults}
                />
              </View>
            </>
          )}

          <Text style={styles.footerNote}>
            Prices in UGX · {DEMO_BUSINESSES.length} curated top-rated kitchens across{' '}
            {new Set(DEMO_BUSINESSES.map((item) => item.district)).size} districts of Uganda
          </Text>
        </View>
      </ScrollView>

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
                <Text style={styles.sheetSub}>Pick a district to see its top-rated kitchens.</Text>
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
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.sheetBody}>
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
                            <Text style={[styles.sheetChipText, active && styles.sheetChipTextActive]}>
                              {name}
                            </Text>
                            <Text style={[styles.sheetChipCount, active && styles.sheetChipTextActive]}>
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
    backgroundColor: colors.canvas,
  },
  viewStyle: {
    flex: 1,
    backgroundColor: colors.canvas,
  },
  content: {
    paddingBottom: 40,
  },
  container: {
    width: '100%',
    maxWidth: MAX_WIDTH,
    alignSelf: 'center',
    paddingHorizontal: PADDING,
  },
  /* Hero */
  heroSection: {
    width: '100%',
    backgroundColor: colors.ink,
  },
  heroReel: {
    width: '100%',
  },
  heroTint: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(6, 24, 14, 0.52)',
  },
  heroInner: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 28,
  },
  heroInnerDesktop: {
    paddingVertical: 64,
  },
  kickerPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.28)',
    borderRadius: 999,
    paddingHorizontal: 13,
    paddingVertical: 7,
    marginBottom: 16,
  },
  kickerIcon: {
    fontSize: 12,
    color: '#ffd166',
  },
  kickerText: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.1,
    color: '#ffffff',
  },
  heroTitle: {
    fontSize: 42,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: -1.6,
    lineHeight: 45,
    marginBottom: 12,
    maxWidth: 760,
    textShadowColor: 'rgba(0,0,0,0.45)',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 14,
  },
  heroTitleDesktop: {
    fontSize: 76,
    lineHeight: 76,
    letterSpacing: -2.8,
  },
  heroSub: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    lineHeight: 24,
    fontWeight: '500',
    maxWidth: 620,
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 8,
  },
  searchWrap: {
    marginTop: 22,
    maxWidth: 580,
  },
  heroActions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
    gap: 12,
    flexWrap: 'wrap',
  },
  heroPrimaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 999,
    paddingHorizontal: 20,
    paddingVertical: 13,
  },
  heroPrimaryBtnText: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '900',
  },
  heroPrimaryBtnIcon: {
    color: colors.ink,
    fontSize: 15,
    marginLeft: 7,
  },
  heroSecondaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.65)',
    borderRadius: 999,
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: 'rgba(0,0,0,0.18)',
  },
  heroSecondaryBtnIcon: {
    color: '#ffffff',
    fontSize: 16,
  },
  heroSecondaryBtnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '900',
  },
  heroStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 16,
    marginTop: 26,
  },
  heroStat: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  heroStatValue: {
    fontSize: 20,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: -0.5,
  },
  heroStatLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.78)',
  },
  heroStatDivider: {
    width: 1,
    height: 18,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  /* Feature strip */
  featureStrip: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 28,
    gap: 20,
  },
  feature: {
    flexGrow: 1,
    flexBasis: 180,
  },
  featureIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  featureIcon: {
    fontSize: 18,
    color: colors.accent,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.ink,
    marginBottom: 3,
  },
  featureSub: {
    fontSize: 12,
    color: colors.muted,
    lineHeight: 17,
  },
  /* Section headers */
  sectionHeader: {
    marginTop: 36,
    marginBottom: 14,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: colors.ink,
    letterSpacing: -0.7,
  },
  sectionSub: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.muted,
    marginTop: 3,
  },
  sectionHint: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.accent,
  },
  pickPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.accentSoft,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  pickPillIcon: {
    fontSize: 11,
    color: colors.accent,
  },
  pickPillText: {
    fontSize: 11,
    fontWeight: '900',
    color: colors.accentDark,
  },
  /* Categories */
  categories: {
    gap: 8,
    paddingRight: 12,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 999,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: colors.line,
  },
  categoryChipActive: {
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
  categoryEmoji: {
    fontSize: 15,
    marginRight: 6,
  },
  categoryLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.ink,
  },
  categoryLabelActive: {
    color: '#fff',
  },
  /* Pickers */
  pickerLabel: {
    marginTop: 32,
    marginBottom: 12,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: colors.muted,
  },
  regionRow: {
    gap: 8,
    paddingRight: 12,
  },
  regionChip: {
    backgroundColor: colors.surface,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderWidth: 1.5,
    borderColor: colors.line,
  },
  regionChipActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  regionChipText: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.ink,
  },
  regionChipTextActive: {
    color: '#fff',
  },
  districtRow: {
    paddingTop: 10,
    gap: 6,
    paddingRight: 12,
  },
  districtChip: {
    backgroundColor: colors.surfaceMuted,
    borderRadius: 999,
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: colors.line,
  },
  districtChipActive: {
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
  districtChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.soft,
  },
  districtChipTextActive: {
    color: '#fff',
  },
  /* AI card */
  aiCard: {
    marginTop: 28,
    borderRadius: 22,
    padding: 18,
    backgroundColor: colors.cream,
    borderWidth: 1,
    borderColor: colors.line,
  },
  aiCardDesktop: {
    maxWidth: 760,
  },
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 12,
  },
  aiIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 12,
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
    fontWeight: '900',
    color: colors.ink,
    letterSpacing: -0.3,
  },
  aiSub: {
    fontSize: 12,
    color: colors.soft,
    lineHeight: 17,
    marginTop: 2,
    fontWeight: '500',
  },
  aiInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  aiInput: {
    flex: 1,
    height: 48,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: colors.ink,
    backgroundColor: colors.surface,
    paddingHorizontal: 16,
    fontSize: 14,
    color: colors.ink,
    fontWeight: '600',
  },
  aiButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiButtonIcon: {
    fontSize: 20,
    color: '#fff',
  },
  aiExamples: {
    paddingTop: 10,
    gap: 6,
  },
  aiExampleChip: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  aiExampleText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.soft,
  },
  aiResults: {
    marginTop: 14,
    gap: 8,
  },
  aiResultsTitle: {
    fontSize: 12,
    fontWeight: '900',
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
    borderColor: colors.line,
    borderRadius: 16,
    padding: 8,
  },
  aiResultImage: {
    width: 56,
    height: 56,
    borderRadius: 12,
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
    fontWeight: '600',
  },
  aiResultReason: {
    fontSize: 10,
    color: colors.muted,
    marginTop: 2,
    lineHeight: 14,
  },
  aiResultPrice: {
    fontSize: 12,
    fontWeight: '900',
    color: colors.accent,
  },
  /* Demo banner */
  demoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: colors.accentSoft,
    borderRadius: 14,
  },
  demoIcon: {
    fontSize: 16,
    color: colors.accent,
    marginRight: 8,
  },
  demoText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    color: colors.accentDark,
    lineHeight: 16,
  },
  /* Dish grid */
  trendingSection: {
    marginTop: 34,
  },
  dishGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: DISH_GAP,
  },
  dishCard: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 8,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 1,
  },
  dishImage: {
    width: '100%',
    height: 130,
    borderRadius: 14,
    backgroundColor: colors.surfaceMuted,
    marginBottom: 9,
  },
  aiTag: {
    position: 'absolute',
    top: 14,
    left: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(13,13,13,0.85)',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  aiTagIcon: {
    fontSize: 9,
    color: '#ffd166',
  },
  aiTagText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#fff',
  },
  dishName: {
    fontSize: 14,
    fontWeight: '900',
    color: colors.ink,
    marginBottom: 2,
  },
  dishRestaurant: {
    fontSize: 12,
    color: colors.soft,
    marginBottom: 4,
    fontWeight: '600',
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
    fontSize: 13,
    fontWeight: '900',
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
    fontWeight: '800',
    color: colors.ink,
  },
  /* States */
  loadingBox: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 13,
    color: colors.soft,
    fontWeight: '600',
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
    fontWeight: '800',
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
    fontSize: 12,
    color: colors.muted,
    marginTop: 28,
    lineHeight: 18,
    fontWeight: '600',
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
    maxWidth: 680,
    maxHeight: '84%',
    backgroundColor: colors.surface,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    paddingTop: 18,
  },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 24,
    paddingBottom: 12,
  },
  sheetTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: colors.ink,
    letterSpacing: -0.5,
  },
  sheetSub: {
    fontSize: 12,
    color: colors.soft,
    marginTop: 3,
    lineHeight: 17,
    fontWeight: '600',
  },
  sheetClose: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetCloseIcon: {
    fontSize: 18,
    color: colors.ink,
  },
  sheetBody: {
    paddingHorizontal: 24,
    paddingBottom: 28,
  },
  sheetGroup: {
    marginBottom: 16,
  },
  sheetGroupTitle: {
    fontSize: 11,
    fontWeight: '900',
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
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: 13,
    paddingVertical: 9,
  },
  sheetChipActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  sheetChipText: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.ink,
  },
  sheetChipCount: {
    fontSize: 10,
    color: colors.muted,
    marginTop: 1,
    fontWeight: '600',
  },
  sheetChipTextActive: {
    color: '#fff',
  },
  sheetAllButton: {
    alignItems: 'center',
    backgroundColor: colors.ink,
    borderRadius: 999,
    paddingVertical: 14,
    marginTop: 4,
  },
  sheetAllButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '800',
  },
});

export default SearchScreen;

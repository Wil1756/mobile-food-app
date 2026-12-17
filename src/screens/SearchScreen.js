import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  SafeAreaView,
  ImageBackground,
  Image,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import ResultsList from '../components/ResultsList';
import SearchBar from '../components/SearchBar';
import useResults from '../hooks/useResults';
import { CATEGORIES, DEMO_BUSINESSES, getTrendingDishes } from '../data/restaurants';
import { colors, formatUGX } from '../theme';

const HERO_IMAGE = require('../../assets/food/hero.jpg');

const SearchScreen = () => {
  const navigation = useNavigation();
  const [term, setTerm] = useState('');
  const [category, setCategory] = useState('All');
  const { searchApi, results, isLoading, isDemo } = useResults();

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

  const filteredResults = results.filter(matchesCategory);
  const hasResults = filteredResults.length > 0;
  const trending = getTrendingDishes(8);
  const showTrending = category === 'All' && !term.trim() && isDemo;

  const handleCategory = (label) => {
    setCategory(label);
    if (label === 'All') {
      setTerm('');
      searchApi('');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.viewStyle}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topBar}>
          <View>
            <View style={styles.locationRow}>
              <Ionicons name="location" style={styles.locationIcon} />
              <Text style={styles.locationLabel}>Deliver to</Text>
            </View>
            <Text style={styles.locationValue}>Kampala, Uganda</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>W</Text>
          </View>
        </View>

        <ImageBackground
          source={HERO_IMAGE}
          style={styles.hero}
          imageStyle={styles.heroImage}
        >
          <View style={styles.heroOverlay}>
            <Text style={styles.heroKicker}>UGANDAN FOOD, DELIVERED</Text>
            <Text style={styles.heroTitle}>Your local favourites, hot at your door.</Text>
            <Text style={styles.heroSub}>
              Rolex, matooke, luwombo, muchomo and more from kitchens across Kampala.
            </Text>
            <Pressable
              style={styles.heroButton}
              onPress={() => handleCategory('All')}
              accessibilityRole="button"
            >
              <Text style={styles.heroButtonText}>Browse kitchens</Text>
              <Ionicons name="arrow-forward" style={styles.heroButtonIcon} />
            </Pressable>
          </View>
        </ImageBackground>

        <View style={styles.searchWrap}>
          <SearchBar
            term={term}
            onTermChange={setTerm}
            onTermSubmit={() => searchApi(term)}
          />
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

        {isDemo && (
          <View style={styles.demoBanner}>
            <Ionicons name="information-circle-outline" style={styles.demoIcon} />
            <Text style={styles.demoText}>
              Showing sample Ugandan kitchens. Add a Yelp API key for live results.
            </Text>
          </View>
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
              Try another dish, kitchen, or area in Kampala.
            </Text>
          </View>
        ) : (
          <>
            {showTrending && (
              <View style={styles.trendingSection}>
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>Dishes people love</Text>
                  <Text style={styles.sectionHint}>Tap to order</Text>
                </View>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.dishRow}
                >
                  {trending.map((dish) => (
                    <Pressable
                      key={`${dish.restaurantId}-${dish.name}`}
                      style={styles.dishCard}
                      onPress={() => {
                        const business = DEMO_BUSINESSES.find(
                          (item) => item.id === dish.restaurantId
                        );
                        navigation.navigate('Results', {
                          id: dish.restaurantId,
                          business,
                        });
                      }}
                      accessibilityRole="button"
                      accessibilityLabel={`${dish.name} at ${dish.restaurantName}`}
                    >
                      <Image source={dish.image} style={styles.dishImage} />
                      <Text style={styles.dishName} numberOfLines={1}>
                        {dish.name}
                      </Text>
                      <Text style={styles.dishRestaurant} numberOfLines={1}>
                        {dish.restaurantName}
                      </Text>
                      <View style={styles.dishPriceRow}>
                        <Text style={styles.dishPrice}>{formatUGX(dish.price)}</Text>
                        <View style={styles.dishRating}>
                          <Ionicons name="star" style={styles.dishStar} />
                          <Text style={styles.dishRatingText}>{dish.rating}</Text>
                        </View>
                      </View>
                    </Pressable>
                  ))}
                </ScrollView>
              </View>
            )}

            <ResultsList
              title={category === 'All' ? 'Popular near you' : `${category} near you`}
              subtitle={`${filteredResults.length} kitchens`}
              results={filteredResults}
            />
          </>
        )}

        <Text style={styles.footerNote}>
          Prices in UGX · Delivery across Kampala and Wakiso
        </Text>
      </ScrollView>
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
    paddingBottom: 36,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 12,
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
  heroImage: {
    borderRadius: 20,
  },
  heroOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 18,
    backgroundColor: 'rgba(0, 0, 0, 0.42)',
  },
  heroKicker: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    color: '#ffd9d4',
    marginBottom: 6,
  },
  heroTitle: {
    fontSize: 25,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: -0.6,
    lineHeight: 30,
    marginBottom: 6,
  },
  heroSub: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 18,
    marginBottom: 12,
    maxWidth: 300,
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
  categories: {
    paddingHorizontal: 20,
    paddingTop: 16,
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
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.ink,
    letterSpacing: -0.4,
  },
  sectionHint: {
    fontSize: 12,
    color: colors.muted,
  },
  dishRow: {
    paddingLeft: 20,
    paddingRight: 8,
    gap: 12,
  },
  dishCard: {
    width: 150,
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
  dishImage: {
    width: '100%',
    height: 92,
    borderRadius: 11,
    backgroundColor: colors.surfaceMuted,
    marginBottom: 8,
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
    marginTop: 8,
    paddingHorizontal: 20,
  },
});

export default SearchScreen;

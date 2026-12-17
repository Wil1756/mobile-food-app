import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ResultsList from '../components/ResultsList';
import SearchBar from '../components/SearchBar';
import useResults from '../hooks/useResults';
import { colors } from '../theme';

const PRICE_SECTIONS = [
  { price: '$', title: 'Budget friendly' },
  { price: '$$', title: 'Mid range' },
  { price: '$$$', title: 'Treat yourself' },
];

const SearchScreen = () => {
  const [term, setTerm] = useState('');
  const { searchApi, results, isLoading, isDemo } = useResults();

  const filterResultsByPrice = (price) =>
    results.filter((result) => result.price === price);

  const hasResults = results.length > 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.viewStyle}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.kicker}>San Jose, CA</Text>
          <Text style={styles.title}>Find your next meal</Text>
          <Text style={styles.subtitle}>
            Search restaurants by name, cuisine, or dish.
          </Text>
        </View>

        <SearchBar
          term={term}
          onTermChange={setTerm}
          onTermSubmit={() => searchApi(term)}
        />

        {isDemo && (
          <View style={styles.demoBanner}>
            <Ionicons name="information-circle-outline" style={styles.demoIcon} />
            <Text style={styles.demoText}>
              Showing sample places. Add a Yelp API key for live results.
            </Text>
          </View>
        )}

        {isLoading ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color={colors.accent} />
            <Text style={styles.loadingText}>Finding places...</Text>
          </View>
        ) : !hasResults ? (
          <View style={styles.emptyBox}>
            <Ionicons name="restaurant-outline" style={styles.emptyIcon} />
            <Text style={styles.emptyTitle}>No places found</Text>
            <Text style={styles.emptyText}>
              Try a different name, cuisine, or dish.
            </Text>
          </View>
        ) : (
          <View style={styles.sections}>
            {PRICE_SECTIONS.map((section) => (
              <ResultsList
                key={section.price}
                title={section.title}
                results={filterResultsByPrice(section.price)}
              />
            ))}
          </View>
        )}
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
    paddingBottom: 32,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 16,
  },
  kicker: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: colors.accent,
    marginBottom: 6,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: colors.ink,
    letterSpacing: -0.6,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: colors.soft,
    lineHeight: 20,
  },
  demoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 12,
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
    color: colors.accent,
    lineHeight: 16,
  },
  sections: {
    marginTop: 20,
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
});

export default SearchScreen;

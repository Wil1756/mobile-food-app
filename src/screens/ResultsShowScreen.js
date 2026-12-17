import React, { useState, useEffect, useCallback } from 'react';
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
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import yelp, { hasYelpKey } from '../api/yelp';
import { findDemoBusiness } from '../data/restaurants';
import { colors } from '../theme';

const ResultsShowScreen = ({ route }) => {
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
      setError('We could not load this place.');
    }
    setIsLoading(false);
  }, [business, id]);

  useEffect(() => {
    getResult();
  }, [getResult]);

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
        <Text style={styles.errorText}>{error || 'Place not found.'}</Text>
      </SafeAreaView>
    );
  }

  const address = result.location?.display_address?.join(', ');
  const categories = result.categories?.map((category) => category.title).join(' · ');
  const photos = result.photos || [];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Image
          source={{ uri: result.image_url }}
          style={styles.heroImage}
          accessibilityLabel={`${result.name} photo`}
        />

        <View style={styles.body}>
          <Text style={styles.name}>{result.name}</Text>

          <View style={styles.ratingRow}>
            <Ionicons name="star" style={styles.starIcon} />
            <Text style={styles.rating}>{result.rating}</Text>
            <Text style={styles.reviews}>({result.review_count} reviews)</Text>
            {result.price ? <Text style={styles.price}>{result.price}</Text> : null}
          </View>

          {categories ? <Text style={styles.categories}>{categories}</Text> : null}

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

          {result.url ? (
            <Pressable
              style={styles.yelpButton}
              onPress={() => Linking.openURL(result.url)}
              accessibilityRole="link"
            >
              <Text style={styles.yelpButtonText}>View on Yelp</Text>
              <Ionicons name="arrow-forward" style={styles.yelpButtonIcon} />
            </Pressable>
          ) : null}

          {photos.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Photos</Text>
              <View style={styles.photoGrid}>
                {photos.map((photo) => (
                  <Image
                    key={photo}
                    source={{ uri: photo }}
                    style={styles.photo}
                    accessibilityLabel={`${result.name} photo`}
                  />
                ))}
              </View>
            </>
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
  scroll: {
    flex: 1,
  },
  content: {
    paddingBottom: 32,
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
  },
  heroImage: {
    width: '100%',
    height: 230,
    backgroundColor: colors.line,
  },
  body: {
    padding: 20,
  },
  name: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.ink,
    letterSpacing: -0.5,
    marginBottom: 8,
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
    fontWeight: '700',
    color: colors.ink,
    marginRight: 6,
  },
  reviews: {
    fontSize: 13,
    color: colors.soft,
  },
  price: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.success,
    marginLeft: 8,
  },
  categories: {
    fontSize: 13,
    color: colors.soft,
    marginBottom: 14,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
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
  },
  yelpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
    borderRadius: 12,
    paddingVertical: 12,
    marginTop: 10,
  },
  yelpButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
  yelpButtonIcon: {
    color: '#fff',
    fontSize: 16,
    marginLeft: 6,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.ink,
    marginTop: 24,
    marginBottom: 10,
  },
  photoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  photo: {
    width: '48%',
    aspectRatio: 1.4,
    borderRadius: 12,
    backgroundColor: colors.line,
  },
});

export default ResultsShowScreen;

import React, { useEffect, useRef, useState } from 'react';
import { Animated, AccessibilityInfo, Easing, Platform, StyleSheet, View } from 'react-native';

const useNativeDriver = Platform.OS !== 'web';

/**
 * Quick crossfade photo reel with a slow zoom, like a short film clip.
 * Used on the home hero so food photos and people serving food move right away.
 * It honors the device "reduce motion" setting and shows the first photo only.
 */
const HeroReel = ({ images, children, style, interval = 3000 }) => {
  const count = images.length;
  const [index, setIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const opacities = useRef(images.map((_, i) => new Animated.Value(i === 0 ? 1 : 0))).current;
  const zooms = useRef(images.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    let mounted = true;
    if (AccessibilityInfo.isReduceMotionEnabled) {
      AccessibilityInfo.isReduceMotionEnabled()
        .then((enabled) => {
          if (mounted) setReduceMotion(Boolean(enabled));
        })
        .catch(() => {});
    }
    const subscription = AccessibilityInfo.addEventListener?.('reduceMotionChanged', (enabled) => {
      setReduceMotion(Boolean(enabled));
    });
    return () => {
      mounted = false;
      subscription?.remove?.();
    };
  }, []);

  useEffect(() => {
    if (count < 2 || reduceMotion) return undefined;

    const timer = setInterval(() => {
      setIndex((current) => {
        const next = (current + 1) % count;
        zooms[next].setValue(0);
        Animated.timing(opacities[next], {
          toValue: 1,
          duration: 480,
          easing: Easing.out(Easing.cubic),
          useNativeDriver,
        }).start();
        Animated.timing(opacities[current], {
          toValue: 0,
          duration: 480,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver,
        }).start();
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [count, interval, reduceMotion, opacities, zooms]);

  useEffect(() => {
    if (reduceMotion || count === 0) return undefined;
    zooms[index].setValue(0);
    const zoom = Animated.timing(zooms[index], {
      toValue: 1,
      duration: interval + 800,
      easing: Easing.linear,
      useNativeDriver,
    });
    zoom.start();
    return () => zoom.stop();
  }, [index, interval, reduceMotion, count, zooms]);

  return (
    <View style={[styles.container, style]}>
      {images.map((source, i) => {
        const scale = zooms[i].interpolate({
          inputRange: [0, 1],
          outputRange: [1.02, 1.12],
        });
        return (
          <Animated.Image
            key={i}
            source={source}
            resizeMode="cover"
            style={[styles.image, { opacity: opacities[i], transform: [{ scale }] }]}
          />
        );
      })}

      {count > 1 && !reduceMotion ? (
        <View style={styles.dots} pointerEvents="none">
          {images.map((_, i) => (
            <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
          ))}
        </View>
      ) : null}

      <View style={styles.content}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  image: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  content: {
    flex: 1,
  },
  dots: {
    position: 'absolute',
    top: 14,
    right: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.45)',
  },
  dotActive: {
    width: 16,
    backgroundColor: '#ffffff',
  },
});

export default HeroReel;

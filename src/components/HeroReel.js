import React, { useEffect, useRef, useState } from 'react';
import { Animated, AccessibilityInfo, Easing, Platform, StyleSheet, View } from 'react-native';

const useNativeDriver = Platform.OS !== 'web';

/**
 * Full-bleed moving photo backdrop: slow crossfade, a gentle pan and a slow zoom.
 * Used on the home hero so the food stays in motion like a short film clip.
 * It honors the device "reduce motion" setting and shows the first photo only.
 */
const HeroReel = ({
  images,
  children,
  style,
  interval = 4200,
  fadeDuration = 1100,
  dotsStyle,
}) => {
  const count = images.length;
  const [index, setIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const opacities = useRef(images.map((_, i) => new Animated.Value(i === 0 ? 1 : 0))).current;
  const moves = useRef(images.map(() => new Animated.Value(0))).current;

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
        moves[next].setValue(0);
        Animated.parallel([
          Animated.timing(opacities[next], {
            toValue: 1,
            duration: fadeDuration,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver,
          }),
          Animated.timing(opacities[current], {
            toValue: 0,
            duration: fadeDuration,
            easing: Easing.inOut(Easing.quad),
            useNativeDriver,
          }),
        ]).start();
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [count, interval, fadeDuration, reduceMotion, opacities, moves]);

  useEffect(() => {
    if (reduceMotion || count === 0) return undefined;
    moves[index].setValue(0);
    const move = Animated.timing(moves[index], {
      toValue: 1,
      duration: interval + fadeDuration + 600,
      easing: Easing.linear,
      useNativeDriver,
    });
    move.start();
    return () => move.stop();
  }, [index, interval, fadeDuration, reduceMotion, count, moves]);

  return (
    <View style={[styles.container, style]}>
      {images.map((source, i) => {
        const scale = moves[i].interpolate({
          inputRange: [0, 1],
          outputRange: [1.06, 1.17],
        });
        const direction = i % 2 === 0 ? 1 : -1;
        const translateX = moves[i].interpolate({
          inputRange: [0, 1],
          outputRange: [-14 * direction, 14 * direction],
        });
        const translateY = moves[i].interpolate({
          inputRange: [0, 1],
          outputRange: [8 * direction, -8 * direction],
        });
        return (
          <Animated.Image
            key={i}
            source={source}
            resizeMode="cover"
            style={[
              styles.image,
              {
                opacity: opacities[i],
                transform: [{ scale }, { translateX }, { translateY }],
              },
            ]}
          />
        );
      })}

      {count > 1 && !reduceMotion ? (
        <View style={[styles.dots, dotsStyle]} pointerEvents="none">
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
    bottom: 18,
    right: 22,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.45)',
  },
  dotActive: {
    width: 22,
    backgroundColor: '#ffffff',
  },
});

export default HeroReel;

import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Platform } from 'react-native';

const useNativeDriver = Platform.OS !== 'web';

/**
 * Quick fade and small lift on mount.
 * Kept short (about 0.3s and 10px) so content settles fast and never drags.
 */
const Reveal = ({ children, delay = 0, distance = 10, duration = 300, style }) => {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration,
      delay,
      easing: Easing.out(Easing.cubic),
      useNativeDriver,
    });
    animation.start();
    return () => animation.stop();
  }, [delay, duration, progress]);

  const translateY = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [distance, 0],
  });

  return (
    <Animated.View style={[style, { opacity: progress, transform: [{ translateY }] }]}>
      {children}
    </Animated.View>
  );
};

export default Reveal;

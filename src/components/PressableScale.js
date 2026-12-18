import React, { useRef } from 'react';
import { Animated, Platform, Pressable } from 'react-native';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const useNativeDriver = Platform.OS !== 'web';

/**
 * A Pressable that dips slightly on touch, like a button press on a spacecraft console.
 */
const PressableScale = ({
  children,
  style,
  scaleTo = 0.96,
  onPressIn,
  onPressOut,
  ...rest
}) => {
  const scale = useRef(new Animated.Value(1)).current;

  const animateTo = (toValue) => {
    Animated.spring(scale, {
      toValue,
      speed: 30,
      bounciness: 5,
      useNativeDriver,
    }).start();
  };

  return (
    <AnimatedPressable
      {...rest}
      style={[style, { transform: [{ scale }] }]}
      onPressIn={(event) => {
        animateTo(scaleTo);
        if (onPressIn) onPressIn(event);
      }}
      onPressOut={(event) => {
        animateTo(1);
        if (onPressOut) onPressOut(event);
      }}
    >
      {children}
    </AnimatedPressable>
  );
};

export default PressableScale;

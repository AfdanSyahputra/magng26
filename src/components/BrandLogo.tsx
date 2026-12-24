import React from 'react';
import { View, Image, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { GDS_GRADIENTS } from '../theme/colors';

interface BrandLogoProps {
  size?: number;
  ring?: boolean;
  ringWidth?: number;
  style?: ViewStyle;
}

// assets/logo-gds.png is 336x743 with the circular swirl centered at (167.5, 371) and diameter ~222px.
export default function BrandLogo({
  size = 40,
  ring = true,
  ringWidth = 2,
  style,
}: BrandLogoProps) {
  const innerSize = ring ? size - ringWidth * 2 : size;
  // Scale slightly so the swirl fills the circular badge cleanly with subtle white breathing room.
  const imgWidth = innerSize * (336 / 238);
  const imgHeight = innerSize * (743 / 238);

  const circleContent = (
    <View
      style={[
        styles.circle,
        {
          width: innerSize,
          height: innerSize,
          borderRadius: innerSize / 2,
        },
      ]}
    >
      <Image
        source={require('../../assets/logo-gds.png')}
        style={{
          width: imgWidth,
          height: imgHeight,
          resizeMode: 'contain',
        }}
      />
    </View>
  );

  if (!ring) {
    return <View style={[style, { width: size, height: size }]}>{circleContent}</View>;
  }

  return (
    <LinearGradient
      colors={GDS_GRADIENTS.brand}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[
        styles.ring,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          padding: ringWidth,
        },
        style,
      ]}
    >
      {circleContent}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  ring: {
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  circle: {
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
});

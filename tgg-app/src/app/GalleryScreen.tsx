import React from 'react';
import { View, ImageBackground, ScrollView } from 'react-native';
import { Text } from '../components/shared/Text';
import { categories } from '../data/demoData';
import { colors, spacing } from '../theme/tokens';

export function GalleryScreen() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }} contentContainerStyle={{ padding: spacing.lg }}>
      <Text weight="bold" style={{ fontSize: 22, marginBottom: spacing.md }}>Aperçu des spécialités</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md }}>
        {categories.map((c) => (
          <View key={c.key} style={{ width: '47%', borderRadius: 16, overflow: 'hidden', backgroundColor: colors.surface }}>
            <ImageBackground source={c.image} style={{ width: '100%', height: 140 }} resizeMode="cover">
              <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: spacing.sm, backgroundColor: 'rgba(0,0,0,0.35)' }}>
                <Text weight="bold" style={{ color: '#fff' }}>{c.name}</Text>
              </View>
            </ImageBackground>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}



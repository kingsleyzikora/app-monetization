import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import BannerAdComponent from '../components/BannerAdComponent';

const { width } = Dimensions.get('window');

const CATEGORIES = [
  { id: '1', name: 'Nature', emoji: '🌿', gradient: ['#11998e', '#38ef7d'] },
  { id: '2', name: 'Abstract', emoji: '🎨', gradient: ['#667eea', '#764ba2'] },
  { id: '3', name: 'Minimal', emoji: '⬜', gradient: ['#434343', '#000000'] },
  { id: '4', name: 'Space', emoji: '🌌', gradient: ['#0f2027', '#203a43', '#2c5364'] },
  { id: '5', name: 'Animals', emoji: '🦁', gradient: ['#f12711', '#f5af19'] },
  { id: '6', name: 'City', emoji: '🏙️', gradient: ['#141e30', '#243b55'] },
  { id: '7', name: 'Ocean', emoji: '🌊', gradient: ['#2e3192', '#1bffff'] },
  { id: '8', name: 'Mountains', emoji: '⛰️', gradient: ['#614385', '#516395'] },
];

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Explore Categories</Text>
          <Text style={styles.subtitle}>Choose your perfect wallpaper</Text>
        </View>

        <View style={styles.grid}>
          {CATEGORIES.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={styles.cardWrapper}
              onPress={() =>
                navigation.navigate('Category', {
                  categoryId: category.id,
                  categoryName: category.name,
                })
              }
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={category.gradient}
                style={styles.card}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Text style={styles.emoji}>{category.emoji}</Text>
                <Text style={styles.categoryName}>{category.name}</Text>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>

      <BannerAdComponent />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
  },
  cardWrapper: {
    width: (width - 30) / 2,
    padding: 5,
  },
  card: {
    height: 120,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  emoji: {
    fontSize: 40,
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  bottomPadding: {
    height: 20,
  },
});

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { wallpaperData } from '../utils/wallpaperData';
import BannerAdComponent from '../components/BannerAdComponent';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = (width - 30) / 2;

export default function CategoryScreen({ route, navigation }) {
  const { categoryId, categoryName } = route.params;
  const wallpapers = wallpaperData[categoryId] || [];

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.imageWrapper}
      onPress={() =>
        navigation.navigate('WallpaperDetail', {
          wallpaper: item,
          categoryName,
        })
      }
      activeOpacity={0.9}
    >
      <Image source={{ uri: item.thumbnail }} style={styles.image} />
      <View style={styles.overlay}>
        <Text style={styles.imageName} numberOfLines={1}>
          {item.name}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={wallpapers}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No wallpapers available</Text>
          </View>
        }
      />
      <BannerAdComponent />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  list: {
    padding: 10,
    paddingBottom: 20,
  },
  imageWrapper: {
    width: ITEM_WIDTH,
    height: ITEM_WIDTH * 1.6,
    margin: 5,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 8,
  },
  imageName: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
  },
});

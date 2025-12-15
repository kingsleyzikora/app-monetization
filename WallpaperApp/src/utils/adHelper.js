import { Platform } from 'react-native';
import {
  InterstitialAd,
  AdEventType,
  TestIds,
} from 'react-native-google-mobile-ads';

const adUnitId = __DEV__
  ? TestIds.INTERSTITIAL
  : Platform.select({
      ios: 'ca-app-pub-xxxxxxxxxxxxx/yyyyyyyyyyyyyy',
      android: 'ca-app-pub-xxxxxxxxxxxxx/yyyyyyyyyyyyyy',
    });

let interstitial = null;
let isLoaded = false;

// Preload the interstitial ad
export const loadInterstitialAd = () => {
  interstitial = InterstitialAd.createForAdRequest(adUnitId, {
    requestNonPersonalizedAdsOnly: true,
  });

  const unsubscribeLoaded = interstitial.addAdEventListener(
    AdEventType.LOADED,
    () => {
      isLoaded = true;
      console.log('Interstitial ad loaded');
    }
  );

  const unsubscribeClosed = interstitial.addAdEventListener(
    AdEventType.CLOSED,
    () => {
      isLoaded = false;
      // Reload another ad for next time
      loadInterstitialAd();
    }
  );

  interstitial.load();

  return () => {
    unsubscribeLoaded();
    unsubscribeClosed();
  };
};

// Show the interstitial ad
export const showInterstitialAd = async () => {
  if (isLoaded && interstitial) {
    try {
      await interstitial.show();
    } catch (error) {
      console.log('Error showing interstitial ad:', error);
    }
  } else {
    console.log('Interstitial ad not ready yet');
    // Load a new one for next time
    loadInterstitialAd();
  }
};

// Call this when app starts
loadInterstitialAd();

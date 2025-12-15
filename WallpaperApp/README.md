# Daily Wallpapers App

A beautiful React Native wallpaper app with AdMob monetization, built with Expo.

## Features

- 8 Wallpaper Categories (Nature, Abstract, Minimal, Space, Animals, City, Ocean, Mountains)
- Download wallpapers to device gallery
- Share wallpapers with friends
- AdMob Integration:
  - Banner ads on home and category screens
  - Interstitial ads after downloads
- Clean, modern UI with gradient cards
- Easy to customize and extend

## Screenshots

[Add your screenshots here after running the app]

## Prerequisites

Before you begin, ensure you have:

1. **Node.js** installed (version 16 or higher)
   ```bash
   node --version
   ```
   If not installed: `brew install node`

2. **Expo CLI** installed globally
   ```bash
   npm install -g expo-cli
   ```

3. **Expo Go app** on your phone:
   - iOS: https://apps.apple.com/app/expo-go/id982107779
   - Android: https://play.google.com/store/apps/details?id=host.exp.exponent

## Installation

1. Navigate to the project directory:
   ```bash
   cd WallpaperApp
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```
   Or:
   ```bash
   expo start
   ```

4. Scan the QR code with:
   - **iOS**: Camera app
   - **Android**: Expo Go app

## AdMob Setup

### 1. Get Your AdMob App ID

1. Go to https://apps.admob.com
2. Sign in with your Google account
3. Create a new app or select existing one
4. Get your App ID (format: `ca-app-pub-XXXXXXXXXXXXXXXX~YYYYYYYYYY`)

### 2. Get Your Ad Unit IDs

Create ad units for:
- **Banner Ad** (for home/category screens)
- **Interstitial Ad** (for after downloads)

### 3. Update the App

**Update `app.json`:**
```json
"android": {
  "config": {
    "googleMobileAdsAppId": "ca-app-pub-XXXXXXXXXXXXXXXX~YYYYYYYYYY"
  }
}
```

**Update `src/components/BannerAdComponent.js`:**
```javascript
const adUnitId = __DEV__
  ? TestIds.BANNER
  : Platform.select({
      ios: 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY',  // Your iOS Banner ID
      android: 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY',  // Your Android Banner ID
    });
```

**Update `src/utils/adHelper.js`:**
```javascript
const adUnitId = __DEV__
  ? TestIds.INTERSTITIAL
  : Platform.select({
      ios: 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY',  // Your iOS Interstitial ID
      android: 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY',  // Your Android Interstitial ID
    });
```

## Customization

### Add Your Own Wallpapers

Edit `src/utils/wallpaperData.js`:

```javascript
'1': [ // Nature category
  {
    id: 'unique-id',
    name: 'Wallpaper Name',
    thumbnail: 'https://your-image-url/thumbnail.jpg',
    fullImage: 'https://your-image-url/full-size.jpg',
    resolution: '1080 x 1920',
  },
  // Add more wallpapers...
],
```

**Recommended Image Sources:**
- Unsplash API: https://unsplash.com/developers
- Pexels API: https://www.pexels.com/api/
- Your own CDN/server

### Add More Categories

Edit `src/screens/HomeScreen.js`:

```javascript
const CATEGORIES = [
  // ... existing categories
  {
    id: '9',
    name: 'New Category',
    emoji: '🎭',
    gradient: ['#f953c6', '#b91d73']
  },
];
```

Then add wallpapers in `src/utils/wallpaperData.js` for category ID `'9'`.

### Change App Colors/Theme

Edit the `styles` in each screen file to match your brand colors.

## Build for Production

### Android APK

1. Build the APK:
   ```bash
   expo build:android
   ```

2. Or create a standalone app:
   ```bash
   eas build --platform android
   ```

### iOS App

1. Build for iOS:
   ```bash
   expo build:ios
   ```

2. Or:
   ```bash
   eas build --platform ios
   ```

## Project Structure

```
WallpaperApp/
├── App.js                      # Main app entry with navigation
├── app.json                    # Expo configuration
├── package.json                # Dependencies
├── src/
│   ├── screens/
│   │   ├── HomeScreen.js       # Category selection screen
│   │   ├── CategoryScreen.js   # Wallpaper grid by category
│   │   └── WallpaperDetailScreen.js  # Full-screen wallpaper view
│   ├── components/
│   │   └── BannerAdComponent.js  # AdMob banner ad
│   └── utils/
│       ├── wallpaperData.js    # Wallpaper content
│       └── adHelper.js         # Interstitial ad logic
└── assets/                     # App icons and splash screen
```

## Monetization Tips

1. **Ad Placement:**
   - Banner ads appear on home and category screens (non-intrusive)
   - Interstitial ads show after wallpaper downloads (high engagement)

2. **Maximize Revenue:**
   - Add more wallpapers to increase downloads
   - Update daily with new wallpapers
   - Add push notifications for new wallpapers
   - Consider rewarded ads (e.g., "Watch ad to unlock premium wallpapers")

3. **User Retention:**
   - Fresh content daily
   - Quality over quantity
   - Fast loading times
   - Smooth user experience

## API Integration (Optional)

To fetch wallpapers from an API instead of hardcoded data:

1. Create a new file `src/services/wallpaperService.js`
2. Use `fetch` or `axios` to get wallpapers
3. Update screens to load from API

Example:
```javascript
// src/services/wallpaperService.js
export const fetchWallpapers = async (category) => {
  const response = await fetch(`https://api.unsplash.com/search/photos?query=${category}`);
  const data = await response.json();
  return data.results;
};
```

## Troubleshooting

**Issue: Ads not showing**
- Make sure you're using Test IDs in development mode
- Check internet connection
- Verify AdMob account is active

**Issue: Can't download wallpapers**
- Check device permissions for media/storage
- Ensure device has enough storage space

**Issue: App crashes on start**
- Run `npm install` again
- Clear Expo cache: `expo start -c`
- Check all imports are correct

## Next Steps

1. Test the app thoroughly
2. Add your real AdMob IDs
3. Publish to Google Play Store / Apple App Store
4. Market your app on social media
5. Monitor AdMob earnings and optimize

## Resources

- Expo Documentation: https://docs.expo.dev
- React Navigation: https://reactnavigation.org
- AdMob Documentation: https://developers.google.com/admob
- Unsplash API: https://unsplash.com/documentation
- Pexels API: https://www.pexels.com/api/documentation

## License

MIT License - feel free to use this project for your own apps!

## Support

For issues or questions:
- Check Expo documentation
- Visit React Native community forums
- Review AdMob integration guides

Happy coding and good luck with your app monetization!

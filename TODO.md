# TODO: Fix Network Failed Error in Expo Go

## Completed Steps
- [x] Create .env file with EXPO_PUBLIC_MOVIE_API_KEY
- [x] Update app.json to add usesCleartextTraffic for Android
- [x] Add console logging to services/api.ts for debugging endpoint, headers, and response status
- [x] Change API authentication from Authorization header to query parameter (more mobile-friendly)
- [x] Restart the Expo development server

## Next Steps
- [ ] Scan the QR code with Expo Go on your mobile device
- [ ] Test the app and check if the API data loads
- [ ] If still failing, check the console logs in Expo Go for detailed error information (endpoint, headers, response status)
- [ ] If issue persists, verify mobile device internet connection to api.themoviedb.org
- [ ] Alternative: Try using a different network (WiFi vs mobile data) to test connectivity

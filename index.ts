// Root entry point
// MUST import theme FIRST — this runs StyleSheet.configure() which registers all themes
// This must happen before expo-router/entry loads any route files that use StyleSheet.create
import './src/theme';

import 'expo-router/entry';

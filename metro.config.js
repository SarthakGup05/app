const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);

// FIXED: Changed '..' to '.' because the file is in the same directory
module.exports = withNativeWind(config, { input: './global.css' });
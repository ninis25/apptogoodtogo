const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Configuration minimale pour éviter les problèmes de fichiers ouverts
config.watchFolders = [];
config.resolver.platforms = ['ios', 'android', 'native', 'web'];

// Désactiver complètement le file watching
config.watcher = {
  additionalExts: ['cjs', 'mjs'],
  watchman: {
    deferStates: ['hg.update'],
  },
};

// Réduire la portée des fichiers surveillés
config.resolver.blockList = [
  /node_modules\/.*\/node_modules\/.*/,
  /.*\/\.git\/.*/,
  /.*\/\.expo\/.*/,
  /.*\/android\/.*/,
  /.*\/ios\/.*/,
];

module.exports = config;

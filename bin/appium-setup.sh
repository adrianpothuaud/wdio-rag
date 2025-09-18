#!/bin/bash

echo "🔧 Nettoyage de l'environnement Appium si éxistant..."
rm -rf ~/.appium
rm -rf ~/Library/Developer/Xcode/DerivedData/*
rm -rf ~/Library/Developer/Xcode/Archives/*

echo "📦 Installation d'Appium 2..."
npm i -g appium@latest

echo "📦 Installation du driver uiautomator2 pour Android..."
appium driver install uiautomator2
appium driver doctor uiautomator2

echo "📦 Installation du driver espresso pour iOS..."
gem install xcpretty
brew install ffmpeg
brew tap facebook/fb
brew install idb-companion
pip3.6 install fb-idb
npm install -g go-ios
brew install lyft/formulae/set-simulator-location
appium driver install xcuitest
appium driver doctor xcuitest

echo "📦 Installation du plugin device-farm..."
appium plugin install --source=npm appium-device-farm

echo "📦 Installation du plugin appium-dashboard..."
appium plugin install --source=npm appium-dashboard

npm install appium-doctor -g

echo "🧪 Vérifications de l'installation et de la configuration pour Android..."
appium-doctor --android
if [ $? -ne 0 ]; then
    echo "❌ Erreur lors de la vérification de l'installation d'Appium. Veuillez vérifier les messages ci-dessus."
    exit 1
fi

echo "🧪 Vérifications de l'installation et de la configuration pour iOS..."
appium-doctor --ios
if [ $? -ne 0 ]; then
    echo "❌ Erreur lors de la vérification de l'installation d'Appium. Veuillez vérifier les messages ci-dessus."
    exit 1
fi

echo "🎉 Appium 2 et les drivers nécessaires sont installés avec succès !"
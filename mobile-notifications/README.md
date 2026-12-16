# Ping Notifications — application mobile

Prototype Android réalisé avec Expo / React Native, interface en français.

## Lancer

Prérequis : Node.js LTS, npm et Expo Go sur le téléphone (ou un émulateur Android).

```sh
cd mobile-notifications
npm install
npx expo start
```

Scanne le QR code avec Expo Go ou démarre un émulateur Android puis lance `npm run android`.

## Fonctionnalités

- Saisie d’un numéro international et d’un message (160 caractères maximum).
- Validation du formulaire avant l’envoi.
- Historique local en mémoire, conservé pendant la session.
- Simulation d’envoi, sans fournisseur SMS et sans SMS réellement envoyé.

Pour activer les SMS réels, il faudra connecter un fournisseur côté serveur (par exemple Twilio), conserver ses identifiants dans des variables d’environnement et ne jamais les intégrer à l’application mobile.

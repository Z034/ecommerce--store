# Starry Gallery: Mobile App (LAB 5)

**Student:** SACI Zhour

**GitHub repo:** https://github.com/Z034/ecommerce--store.git (the app is in the [`mobile`](/mobile) folder)


React Native (Expo) mobile version of the Starry Gallery art store, an online shop for reproductions of famous paintings. It reuses the same Express + MongoDB REST API built in LAB 3 and used by the web app in LAB 4.

## Features
- **Home:** hero banner and a grid of paintings in gold museum frames, loaded from the API (loading spinner, error message with a Retry button, pull-to-refresh)
- **Artwork details:** large framed picture, artist, price, description, Add to bag and Save
- **Saved artworks:** favourites list, with the same card size whether one or many pieces are saved
- **Shopping bag:** change quantities, remove a painting, subtotal, **Check out** (requires an account) and **Clear cart**
- **Profile, sign in and register:** JWT authentication; the token is stored with `expo-secure-store`, so the session is restored when the app restarts
- Bottom tab navigation: Home, Saved, Bag, Profile

## Tech stack
Expo, React Native, expo-router (tab navigation), Axios, expo-secure-store, React Context (auth, cart, favourites, products), Cormorant Garamond and Inter fonts (`@expo-google-fonts`), `@expo/vector-icons`, `expo-linear-gradient`.

## Project structure
```
mobile/
  src/
    app/
      _layout.js        providers, fonts, tab bar and headers
      index.js          Home (hero + paintings grid)
      saved.js          saved artworks
      cart.js           shopping bag, check out, clear cart
      profile.js        profile (signed in / signed out)
      login.js          sign in / register
      product/[id].js   artwork details
    api.js              Axios instance and API calls
    config.js           API URL and image helper
    theme.js            colours and fonts
    utils.js            price formatting and image helpers
    components.js       shared UI (frames, cards, buttons, headers)
    AuthContext.js      auth state and token storage
    CartContext.js      cart state
    FavoritesContext.js saved artworks state
    ProductsContext.js  products loaded from the API
```

## API used
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/products` | list of paintings |
| POST | `/api/auth/register` | create an account |
| POST | `/api/auth/login` | sign in, returns a JWT |

The backend also serves the painting pictures from `/images`, so the phone loads them from the same address as the API.

## Run it
1. Start the backend (from `backend/`): `npm run dev`
2. Find your PC's IPv4 address with `ipconfig`.
3. In `mobile/src/config.js`, set `API_URL = "http://YOUR-IP:3000/api"`.
4. Allow port 3000 through the Windows firewall (administrator PowerShell):
   `New-NetFirewallRule -DisplayName "Node API 3000" -Direction Inbound -LocalPort 3000 -Protocol TCP -Action Allow`
5. From `mobile/`: `npm install`, then `npx expo start`.
6. Scan the QR code with Expo Go. The phone and the PC must be on the same network (or the PC connected to the phone's hotspot).

## Screenshots
All screenshots are in the [`screenshots`](/mobile/screenshots) folder.

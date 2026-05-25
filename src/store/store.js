import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import storage from 'redux-persist/lib/storage';

import playerReducer from './slices/playerSlice';
import inventoryReducer from './slices/inventorySlice';
import battleReducer from './slices/battleSlice';
import dungeonReducer from './slices/dungeonSlice';
import shopReducer from './slices/shopSlice';
import blacksmithReducer from './slices/blacksmithSlice';
import prestigeReducer from './slices/prestigeSlice';

const rootReducer = combineReducers({
  player: playerReducer,
  inventory: inventoryReducer,
  battle: battleReducer,
  dungeon: dungeonReducer,
  shop: shopReducer,
  blacksmith: blacksmithReducer,
  prestige: prestigeReducer,
});

const persistConfig = {
  key: 'abyss-hunter-root',
  storage,
  blacklist: ['battle'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

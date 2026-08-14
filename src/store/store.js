import { combineReducers, configureStore } from "@reduxjs/toolkit"
import { persistReducer, persistStore, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from "redux-persist"
import AsyncStorage from "@react-native-async-storage/async-storage"

import { userReducer } from "./slices/userSlice"
import { leagueReducer } from "./slices/leagueSlice"
import { weekReducer } from "./slices/weekSlice"
import { lineupReducer } from "./slices/lineupSlice"
import { matchupReducer } from "./slices/matchupSlice"

// Mirrors the web app's localStorage persistence (leagueId/teamId,
// viewingWeek, in-progress lineup slot selection, filters). The `user`
// slice is intentionally excluded, same as on web - it's refetched from
// the server on every app start instead.
const rootReducer = combineReducers({
  user: userReducer,
  league: leagueReducer,
  week: weekReducer,
  lineup: lineupReducer,
  matchup: matchupReducer,
})

const persistConfig = {
  key: "root",
  storage: AsyncStorage,
  whitelist: ["league", "week", "lineup", "matchup"],
}

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
})

export const persistor = persistStore(store)

import { createSlice } from "@reduxjs/toolkit"

// Persisted via redux-persist (see store.js) instead of manual
// AsyncStorage reads/writes, unlike the web app's localStorage version.
const initialState = {
  matchupIdUser: null,
}

const matchupSlice = createSlice({
  name: "matchup",
  initialState,
  reducers: {
    getMatchupIdUser: (state, action) => {
      const { matchupIdUser } = action.payload
      state.matchupIdUser = matchupIdUser
    },
    clearMatchupInfo: (state) => {
      state.matchupIdUser = null
    },
  },
})

export const { getMatchupIdUser, clearMatchupInfo } = matchupSlice.actions

export const matchupReducer = matchupSlice.reducer

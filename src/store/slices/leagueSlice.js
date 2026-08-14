import { createSlice } from "@reduxjs/toolkit"

// Persisted via redux-persist (see store.js) instead of manual
// AsyncStorage reads/writes, unlike the web app's localStorage version.
const initialState = {
  leagueId: null,
  leagueName: "",
  teamId: null,
  teamName: "",
}

const leagueSlice = createSlice({
  name: "league",
  initialState,
  reducers: {
    getLeagueTeamInfo: (state, action) => {
      const { leagueId, leagueName, contestantId, teamName } = action.payload
      state.leagueId = leagueId
      state.leagueName = leagueName
      state.teamId = contestantId
      state.teamName = teamName
    },
    clearLeagueTeamInfo: (state) => {
      state.leagueId = null
      state.leagueName = ""
      state.teamId = null
      state.teamName = ""
    },
  },
})

export const { getLeagueTeamInfo, clearLeagueTeamInfo } = leagueSlice.actions

export const leagueReducer = leagueSlice.reducer

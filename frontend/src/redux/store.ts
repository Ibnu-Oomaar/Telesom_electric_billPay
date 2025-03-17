import { configureStore } from '@reduxjs/toolkit'
import { registerSlice } from './slice/auth/register.slice'
import { loginSlice } from './slice/auth/login.slice'
import { updateProfileSlice } from './slice/profile.slice'

export const store = configureStore({
  reducer: {
    registerSlice: registerSlice.reducer,
    loginSlice: loginSlice.reducer,
    updateProfileSlice: updateProfileSlice.reducer,
  },
})


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
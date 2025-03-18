import { configureStore } from '@reduxjs/toolkit'
import { registerSlice } from './slice/auth/register.slice'
import { loginSlice } from './slice/auth/login.slice'
import { updateProfileSlice } from './slice/profile.slice'
import { adminsSlice } from './slice/list_all_admins.slice'

export const store = configureStore({
  reducer: {
    registerSlice: registerSlice.reducer,
    loginSlice: loginSlice.reducer,
    updateProfileSlice: updateProfileSlice.reducer,
    adminsSlice: adminsSlice.reducer,
  },
})


export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
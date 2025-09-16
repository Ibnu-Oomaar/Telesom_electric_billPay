import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Toaster } from './components/ui/sonner.tsx'
import { Provider } from 'react-redux'
import { store } from './redux/store.ts'
import { ThemeProvider } from './components/theme-provider.tsx'
import { GoogleOAuthProvider } from "@react-oauth/google"

const CLIENT_ID = "491083608919-gs96l33a4rup4l3usjp3rvknic4bhk0b.apps.googleusercontent.com";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <GoogleOAuthProvider clientId={CLIENT_ID}>
        <App />
      </GoogleOAuthProvider>
    </ThemeProvider>
    </Provider>
    <Toaster />
  </StrictMode>,
)

import { StrictMode } from 'react'
import { useCallback, useMemo, useState } from 'react'
import '@fontsource/poppins/400.css'
import '@fontsource/poppins/500.css'
import '@fontsource/poppins/600.css'
import '@fontsource/poppins/700.css'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import './components/Styles/Global/index.css'
import { store } from './store/store'
import App from './App.tsx'
import { createTheme, CssBaseline, ThemeProvider } from '@mui/material'
import { ColorModeContext, type ColorMode } from './ColorModeContext'

function Root() {
  const [mode, setMode] = useState<ColorMode>(() =>
    localStorage.getItem("colorMode") === "dark" ? "dark" : "light"
  );

  const toggleColorMode = useCallback(() => {
    setMode((currentMode) => {
      const nextMode = currentMode === "light" ? "dark" : "light";
      localStorage.setItem("colorMode", nextMode);
      return nextMode;
    });
  }, []);
  
  const theme = useMemo(() => createTheme({
    palette: {
      mode,
      ...(mode === "dark" && {
        background: { default: "#121820", paper: "#1b232d" },
      }),
    },
    typography: {
      fontFamily: "Poppins, Arial, sans-serif"
    }
  }), [mode]);

  return (
    <ColorModeContext.Provider value={{ mode, toggleColorMode }}>
      <ThemeProvider theme={theme}>
        <CssBaseline enableColorScheme />
        <App />
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <Root />
    </Provider>
  </StrictMode>,
)

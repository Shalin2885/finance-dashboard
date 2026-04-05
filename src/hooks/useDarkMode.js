// Placeholder for dark mode state management.
import { useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

export function useDarkMode() {
  const { state, dispatch } = useAppContext();

  useEffect(() => {
    if (state.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.theme]);

  const toggleDarkMode = () => {
    const newTheme = state.theme === 'light' ? 'dark' : 'light';
    dispatch({ type: 'SET_THEME', payload: newTheme });
  };

  return { isDarkMode: state.theme === 'dark', toggleDarkMode };
}

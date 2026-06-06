import { createContext, useReducer, useEffect } from 'react';

export const FavouritesContext = createContext({
  favourites: [],
  addFavourite: () => {},
  removeFavourite: () => {},
});

const LOCAL_KEY = 'favourites';

function favouritesReducer(state, action) {
  switch (action.type) {
    case 'ADD_FAVOURITE': {
      const exists = state.some((c) => c.cca3 === action.payload.cca3);
      if (exists) return state;
      return [...state, action.payload];
    }
    case 'REMOVE_FAVOURITE': {
      return state.filter((c) => c.cca3 !== action.payload);
    }
    default:
      return state;
  }
}

export function FavouritesProvider({ children }) {
  const [favourites, dispatch] = useReducer(
    favouritesReducer,
    [],
    () => {
      try {
        const raw = localStorage.getItem(LOCAL_KEY);
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        return [];
      }
    }
  );

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify(favourites));
    } catch (e) {
      // ignore localStorage errors
    }
  }, [favourites]);

  const addFavourite = (country) =>
    dispatch({ type: 'ADD_FAVOURITE', payload: country });
  const removeFavourite = (cca3) =>
    dispatch({ type: 'REMOVE_FAVOURITE', payload: cca3 });

  return (
    <FavouritesContext.Provider value={{ favourites, addFavourite, removeFavourite }}>
      {children}
    </FavouritesContext.Provider>
  );
}

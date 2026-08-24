import React from "react";
import { createContext,useContext } from "react";

export const ThemeContext = createContext({
  themeMode:"light",
  darlTheme:() =>{},
  lightTheme:() =>{},

})
export const ThemeProvider = ThemeContext.Provider;

export default function useTheme(){
  return useContext(ThemeProvider);
}
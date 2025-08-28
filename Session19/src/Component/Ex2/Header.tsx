import React from "react";
import { useTheme } from "./ThemeProvider";

const Header = () => {
  const { toggleTheme } = useTheme();

  return (
    <header>
      <h1>My Themed App</h1>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </header>
  );
};

export default Header;

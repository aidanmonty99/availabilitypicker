import { useState } from "react";
import "./App.css";
import Calendar from "./Calendar.tsx";
import MenuButton from "./MenuButton.tsx";
import MenuNavigation from "./MenuNavigation.tsx";
import type { MenuState } from "./typings.ts";
import Account from "./Account.tsx";

function App() {
  const [currentMenuState, setMenuState] = useState<MenuState>("closed");
  return (
    <>
      <MenuNavigation
        currentMenuState={currentMenuState}
        setMenuState={setMenuState}
      />
      <section id="top">
        <MenuButton
          currentMenuState={currentMenuState}
          setMenuState={setMenuState}
        />
        <Account />
      </section>
      <section id="center">
        <Calendar />
      </section>
    </>
  );
}

export default App;

import { useState } from "react";
import "./App.css";
import Calendar from "./Calendar.tsx";
import MenuButton from "./MenuButton.tsx";
import MenuNavigation from "./MenuNavigation.tsx";
import type { PopoverState } from "./typings.ts";
import Account from "./Account.tsx";
import AccountNavigation from "./AccountNavigation.tsx";

function App() {
  const [currentMenuState, setMenuState] = useState<PopoverState>("closed");
  const [currentAccountState, setAccountState] =
    useState<PopoverState>("closed");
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
        <Account
          currentAccountState={currentAccountState}
          setAccountState={setAccountState}
        />
      </section>
      <AccountNavigation currentAccountState={currentAccountState} />
      <section id="center">
        <Calendar />
      </section>
    </>
  );
}

export default App;

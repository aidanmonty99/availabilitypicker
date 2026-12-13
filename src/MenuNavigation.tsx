import "./App.css";
import * as constants from "./constants.ts";
import { useRef, useState, useEffect } from "react";
import type { PopoverState } from "./typings.ts";

function MenuNavigation(props: {
  currentMenuState: PopoverState;
  setMenuState: React.Dispatch<React.SetStateAction<PopoverState>>;
}) {
  const getClassName = (): string => {
    switch (props.currentMenuState) {
      case "opening":
        return "menu-navigation-opening";
      case "open":
        return "menu-navigation-open";
      case "closing":
        return "menu-navigation-closing";
      case "closed":
      default:
        return "menu-navigation-closed";
    }
  };

  const handleAnimationEnd = () => {
    if (props.currentMenuState === "opening") {
      props.setMenuState("open");
    } else if (props.currentMenuState === "closing") {
      props.setMenuState("closed");
    }
  };

  return (
    <>
      <div
        id="menu-navigation"
        className={getClassName()}
        onAnimationEnd={handleAnimationEnd}
      >
        <div style={{ height: "50px" }} />
        <a className="menu-text">Add invites</a>
        <a className="menu-text">Create new event</a>
      </div>
    </>
  );
}

export default MenuNavigation;

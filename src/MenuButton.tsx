import "./App.css";
import * as constants from "./constants.ts";
import { useRef, useState, useEffect } from "react";
import type { PopoverState } from "./typings.ts";

function MenuButton(props: {
  currentMenuState: PopoverState;
  setMenuState: React.Dispatch<React.SetStateAction<PopoverState>>;
}) {
  const handleClick = () => {
    // Only trigger if it's not already animating
    if (props.currentMenuState === "closed") {
      props.setMenuState("opening");
    } else if (props.currentMenuState === "open") {
      props.setMenuState("closing");
    }
  };

  const getClassName = (): string => {
    switch (props.currentMenuState) {
      case "opening":
        return "menu-opening";
      case "open":
        return "menu-open";
      case "closing":
        return "menu-closing";
      case "closed":
      default:
        return "menu-closed";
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
        id="menu"
        onClick={handleClick}
        className={getClassName()}
        onAnimationEnd={handleAnimationEnd}
      >
        <div className="menu-bar" />
        <div className="menu-space" />
        <div className="menu-bar" />
        <div className="menu-space" />
        <div className="menu-bar" />
      </div>
    </>
  );
}

export default MenuButton;

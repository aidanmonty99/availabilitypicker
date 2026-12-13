import "./App.css";
import * as constants from "./constants.ts";
import { useRef, useState, useEffect } from "react";
import type { PopoverState } from "./typings.ts";

function AccountNavigation(props: { currentAccountState: PopoverState }) {
  const getClassName = (): string => {
    if (props.currentAccountState === "open") {
      return "account-navigation-open";
    }
    return "account-navigation-closed";
  };
  return (
    <>
      <div id="account-navigation" className={getClassName()}>
        <a className="account-navigation-text">Settings</a>
        <a className="account-navigation-text">Logout</a>
      </div>
    </>
  );
}

export default AccountNavigation;

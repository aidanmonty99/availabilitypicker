import "./App.css";
import * as constants from "./constants.ts";
import { useRef, useState, useEffect } from "react";
import type { PopoverState } from "./typings.ts";

function Account(props: {
  currentAccountState: PopoverState;
  setAccountState: React.Dispatch<React.SetStateAction<PopoverState>>;
}) {
  const handleClick = () => {
    if (props.currentAccountState === "closed") {
      props.setAccountState("open");
    } else if (props.currentAccountState === "open") {
      props.setAccountState("closed");
    }
  };
  return (
    <>
      <a id="account" onClick={handleClick}>
        Account
      </a>
    </>
  );
}

export default Account;

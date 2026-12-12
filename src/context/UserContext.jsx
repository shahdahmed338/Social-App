import { useState } from "react";
import { createContext } from "react";
/* eslint-disable react-refresh/only-export-components */

export let UserContext = createContext();

export function UserContextProvider(props) {
  let [userToken, setUserToken] = useState(localStorage.getItem("usertoken"));

  return (
    <UserContext.Provider value={{ userToken, setUserToken }}>
      {props.children}
    </UserContext.Provider>
  );
}

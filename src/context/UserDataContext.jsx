import { createContext, useContext, useEffect, useState } from "react";
import { getUserDataApi } from "../Services/UserDataService";
import { UserContext } from "./UserContext";
/* eslint-disable react-refresh/only-export-components */

export const userDataContext = createContext();

export function UserDataContextprovider(props) {
  const [userData, setuserData] = useState({});
  const { userToken } = useContext(UserContext);
  async function getUserdata() {
    const response = await getUserDataApi();
    if (response?.message === "success") {
      setuserData(response.data?.user ?? {});
    } else {
      setuserData({});
    }
  }
  useEffect(() => {
    if (userToken) {
      getUserdata();
    } else {
      setuserData({});
    }
  }, [userToken]);
  return (
    <userDataContext.Provider value={{userData, setuserData}}>
      {props.children}
    </userDataContext.Provider>
  );
}

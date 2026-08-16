import { createContext, useContext, useEffect, useState } from "react";
import { getUserDataApi } from "../Services/UserDataService";
import { UserContext } from "./UserContext";

export const userDataContext = createContext();

export function UserDataContextprovider(props) {
  const [userData, setuserData] = useState("");
   const {userToken}=useContext(UserContext)
  async function getUserdata() {
    const {data} = await getUserDataApi();
    console.log(data.user); 
    setuserData(data.user)
  }
  useEffect(() => {
    if (userToken) {
      getUserdata();
    }
  }, [userToken]);
  return (
    <userDataContext.Provider value={{userData, setuserData}}>
      {props.children}
    </userDataContext.Provider>
  );
}

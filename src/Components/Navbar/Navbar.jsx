import React from "react";
import style from "./Navbar.module.css";
import { Link, Links, useNavigate } from "react-router-dom";
import {
  Navbar as NavbarUi,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  DropdownItem,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  Avatar,
  Input,
  Badge,
} from "@heroui/react";
import { useContext } from "react";
import { UserContext } from "../../context/UserContext";
import logo from "../../assets/logo.jpeg";
import { IoIosSearch } from "react-icons/io";
import { FaBell } from "react-icons/fa";
import { FaMessage } from "react-icons/fa6";
import userImg from "../../assets/woman.png";
import { userDataContext } from "../../context/UserDataContext";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
export default function Navbar() {
  let { userToken, setUserToken } = useContext(UserContext);
  let {userData, setuserData}=useContext(userDataContext);
  let navigate = useNavigate();
  function signOut() {
    localStorage.removeItem("usertoken");
    navigate("/login");
    setUserToken(null);
  }
  async function getNotifications() {
    return await axios.get("https://route-posts.routemisr.com/notifications/unread-count",{
         headers: {
          token: localStorage.getItem("usertoken"),
        }
    })
  }
  
let {data,error}= useQuery(
  {
    queryKey:["notification"],
    queryFn:getNotifications
  }
)
 console.log( data?.data.data);

  
  return (
    <div>
      <NavbarUi className="shadow-md py-2  ">
        <NavbarBrand>
          <img src={logo} alt="logo" className="w-15 h-15 rounded-full " />
          <p className="font-bold text-inherit"><Link to="/">Social App</Link></p>
        </NavbarBrand>
      <NavbarBrand>
            <Input
          classNames={{
            base: "max-w-full  h-10",
            mainWrapper: "h-full",
            input: "text-small",
            inputWrapper:
              "h-full font-normal text-default-500 bg-default-400/20 dark:bg-default-500/20",
          }}
          placeholder="Type to search..."
          size="sm"
          startContent={<IoIosSearch className="text-xl" />}
          type="search"
          radius="full"
        />
      </NavbarBrand>
        <NavbarContent as="div" justify="end">
                 <NavbarBrand className="rounded-full bg-gray-100 p-2 grow-0 text-2xl">
                   <Badge color="danger" content={ data?.data.data.unreadCount}>
              <FaBell />
              </Badge>
            </NavbarBrand>
              <NavbarBrand className="rounded-full bg-gray-100 p-2 grow-0 text-2xl">
                   <Badge color="danger" content="5">
             <FaMessage />
              </Badge>
            </NavbarBrand>
          {userToken != null ? (
          
            <Dropdown placement="bottom-end">
              <DropdownTrigger>
                <Avatar
                  isBordered
                  as="button"
                  className="transition-transform cursor-pointer"
                  color="primary"
                  name="Jason Hughes"
                  size="sm"
                  src={userData.photo}
                />
              </DropdownTrigger>
              <DropdownMenu aria-label="Profile Actions" variant="flat">
                <DropdownItem key="signin" className="h-14 gap-2">
                  <p className="font-semibold">Signed in as</p>
                  <p className="font-semibold">{userData.email}</p>
                </DropdownItem>
                <DropdownItem onClick={() => navigate("/profile")} key="profile">Profile </DropdownItem>
                <DropdownItem key="signout" onClick={signOut} color="danger" >
                  SignOut
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          ) : (
            <ul className="flex gap-4">
              <NavbarItem as={Link} to="/login">
                Login
              </NavbarItem>
              <NavbarItem as={Link} to="/register">
                Register
              </NavbarItem>
            </ul>
          )}
        </NavbarContent>
      </NavbarUi>
    </div>
  );
}

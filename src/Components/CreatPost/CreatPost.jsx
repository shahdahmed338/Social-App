import { Card, Input, useDisclosure } from "@heroui/react";
import userImg from "../../assets/woman.png";
import CreatPostModal from "../CreatPostModal/CreatPostModal";
import { useContext } from "react";
import { userDataContext } from "../../context/UserDataContext";

export default function CreatPost({callBack}) {
  const {userData, setuserData}=useContext(userDataContext);
     const {isOpen, onOpen, onOpenChange} = useDisclosure();
  return (
    <>
    <Card className="w-4/6 mx-auto my-2 rounded-md p-2">

      <div className="w-full h-16 flex items-center  justify-between px-5">
        <img
          className=" rounded-full w-10 h-10 mr-3"
          src={userData.photo}
          alt="User"
        />
        <Input onClick={onOpen}
        isReadOnly
          type="text"
          placeholder={`what's in Your Mind , ${userData.name}?`}
        />
      </div>
      </Card>
      <CreatPostModal callBack={callBack} isOpen={isOpen} onOpenChange={onOpenChange}/>
    </>
  );
}

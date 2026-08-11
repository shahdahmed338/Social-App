import { Card, Input, useDisclosure } from "@heroui/react";
import userImg from "../../assets/woman.png";
import CreatPostModal from "../CreatPostModal/CreatPostModal";

export default function CreatPost({callBack}) {
     const {isOpen, onOpen, onOpenChange} = useDisclosure();
  return (
    <>
    <Card className="w-4/6 mx-auto my-2 rounded-md p-2">

      <div className="w-full h-16 flex items-center  justify-between px-5">
        <img
          className=" rounded-full w-10 h-10 mr-3"
          src={userImg}
          alt="User"
        />
        <Input onClick={onOpen}
        isReadOnly
          type="text"
          placeholder="what's in Your Mind, Sudana?"
        />
      </div>
      </Card>
      <CreatPostModal callBack={callBack} isOpen={isOpen} onOpenChange={onOpenChange}/>
    </>
  );
}

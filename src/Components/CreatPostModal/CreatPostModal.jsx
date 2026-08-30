import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
  Checkbox,
  Input,
  Link,
  Divider,
  Textarea,
} from "@heroui/react";

import userImg from "../../assets/woman.png";
import { IoMdPhotos } from "react-icons/io";
import { useContext, useRef, useState } from "react";
import { createPostApi, updatePostApi } from "../../Services/postService";
import { userDataContext } from "../../context/UserDataContext";
export default function CreatPostModal({
  isOpen,
  onOpenChange,
  callBack,
  post,
}) {
  const [isLoading, setisLoading] = useState(false);
  const [selectedImg, setSelectedImg] = useState(post?.image || "");
   const [updatedImg, setupdatedImg] = useState( "");
  const fileInput = useRef();
  const userTextArea = useRef();
  const { userData, setuserData } = useContext(userDataContext);
  function chooseFile() {
    const file = fileInput.current.files[0];
    setSelectedImg( URL.createObjectURL(file));
    setupdatedImg(file);
  }
  function openFile() {
    fileInput.current.click();
  }
  // call api method
  async function createPost() {
    setisLoading(true);
    const formData = new FormData();
    if (userTextArea.current.value) {
      formData.append("body", userTextArea.current.value);
    }
    if (updatedImg) {
      formData.append("image", updatedImg);
    }
    if (post) {
      const {data} = await updatePostApi(formData,post._id);
    } else {
      const res = await createPostApi(formData);
    }
    await callBack();
    setisLoading(false);
  }

  return (
    <>
      <Modal
        onClose={() => {
          setSelectedImg("");
        }}
        scrollBehavior="inside"
        className="p-2"
        isOpen={isOpen}
        placement="top-center"
        onOpenChange={onOpenChange}
      >
        <ModalContent className="max-w-2xl">
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1 font-bold text-center">
                Creat Post
              </ModalHeader>
              <Divider />
              <ModalBody>
                <div className="w-full h-16 flex items-center ">
                  <img
                    className=" rounded-full w-10 h-10 mr-3"
                    src={userData.photo}
                    alt="User"
                  />
                  <div className="flex flex-col">
                    <span className="font-semibold">Shahd</span>
                    <p className="text-gray-400">Public</p>
                  </div>
                </div>
                <Textarea
                  defaultValue={post?.body}
                  ref={userTextArea}
                  minRows={selectedImg ? "" : "8"}
                  placeholder={`what's in Your Mind, ${userData.name}?`}
                />
                {selectedImg && (
                  <img
                    src={
                    selectedImg
                    }
                    alt=""
                  />
                )}
              </ModalBody>
              <Divider />
              <div className="flex gap-2 items-center m-3">
                <span className="font-bold">Add To Your Post :</span>
                <IoMdPhotos
                  onClick={openFile}
                  className="text-green-600 text-2xl cursor-pointer"
                />
                <input
                  onChange={chooseFile}
                  ref={fileInput}
                  type="file"
                  hidden
                />
              </div>
              <Divider />
              <Button
                onClick={createPost}
                isLoading={isLoading}
                className="m-5 p-3"
                color="primary"
                onPress={onClose}
              >
                Post
              </Button>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}

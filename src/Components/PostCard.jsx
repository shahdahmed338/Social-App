import {
  Button,
  Divider,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  Input,
  useDisclosure,
} from "@heroui/react";
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { createCommentApi } from "../Services/CommentService";
import { RiSendPlaneFill } from "react-icons/ri";
import { userDataContext } from "../context/UserDataContext";
import CreatPostModal from "./CreatPostModal/CreatPostModal";
import { deletePostApi, likePostsApi } from "../Services/postService";

export default function PostCard({ post, callBack }) {
  let [commentContent, setCommentContent] = useState("");
  let [loading, setLoading] = useState(false);
  let { userData } = useContext(userDataContext);
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [ likesCount, setlikesCount] = useState(post. likesCount)
  const [liked, setLiked] = useState({});
  async function createComment(e) {
    setLoading(true);
    e.preventDefault();
    const response = await createCommentApi(commentContent, post.id);
    if (response?.message) {
      await callBack();
      setCommentContent("");
    }
    setLoading(false);
  }
  async function likePost(postId){
    const response= await likePostsApi(postId);
    if (response?.message === "success") {
        setLiked((prev) => ({
      ...prev,
      [postId]: true,
    }));
      setlikesCount((prev) => prev + 1);
    }
  }
  async function deletePost(postId) {
    const response = await deletePostApi(postId);
    if (response?.message === "success") {
      await callBack();
    }
  }
  return (
    <div>
      <div className="bg-white w-full rounded-md shadow-md h-auto py-3 px-3 my-5">
        <div className="w-full h-16 flex items-center  justify-between ">
          <div className="flex">
            <img
              className=" rounded-full w-10 h-10 mr-3"
              src={post.user.photo}
              alt={post.user.name}
            />
            <div>
              <h3 className="text-md font-semibold ">{post.user.name}</h3>
              <p className="text-xs text-gray-500">
                {new Date(post.createdAt).toLocaleString("en-us", {
                  dateStyle: "full",
                  timeStyle: "short",
                })}
              </p>
            </div>
          </div>
          {/* 555 */}
          {userData._id == post.user._id ? (
            <Dropdown placement="bottom-end">
              <DropdownTrigger>
                <svg
                  className="w-16 cursor-pointer"
                  xmlns="http://www.w3.org/2000/svg"
                  width={27}
                  height={27}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#b0b0b0"
                  strokeWidth={2}
                  strokeLinecap="square"
                  strokeLinejoin="round"
                >
                  <circle cx={12} cy={12} r={1} />
                  <circle cx={19} cy={12} r={1} />
                  <circle cx={5} cy={12} r={1} />
                </svg>
              </DropdownTrigger>
              <DropdownMenu aria-label="Profile Actions" variant="flat">
                <DropdownItem key="edit" onPress={onOpen}>Edit </DropdownItem>
                <DropdownItem key="delete" color="danger" onPress={() => deletePost(post._id)}>
                  Delete
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          ) : (
            " "
          )}
        </div>
        <p>{post.body}</p>
        {post.image && (
          <img
            className="my-2 w-full object-cover h-75 "
            src={post.image}
            alt=""
          />
        )}
        <div className="w-full h-8 flex items-center px-3 my-3">
          <div className="bg-blue-500 z-10 w-5 h-5 rounded-full flex items-center justify-center ">
            <svg
              className="w-3 h-3 fill-current text-white"
              xmlns="http://www.w3.org/2000/svg"
              width={27}
              height={27}
              viewBox="0 0 24 24"
              fill="none"
              stroke="#b0b0b0"
              strokeWidth={2}
              strokeLinecap="square"
              strokeLinejoin="round"
            >
              <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
            </svg>
          </div>
          <div className="bg-red-500 w-5 h-5 rounded-full flex items-center justify-center -ml-1">
            <svg
              className="w-3 h-3 fill-current stroke-current text-white"
              xmlns="http://www.w3.org/2000/svg"
              width={27}
              height={27}
              viewBox="0 0 24 24"
              fill="none"
              stroke="#b0b0b0"
              strokeWidth={2}
              strokeLinecap="square"
              strokeLinejoin="round"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </div>
          <div className="w-full flex justify-between">
            <p className="ml-3 text-gray-500">
              { likesCount}
            </p>
            <p className="ml-3 text-gray-500">
              <Link to={`/postDetails/${post.id}`}>
                {post.commentsCount} comment
              </Link>
            </p>
          </div>
        </div>
        <form
          onSubmit={createComment}
          className="flex px-1.5 my-3 gap-x-1.5 items-center"
        >
          <Input
            value={commentContent}
            onChange={(e) => setCommentContent(e.target.value)}
            placeholder="Write your comment..."
            type="text"
          />
          <Button
            type="submit"
            color="primary"
            disabled={commentContent.length < 2}
            isLoading={loading}
          >
            <RiSendPlaneFill className="text-2xl" />
          </Button>
        </form>

        <div className="grid grid-cols-3 w-full border-t pt-4 border-divider  px-5 my-3">
          {/* hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh */}
          <button onClick={()=>{likePost(post._id)}}className={`${liked[post._id] ? "text-blue-500" : "text-gray-600"} cursor-pointer flex flex-row justify-center items-center w-full space-x-3`}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={27}
              height={27}
              viewBox="0 0 24 24"
              fill={liked[post._id] ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="square"
              strokeLinejoin="round"
            >
              <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
            </svg>
            <span className="font-semibold text-lg text-gray-600">Like</span>
          </button>
          <button className="flex flex-row justify-center items-center w-full space-x-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={27}
              height={27}
              viewBox="0 0 24 24"
              fill="none"
              stroke="#838383"
              strokeWidth={2}
              strokeLinecap="square"
              strokeLinejoin="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span className="font-semibold text-lg text-gray-600">
              <Link to={`/postDetails/${post.id}`}>Comment </Link>
            </span>
          </button>
          <button className="flex flex-row justify-center items-center w-full space-x-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={27}
              height={27}
              viewBox="0 0 24 24"
              fill="none"
              stroke="#838383"
              strokeWidth={2}
              strokeLinecap="square"
              strokeLinejoin="round"
            >
              <circle cx={18} cy={5} r={3} />
              <circle cx={6} cy={12} r={3} />
              <circle cx={18} cy={19} r={3} />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
            <span className="font-semibold text-lg text-gray-600">Share</span>
          </button>
        </div>
      </div>
      <CreatPostModal
      post={post}
        callBack={callBack}
        isOpen={isOpen}
        onOpenChange={onOpenChange}
      />
    </div>
  );
}

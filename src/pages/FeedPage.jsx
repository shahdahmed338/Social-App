import { useEffect, useState } from "react";
import SideBar from "../Components/SideBar";
import PostCard from "../Components/PostCard";
import axios from "axios";
import LoadingCard from "../Components/LoadingCard";
import CreatPost from "../Components/CreatPost/CreatPost";
import {Pagination} from "@heroui/react";
export default function FeedPage() {
  let [posts, setPosts] = useState([]);
  let [isLoading, setIsLoading] = useState(true);
  async function getAllPosts() {
    setIsLoading(true);
    await axios
      .get("https://route-posts.routemisr.com/posts", {
        headers: {
          token: localStorage.getItem("usertoken"),
        },
      })
      .then((res) => {
        setPosts(res.data.data.posts);
      })
      .catch((err) => {
        console.error(err);
        setPosts([]);
      })
      .finally(() => setIsLoading(false));
  }
  useEffect(() => {
    getAllPosts();
  }, []);
  return (
    <>
      <main className="bg-gray-100 min-h-screen">
        <div className="container mx-auto ">
          <div className="grid grid-cols-4">
            <div className="col-span-1">
              <SideBar />
            </div>
            <div className="col-span-3 bg-gray-100">
             <CreatPost callBack={getAllPosts}/>
              {isLoading ? (
                <LoadingCard />
              ) : posts.length === 0 ? (
                <p className="mx-auto my-6 w-fit text-gray-500">No posts available</p>
              ) : (
                posts.map((post) => (
                  <PostCard callBack={getAllPosts} key={post.id} post={post} />
                ))
              )}
              <Pagination className="mx-auto w-fit" initialPage={1} total={10} />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

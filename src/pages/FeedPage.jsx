import React, { useEffect, useState } from "react";
import SideBar from "../Components/SideBar";
import PostCard from "../Components/PostCard";
import axios from "axios";
import LoadingCard from "../Components/LoadingCard";

import CreatPost from "../Components/CreatPost/CreatPost";
import { Card } from "@heroui/react";
export default function FeedPage() {
  let [posts, setPosts] = useState([]);
  function getAllPosts() {
    axios
      .get("https://route-posts.routemisr.com/posts", {
        headers: {
          token: localStorage.getItem("usertoken"),
        },
      })
      .then((res) => {
        setPosts(res.data.data.posts);
      })
      .catch((err) => {
        console.log(err);
      });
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
              {posts.length === 0 ? (
                <LoadingCard />
              ) : (
                posts.map((post) => (
                  <PostCard callBack={getAllPosts} key={post.id} post={post} />
                ))
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

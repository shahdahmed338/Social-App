import React, { useEffect, useState } from "react";
import SideBar from "../Components/SideBar";
import PostCard from "../Components/PostCard";
import axios from "axios";
import LoadingCard from "../Components/LoadingCard";
import userImg from "../assets/woman.png";
export default function FeedPage() {
  let [posts,setPosts]=useState([])
  function getAllPosts(){
    axios.get("https://route-posts.routemisr.com/posts",{
      headers:{
        token:localStorage.getItem("usertoken")
      }
    }).then((res)=>{
      console.log(res.data.data,posts)
      setPosts(res.data.data.posts)
    }).catch((err)=>{
      console.log(err)
    })
  }
  useEffect(()=>{
    getAllPosts()
  },[])
  return (
    <>
      <main className="bg-gray-100 min-h-screen">
        <div className="container mx-auto ">
          <div className="grid grid-cols-4">
            <div className="col-span-1">
              <SideBar />
            </div>
            <div className="col-span-3 bg-gray-100">
               <div className="w-4/6 mx-auto h-32 rounded-md pt-3">
            <div className="w-full h-16 flex items-center  justify-between px-5">
              <img className=" rounded-full w-10 h-10 mr-3" src={userImg} alt="User" />
              <input
                type="text"
                className="w-full  rounded-full h-10 bg-gray-200 px-5"
                placeholder="Apa yang Anda pikirkan, Sudana?"
              />
            </div>
          </div>
          {posts.length===0 ? <LoadingCard />:posts.map((post)=>
            <PostCard key={post.id} post={post} />
            )}
          
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

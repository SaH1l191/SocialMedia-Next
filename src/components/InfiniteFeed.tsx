"use client"
import { useInfiniteQuery } from "@tanstack/react-query";
import InfiniteScroll from "react-infinite-scroll-component";
import Post from "./Post";


const fetchPosts = async()=>{
    const res =await fetch("https:///localhost:3000/api/posts")
    return res.json()
}


const InfiniteFeed =({userProfileId}:{userProfileId?:string})=>{

    const {data , error , status , hasNextPage,fetchNextPage} = useInfiniteQuery({
        queryKey : ["posts"],
        queryFn : fetchPosts
    })

    return (
    <InfiniteScroll
      dataLength={allPosts.length}
      next={fetchNextPage}
      hasMore={!!hasNextPage}
      loader={<h1>Posts are loading...</h1>}
      endMessage={<h1>All posts loaded!</h1>}
    >
      {allPosts.map((post) => (
        <Post key={post.id} post={post}/>
      ))}
    </InfiniteScroll>
  );

}
export default InfiniteFeed
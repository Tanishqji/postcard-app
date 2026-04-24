import { useContext,useState } from "react";
import { PostContext } from "../context/PostContext";
import PostCard from "./PostCard";
import Pagination from "./Pagination";



const PostList = ()=>{
const {posts,loading}= useContext(PostContext);
const [currentPage,setCurrentPage]=useState(1);

const postPerPage = 6;

if (loading)
    return <h2>Loading...</h2>

const lastIndex = currentPage*postPerPage;
const firstIndex = lastIndex-postPerPage;

const currentPosts = posts.slice(firstIndex,lastIndex)

return(
    <>
    <div style ={{
        display:"grid",
        gridTemplateColumns:"repeat(3,1fr)",
        gap :"20px"
    }}>
        {currentPosts.map((post)=>(
            <PostCard key = {post.id} post={post}/>
        ))}
    </div>

    <Pagination
    totalPosts = {posts.length}
    postPerPage = {postPerPage}
    currentPage = {currentPage}
    setCurrentPage = {setCurrentPage}
    />
    </>
)
}




export default PostList;
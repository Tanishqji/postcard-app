import { useContext } from "react";
import { PostContext } from "../context/PostContext";

const PostCard = ({post})=>{
const {deletePost} = useContext(PostContext);

return (
    <div style ={{
        border:"1px solid #ddd",
        padding:"15px",
        borderRadius:"10px",
        position:"relative",
        boxShadow:" 0 2px 5px rgba(0,0,0,0.1)"
    }}>

        <button onClick={()=>deletePost(post.id)}
            style ={{
                position:"absolute",
                top:"10px",
                right:"10px",
                background:"red",
                color:"#fff",
                border:"none",
                cursor:"pointer"
            }}>
             *
        </button>
        <h4>{post.title}</h4>
        <p>{post.body}</p>

        <img 

        src = {`https://picsum.photos/400/300?random=${post.id}`}
         alt = "post"
         style = {{width:"100%",borderRadius:"8px"}}
         
         />
    </div>
)
}



export default PostCard;
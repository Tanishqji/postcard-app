import { Children, createContext,useEffect,useState } from "react";

export const PostContext = createContext();

export const PostProvider = ({Children})=>{

    const [posts,setPosts]=useState([]);
    const [loading,setLoading]= useState(true);

    useEffect(()=>{
        setTimeout(()=>{

            fetch("")
            .then((res)=>res.json())
            .then ((data)=>{
                console.log("DATA:",data);
                setPosts(data);
                setLoading (false);
            })
        },5000);
    },[]);

    const deletePost = (id)=>{
        setPosts((Prev)=> prev.filter((p)=>p.id 
    !==id));
    }

    return (
        <PostContext.Provider value = {{posts,loading,deletePost}}>
            {Children}
        </PostContext.Provider>
    )
}





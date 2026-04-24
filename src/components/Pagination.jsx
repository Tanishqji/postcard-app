const Pagination = ({totalPosts,postsPerPage,currentPage,setCurrentPage})=>{
    const totalPages = Math.ceil(totalPosts/postsPerPage);
return(
   <div style = {{
    margin:"20px",
    textAlign:"center"
   }}>
    {[...Array(totalPages)].map((_,index)=>(
        <button key = {index}
         onClick={()=>setCurrentPage(index+1)}
         style={{
            margin:"5px",
            padding:"8px 12px",
            background: currentPage === index+1 ? "#007bff":"#aaa",
            color:"#fff",
            border:"none",
            cursor:"pointer"
         }}
        >
            {index+1}
        </button>
    ))}
   </div>
)
}

export default Pagination;
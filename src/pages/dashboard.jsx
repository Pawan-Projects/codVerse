import React from 'react'
import { useState, useEffect } from 'react';

function Dashboard() {

      const [data, setData] = useState([]);
      const [loading, setLoading] = useState(false);
      const [error, setError] = useState();
      const[search, setSearch] = useState("");



      useEffect(()=>{
        async function User() {
          setLoading(true);
          setError(false);
          try {
            const response = await fetch("https://jsonplaceholder.typicode.com/users",
                //  {
            //   method: "POST",
            //   headers: { "Content-Type": "application/json" },
            //   body: JSON.stringify({ username: name, password: password }),
            //   credentials: "include",
            // }
        );
            if (!response.ok) {
              throw new Error("not okkk");
            }
           

            setData( await response.json());
      
            setLoading(false);
          } catch (error) {
            setError(error);
          }
        }
        User()
      },[])
      
        if (loading) return <p>Loading....</p>;
        if (error) return <p>{error}</p>;
console.log(data)


//   function handleSearchClick() {
//         if (search.trim() === "") { setData(data); return; }
//         const filterBySearch = data.filter((item) => {
//             if (item.name.toLowerCase()
//                 .includes(search.toLowerCase())) { return item; }
//         })
//         setData(filterBySearch);
//     }


      const handleInputChange = (e) => { 
   
    setSearch(e.target.value)

     if (search == "") {
    setData(data);
    return;
  }

    const filteredItems = data.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
    );
 
    setData(filteredItems);
  }


  return (
    <div style={{padding:"30px"}}>
       <div   style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginBottom:"30px",
        gap:"20px"
      }}>
         <input placeholder='Search User Name' value={search} onChange={(e)=>handleInputChange(e)} style={{ border: "1px solid #0003" , width:"100%",  padding:"5px"}}></input>
        
       </div>
         <div >
             <h2 style={{paddingBottom:"30px", fontSize:"30px", fontWeight:"300"}}>Users List</h2>

    
                        <ul style={{display:"flex", gap:"20px", flexWrap:"wrap"}}>
                           
            {data?.map((item, index)=>(
               
                            <li style={{background:"black", color:"white" , textWrap:"nowrap", borderRadius:"10px", padding:"10px"}} key={index}>
                                        {item.name}
                            </li>
                        
            ))}
</ul>

                </div>
    </div>
  )
}

export default Dashboard
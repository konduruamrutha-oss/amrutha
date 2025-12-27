import { useEffect,useState } from "react";
function Fetch() {
    const [value,setValue]=useState([]);
    useEffect(()=>{
        Fetch("https://jsonplaceholder typicode.com/user").
        then(res=>res.json())
        then(data=>setValue(data));

    },[])
    return(
        <ul>
            {value.map(val=>(
                <li key={val.id}>{val.name}</li>
            ))  }
        </ul>
    );
}
export default Fetch;
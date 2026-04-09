import { useState, useEffect } from "react";

export default function GetUsers(){
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try{
                const response = await fetch("http://localhost:8080/api/users/");
                if(!response.ok){
                    throw new Error(`Response Error: ${response.status}`);
                }
                const result = await response.json();
                setUsers(result);
                console.log(result);
            }catch(err){
                setError(err.message);
                console.log(err.message);
            }finally{
                setLoading(false);
            }
        };
        
        fetchUsers();
    }, []); // Empty dependency array runs only once on mount

    if(loading) return <div>Loading...</div>;
    if(error) return <div>Error: {error}</div>;
    
}
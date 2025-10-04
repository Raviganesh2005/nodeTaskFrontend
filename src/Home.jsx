import { useEffect, useState } from "react"

function Home() {

    const [result, setResult] = useState(null);
    
    const [error, setError] = useState(null);

    useEffect(() => {
        
        const fetchData = async () => {
            
            try {
                
                const res = await fetch("http://localhost:3000", {
                    method: "get",
                    headers: { "Content-Type": "application/json" },
                })

                const response = await res.json();

                if (res.ok) {
                    
                    setResult(response);
                }
                else {
                    
                    setError({ error: "Something went wrong" });
                }
            }
            catch (error) {
                
                setError({ error: "Something went wrong" });
            }

        }

        fetchData()

    },[])

    return (

        <>
            <h1>Home</h1>
            {result && <p>{result.message}</p>}
            {error && <p>{error.error}</p>}
        </>
    )
}

export default Home
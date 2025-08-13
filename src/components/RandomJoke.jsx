import { useEffect, useState } from "react";
export default function RandomJoke(){
    const [joke,setJoke]=useState("")
    const [loading,setLoading]=useState(false)
    const [error, setError] = useState("")
    function random(max) {
        return Math.floor(Math.random() * max)

    }
    async function fetchJoke() {
            try {
                setLoading(true)
                setError("")
                const res = await fetch("https://official-joke-api.appspot.com/random_joke");
                const data = await res.json()
                
                setQuote(data.quotes[random(data.jokes.length)].joke)


            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }

        }
        useEffect(() => {
        fetchJoke()

    }, [])
    return (
        <div>
            {loading && <p>Loading.....</p>}
            {error && <p>{error}</p>}
            {!loading && !error && <p>{quote}</p>}
            <button onClick={fetchJoke}></button>
        </div>
    )
}

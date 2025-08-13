import { useEffect, useState } from "react";
export default function RandomQuote() {
    const [quote, setQuote] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    function random(max) {
        return Math.floor(Math.random() * max)

    }
    async function fetchQuote() {
            try {
                setLoading(true)
                setError("")
                const res = await fetch("https://dummyjson.com/quotes/");
                const data = await res.json()
                
                setQuote(data.quotes[random(data.quotes.length)].quote)


            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }

        }
    useEffect(() => {
        fetchQuote()

    }, [])
    return (
        <div>
            {loading && <p>Loading.....</p>}
            {error && <p>{error}</p>}
            {!loading && !error && <p>{quote}</p>}
            <button onClick={fetchQuote}></button>
        </div>
    )

}
//random function insted of taking 0 it will take random quote 
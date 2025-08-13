import { useEffect, useState } from "react";
export default function BookSearch() {
    const [results, setResults] = useState([])
    const [query, setQuery] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    useEffect(() => {
        if (!query) {
            setResults([])
            return
        }
        const controller = new AbortController()
        const timer = setTimeout(() => {
            fetchBooks(controller.signal)

        }, 500)
        return () => {
            clearTimeout(timer)
            controller.abort()
        }

    }, [query])
    async function fetchBooks(signal) {
        try {
            setLoading(true)
            setError("")
            const res = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)
                }`);
            if (!res.ok) throw Error("Could not find reslts")
            const data = await res.json()
            setResults(data.docs)

        } catch (err) {
            if (err.name == "AbortError") {
                setError(err.message)

            }
        } finally {
            setLoading(false)
        }

    }
    return (
        <div>
            <input type="text" placeholder="SEARCH FOR BOOKS...." value={query} onChange={(e) => setQuery(e.target.value)} />
            {loading && <p>Loading.....</p>}
            {error && <p>{error}</p>}
            <ul>
                {!loading && !error && results.map((book, index) => (
                    <li key={index}>{book.title}</li>
                ))}
            </ul>

        </div>
    )
}
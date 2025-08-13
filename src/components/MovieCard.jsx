import Badge from "./Badge.jsx";
export default function MovieCard({movie}){
    return (
    <div style={{
      background: "#222",
      color: "white",
      borderRadius: "10px",
      overflow: "hidden",
      boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
    }}>
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200x300?text=No+Image"}
        alt={movie.Title}
        style={{ width: "100%", height: "300px", objectFit: "cover" }}
      />
      <div style={{ padding: "10px" }}>
        <Badge text={`Year: ${movie.Year}`} />
        <Badge text={`Title: ${movie.Title}`} />
        <Badge text={`Type: ${movie.Type}`} />
      </div>
    </div>
    )
}
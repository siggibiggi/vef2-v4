import type { NewsItem as NewsItemType } from "../../types";

type Props = {
  news: NewsItemType;
};

export function NewsItem({ news }: Props) {
  return (
    <article style={{ textAlign: "left" }}>
      <h1>{news.title}</h1>
      
      <p style={{ color: "#888", marginBottom: "2rem" }}>
        <em>Skrifað af: {news.author?.name || "Óþekktur höfundur"}</em>
      </p>
      
      <div style={{ fontSize: "1.2em", fontWeight: "bold", marginBottom: "2rem" }}>
        {news.excerpt}
      </div>
      
      <hr style={{ border: "1px solid #444", marginBottom: "2rem" }} />
      
      <div style={{ whiteSpace: "pre-wrap" }}>
        {news.content}
      </div>
    </article>
  );
}
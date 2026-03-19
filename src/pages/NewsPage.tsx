import { Link, useParams } from "react-router";
import { useState, useEffect } from "react";
import { getNewsItem } from "../lib/news.api";
import type { NewsItem as NewsItemType, NewsState } from "../types";
import { LoadingSkeleton } from "../components/LoadingSkeleton/LoadingSkeleton";
import { NewsItem } from "../components/NewsItem/NewsItem";

export function NewsPage() {
  const params = useParams();
  const [newsState, setNewsState] = useState<NewsState>("initial");
  const [news, setNews] = useState<NewsItemType | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setNewsState("loading");
      const newsResponse = await getNewsItem(params.slug ?? "");

      if (newsResponse.ok) {
        setNews(newsResponse.data);
        setNewsState("data");
      } else {
        setNewsState("error");
      }
    };

    fetchData();
  }, [params.slug]);

  return (
    <section className="news-page">
      <div style={{ marginBottom: "2rem", textAlign: "left" }}>
        <Link to="/">forsíða</Link>
      </div>

      {newsState === "loading" && <LoadingSkeleton />}

      {newsState === "error" && (
        <div className="error-message">
          <h1>404 - frétt fannst ekki</h1>
          <p>ekki til lil gup</p>
        </div>
      )}

      {newsState === "data" && news && <NewsItem news={news} />}
      
    </section>
  );
}
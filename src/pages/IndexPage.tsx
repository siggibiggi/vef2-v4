import { useEffect, useState } from "react";
import { LoadingSkeleton } from "../components/LoadingSkeleton/LoadingSkeleton";
import { NewsList } from "../components/NewsList/NewsList";
import { getNews } from "../lib/news.api";
import type { NewsState, NewsItemResult } from "../types";

const LIMIT = 10;

export function IndexPage() {
  const [newsState, setNewsState] = useState<NewsState>("loading");
  const [news, setNews] = useState<NewsItemResult | null>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function fetchData() {
      setNewsState("loading");

      const newsResponse = await getNews(LIMIT, offset);

      if (!ignore) {
        if (newsResponse.ok) {
          setNews(newsResponse.data);
          setNewsState("data");
        } else {
          setNewsState("error");
        }
      }
    }

    fetchData();

    return () => {
      ignore = true;
    };
  }, [offset]);

  const handleNext = () => setOffset((prev) => prev + LIMIT);
  const handlePrev = () => setOffset((prev) => Math.max(0, prev - LIMIT));

  const total = news?.paging?.total || 0;
  const hasNext = offset + LIMIT < total;
  const hasPrev = offset > 0;

  return (
    <section>
      <h1>Fréttir!</h1>
      
      {newsState === "loading" && <LoadingSkeleton />}
      {newsState === "data" && news && <NewsList news={news.data} />}
      {newsState === "error" && <p>villa</p>}
      
      {newsState === "data" && news && (
        <div style={{ marginTop: "1rem", display: "flex", gap: "1rem", justifyContent: "center", alignItems: "center" }}>
          <button onClick={handlePrev} disabled={!hasPrev}>previous</button>
          <span>
            Síða {Math.floor(offset / LIMIT) + 1} af {Math.ceil(total / LIMIT) || 1}
          </span>
          <button onClick={handleNext} disabled={!hasNext}>next</button>
        </div>
      )}
    </section>
  );
}

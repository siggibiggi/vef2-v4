import type { NewsItem, NewsItemResult } from "../types";

type ApiResult<T> =
  | {
      data: T;
      ok: true;
    }
  | {
      ok: false;
      reason: "error" | "not-found";
      error?: Error;
    };

const API_URL = import.meta.env.VITE_API_URL || "";

/**
 * Return a list of news.
 */
export async function fetchFromApi<T>(path: string, body: unknown = null): Promise<ApiResult<T>> {
  let url;
  try {
    url = new URL(path, API_URL);
  } catch (e) {
    return {
      ok: false,
      reason: "error",
      error: e as Error,
    };
  }

  let response;
  try {
    let options: RequestInit = {}
    if (body) {
      options = { 
        method: 'POST', 
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body) 
      }
    }
    response = await fetch(url, options);
  } catch (e) {
    return {
      ok: false,
      reason: "error",
      error: e as Error,
    };
  }

  if (!response.ok) {
    console.error("response failed", response.status, response.statusText);
    return {
      ok: false,
      reason: "error",
      error: new Error("not 2xx"),
    };
  }

  let json;
  try {
    json = await response.json();
  } catch (e) {
    return {
      ok: false,
      reason: "error",
      error: e as Error,
    };
  }
  const data = json as T;

  return {
    ok: true,
    data,
  };
}

export async function getNews(limit: number = 10, offset: number = 0): Promise<ApiResult<NewsItemResult>> {
  return fetchFromApi(`/news?limit=${limit}&offset=${offset}`);
}

export async function getNewsItem(slug: string): Promise<ApiResult<NewsItem>> {
  return fetchFromApi(`/news/${slug}`);
}

export async function createNewsItem(body: Record<string, unknown>): Promise<boolean> {
  const response = await fetchFromApi('/news', body);
  return response.ok;
}
export type NewsAuthor = {
    id: number;
    email: string;
    name: string | null;
}

export type NewsItemResult = {
    data: Array<NewsItem>;
    paging: {
        limit: number;
        offset: number;
        total: number;
    }
}

export type NewsItem = {
    id: number;
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    published: boolean;
    authorId: number;
    author: NewsAuthor;
}

export type NewsState = "initial" | "loading" | "error" | "data" | "empty";
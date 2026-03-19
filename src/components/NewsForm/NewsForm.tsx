import { useState } from "react";
import { useNavigate } from "react-router";
import { createNewsItem } from "../../lib/news.api";

export function NewsForm() {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const navigate = useNavigate();

  const onSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const titleValue = formData.get('title') as string;
    
    const generatedSlug = titleValue
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9 ]/g, '')
        .replace(/\s+/g, '-');

    const body = { 
      title: titleValue,
      slug: generatedSlug,
      excerpt: formData.get('excerpt'),
      content: formData.get('content'),
      authorId: formData.get('authorId'), 
      published: true 
    };

    const response = await createNewsItem(body);
    
    if (response) {
      setStatus("success");
      navigate(`/frettir/${generatedSlug}`);
    } else {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={onSubmit}>
      {status === "error" && <p>Villa kom upp við að vista frétt.</p>}

      <div>
        <label>Titill:</label>
        <input
          type="text"
          name="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Útdráttur:</label>
        <input type="text" name="excerpt" required />
      </div>

      <div>
        <label>Meginmál:</label>
        <textarea name="content" required />
      </div>

      <div>
        <label>Höfundur ID:</label>
        <input type="number" name="authorId" required min="1" />
      </div>

      <button type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Er að vista..." : "Búa til frétt"}
      </button>
    </form>
  );
}
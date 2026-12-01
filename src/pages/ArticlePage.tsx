import { Link, useParams } from "react-router";
import { useEffect, useState } from "react";
import type { Post } from "../data/posts";
const ArticlePage = () => {
  const { id } = useParams();
  const [article, setArticle] = useState<Post | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const fetcher = async () => {
      try {
        const res = await fetch(
          `https://1hmfpsvto6.execute-api.ap-northeast-1.amazonaws.com/dev/posts/${id}`,
          {
            signal: controller.signal,
          },
        );
        if (!res.ok) throw new Error("記事を取得できませんでした");
        const data: { post: Post } = await res.json();
        setArticle(data.post);
      } catch (e) {
        if (controller.signal.aborted) return;
        setError(e instanceof Error ? e.message : "通信に失敗しました");
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };
    fetcher();
    return () => controller.abort();
  }, [id]);

  if (isLoading) {
    return <p>読み込み中です...</p>;
  }

  if (error) {
    return <div className="max-w-200 mx-auto">{error}</div>;
  }

  if (!article) {
    return (
      <div className="max-w-200 mx-auto flex flex-col gap-4">
        <p className="font-bold">記事が見つかりませんでした</p>
        <Link
          className="text-blue-600 font-bold hover:underline self-start"
          to="/"
        >
          記事一覧へ戻る
        </Link>
      </div>
    );
  } else {
    return (
      <div className="max-w-200 mx-auto flex flex-col gap-4">
        <img
          src={article.thumbnailUrl}
          alt={article.title}
          className="w-full"
        />
        <div className="flex gap-4 items-center">
          <div>
            {new Date(article.createdAt).toLocaleString("ja-JP", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
          <ul className="flex gap-1">
            {article.categories.map((category) => {
              return (
                <li
                  className="py-1 px-2 rounded-full bg-gray-200 text-gray-700 text-xs"
                  key={category}
                >
                  {category}
                </li>
              );
            })}
          </ul>
        </div>
        <h1 className="font-extrabold text-3xl">{article.title}</h1>
        <div
          className="leading-[1.8]"
          dangerouslySetInnerHTML={{ __html: article.content }}
        ></div>
        <Link
          className="text-blue-600 font-bold hover:underline self-start"
          to="/"
        >
          記事一覧へ戻る
        </Link>
      </div>
    );
  }
};

export default ArticlePage;

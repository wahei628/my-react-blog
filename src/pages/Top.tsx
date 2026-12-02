import type { Post } from "../data/posts";
import { Link } from "react-router";
import { useState, useEffect } from "react";

const Top = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const controller = new AbortController();
    const fetcher = async () => {
      try {
        const res = await fetch(
          "https://1hmfpsvto6.execute-api.ap-northeast-1.amazonaws.com/dev/posts",
          {
            signal: controller.signal,
          },
        );
        if (!res.ok) throw new Error("記事を取得できませんでした");
        const data: { posts: Post[] } = await res.json();
        setPosts(data.posts);
      } catch (e) {
        if (controller.signal.aborted) return;
        setError(e instanceof Error ? e.message : "通信に失敗しました");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };
    fetcher();
    return () => controller.abort();
  }, []);

  if (isLoading) {
    return <p>読み込み中です...</p>;
  }

  if (error) {
    return <div className="max-w-240 mx-auto">{error}</div>;
  }
  if (posts.length === 0) {
    return <div className="max-w-240 mx-auto">記事がありません</div>;
  }
  return (
    <div className="max-w-240 mx-auto">
      <h1 className="font-bold m-4 text-2xl">記事一覧</h1>
      <ul>
        {posts.map((post) => {
          return (
            <li key={post.id} className="border-b border-[#e5e7eb] py-4">
              <Link className="flex gap-5" to={`/posts/${post.id}`}>
                <img
                  src={post.thumbnailUrl}
                  alt={post.title}
                  className="h-30 w-50 shrink-0"
                />
                <div>
                  <div className="flex gap-4 items-center">
                    <div>
                      {new Date(post.createdAt).toLocaleString("ja-JP", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </div>
                    <ul className="flex gap-1">
                      {post.categories.map((category) => {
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
                  <h2 className="font-bold">{post.title}</h2>
                  <div
                    className="line-clamp-2"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                  ></div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Top;

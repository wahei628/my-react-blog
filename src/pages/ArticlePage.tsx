import { Link, useParams } from "react-router";
import { posts } from "../data/posts";

const ArticlePage = () => {
  const { id } = useParams();

  const article = posts.find((post) => post.id === Number(id));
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

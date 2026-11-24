import "./App.css";
import { posts } from "./data/posts";

function App() {
  return (
    <div className="max-w-240 mx-auto">
      <h1
        className="font-bold m-4 text-2xl"
      >
        記事一覧
      </h1>
      <ul>
        {posts.map((post) => {
          return (
            <li
              key={post.id}
              className="flex gap-5 border-b border-[#e5e7eb] py-4"
            >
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
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default App;

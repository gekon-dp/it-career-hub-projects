import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { PostsContext } from "../../context";

const API_URL = "https://6b127c2d346a7b14ea75194d.mockapi.io/posts";

export function CustomProvider({ children }) {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPosts = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { data } = await axios.get(API_URL);
      setPosts(data);
    } catch (err) {
      setError("Не удалось загрузить посты с сервера");
      console.error("Ошибка загрузки постов:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createPost = useCallback(async ({ title, text }) => {
    setError(null);
    try {
      const { data } = await axios.post(API_URL, { title, text });
      setPosts((prevPosts) => [data, ...prevPosts]);
      return data;
    } catch (err) {
      setError("Не удалось создать пост");
      console.error("Ошибка создания поста:", err);
      throw err;
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  return (
    <PostsContext.Provider
      value={{
        posts,
        isLoading,
        error,
        fetchPosts,
        createPost,
      }}>
      {children}
    </PostsContext.Provider>
  );
}

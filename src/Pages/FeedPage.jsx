import { React, useContext } from "react";
import { AppAuthentication } from "../Global/AuthContext";

const FeedPage = () => {
  const { count, handleCount } = useContext(AppAuthentication);

  return (
    <div>
      <h1>Post Count: {count}</h1>
      <button onClick={handleCount}>Add New Post</button>
    </div>
  );
};

export default FeedPage;

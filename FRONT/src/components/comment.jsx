import { React, useState } from "react";
import "./comment.css";
function Comment() {
  const [comment, setComment] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`http://localhost:5000/api/comment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ comment }),
      });
      if (res) {
        setComment("");
      }
    } catch (e) {
      console.log("Error", e);
    }
  };

  return (
    <>
      <div className="comment">
        <form onSubmit={handleSubmit}>
          <label htmlFor="comment">Leave comment</label>
          <textarea
            name="comment"
            value={comment}
            id="comment"
            onChange={(e) => setComment(e.target.value)}
          ></textarea>
          <button type="submit">Submit</button>
        </form>
      </div>
    </>
  );
}

export default Comment;

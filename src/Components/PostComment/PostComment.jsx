import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPostComments } from "../../Services/PostDetails";

export default function PostComment() {
  let { id } = useParams();
  let [comments, setComments] = useState([]);
  useEffect(() => {
    async function getComments() {
      const response = await getPostComments(id);
      if (response?.message === "success") {
        setComments(response.data.comments);
      } else {
        setComments([]);
      }
    }
    getComments();
  }, [id]);

  return (
    <div>
    {comments.map((comment)=>(
         <div key={comment._id} className="flex items-center my-3  ">
              <img
            className=" rounded-full w-10 h-10 mr-3 "
            src={comment.commentCreator.photo}
            alt={comment.commentCreator.name}
          />
        <div className="bg-gray-100 rounded-md w-full p-3">
          <h3 className="text-lg font-semibold ">
            {comment.commentCreator.name}
          </h3>
          <p>{comment.content}</p>
        </div>
        
        <p></p>
      </div>
 ))}
    </div>
  );
}

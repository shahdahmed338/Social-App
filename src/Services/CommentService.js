import axios from "axios";

export async function createCommentApi(content, id) {
  try {
    const res = await axios.post(
      "https://route-posts.routemisr.com/posts/" + id + "/comments",
      {
        content: content 
      },
      {
        headers: {
          token: localStorage.getItem("usertoken"),
        },
      },
    );

    return res.data;
  } catch (err) {
    console.log(err);
    return null;
  }
}

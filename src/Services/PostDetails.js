import axios from "axios";

export async function getSinglePostApi(id) {
  try {
    const res = await axios.get(
      "https://route-posts.routemisr.com/posts/" + id,
      {
        headers: {
          token: localStorage.getItem("usertoken"),
        },
      }
    );

    return res.data;
  } catch (err) {
    console.log(err);
    return null;
  }
}

export async function getPostComments(id) {
  try {
    const res = await axios.get(
      "https://route-posts.routemisr.com/posts/" + id + "/comments",
      {
        headers: {
          token: localStorage.getItem("usertoken"),
        },
      }
    );

    return res.data;
  } catch (err) {
    console.log(err);
    return null;
  }
}
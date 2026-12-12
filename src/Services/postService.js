import axios from "axios";

export async function createPostApi(formData) {
  try {
    const { data } = await axios.post(
      "https://route-posts.routemisr.com/posts",
      formData,
      {
        headers: {
          token: localStorage.getItem("usertoken"),
        },
      },
    );
    console.log(data);
    return data;
  } catch (err) {
    console.log(err);
  }
}

export async function updatePostApi(formData, postId) {
  try {
    const res = await axios.put(
      `https://route-posts.routemisr.com/posts/${postId}`,
      formData,
      {
        headers: {
          token: localStorage.getItem("usertoken"),
        },
      },
    );
    console.log(res.data);

    return res.data;
  } catch (err) {
    console.log(err);
  }
}

export async function likePostsApi(postId) {
  try {
    const res = await axios.put(
      `https://route-posts.routemisr.com/posts/${postId}/like`,{},
      {
        headers: {
          token: localStorage.getItem("usertoken"),
        },
      },
    );
    return res.data;
  } catch (err) {
    console.log(err);
  }
}

export async function deletePostApi(postId) {
  try {
    const res = await axios.delete(
      `https://route-posts.routemisr.com/posts/${postId}`,
      {
        headers: {
          token: localStorage.getItem("usertoken"),
        },
      },
    );
    return res.data;
  } catch (err) {
    console.error(err);
    return null;
  }
}

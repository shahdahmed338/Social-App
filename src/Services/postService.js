import axios from "axios";

export async function createPostApi(formData) {
  try {
    const {data} = await axios.post(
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

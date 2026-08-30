import axios from "axios";

export async function getUserDataApi() {
  try {
    const res = await axios.get(
      "https://route-posts.routemisr.com/users/profile-data",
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


export async function uploadPhotoApi(formData) {
  try {
    const res = await axios.put(
      "https://route-posts.routemisr.com/users/upload-photo",formData,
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

export async function userPostsApi(userId) {
  return await axios.get(
      `https://route-posts.routemisr.com/users/${userId}/posts`,
      {
        headers: {
          token: localStorage.getItem("usertoken"),
        },
      },
    ); 
}

import {
  FaUser,
  FaEnvelope,
  FaCalendarAlt,
  FaLock,
  FaEye,
  FaVenusMars,
  FaEyeSlash,
} from "react-icons/fa";
import userimg from "../../assets/woman.png";
import { Input } from "@heroui/react";
import { useContext, useRef, useState } from "react";
import { MdOutlineMail } from "react-icons/md";
import { userDataContext } from "../../context/UserDataContext";
import { IoCamera } from "react-icons/io5";
import { uploadPhotoApi } from "../../Services/UserDataService";
import UserPosts from "../UserPosts/UserPosts";
export default function Profile() {
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const { userData, setuserData } = useContext(userDataContext);
  const fileInputRef = useRef();
  const [selectedImg, setselectedImg] = useState("")
 async function handelSelectedImg(e){
    const file=e.target.files[0];
   if (!file) return;
      setselectedImg(file)
      const formData = new FormData();

  formData.append("photo", file);

  const response = await uploadPhotoApi(formData);

  console.log("Upload response:", response);
    
  }
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-5 sm:px-6 lg:px-10">
      {/* ================= Profile Header ================= */}
      <div className="mx-auto max-w-6xl overflow-hidden rounded-xl bg-white shadow-lg">
        {/* Cover */}
        <div className="h-32 bg-linear-to-r from-blue-500 via-purple-600 to-pink-500 sm:h-36"></div>

        {/* Profile Info */}
        <div className="relative px-6 pb-6 sm:px-8">
          {/* Profile Image */}
          <div className="-mt-10 flex items-end sm:-mt-12">
            <div className=" relative h-28 w-28 overflow-hidden rounded-full border-[5px] border-white bg-blue-600 shadow-md sm:h-32 sm:w-32">
              <img
                src={userData.photo}
                alt="Profile"
                className="h-full w-full object-cover"
              />
            </div>
            <IoCamera  onClick={() => fileInputRef.current.click()} className=" absolute left-30 top-25 cursor-pointer text-4xl text-blue-600" />
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={handelSelectedImg}
            />
          </div>

          {/* Name + Email + Gender */}
          <div className="ml-36 -mt-12 flex min-h-20 flex-col justify-center sm:ml-40">
            <h1 className="text-2xl font-bold text-slate-800">
              {userData.name}
            </h1>

            <div className="mt-1 flex items-center gap-2 text-gray-500">
              <MdOutlineMail className="text-blue-500 text-2xl" />
              <span>{userData.email}</span>
            </div>
          </div>

          {/* Gender */}
          <div className="absolute right-6 bottom-8 flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700 sm:right-8">
            <FaUser className="text-xs" />
            <span>{userData.gender}</span>
          </div>
        </div>
      </div>

      {/* ================= Bottom Section ================= */}
      <div className="mx-auto mt-6 grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-2">
        {/* ================= Profile Information ================= */}
        <div className="overflow-hidden rounded-xl bg-white shadow-lg">
          {/* Card Header */}
          <div className="border-b border-gray-200 px-6 py-5">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-500">
                <FaUser />
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  Profile Information
                </h2>

                <p className="text-sm text-gray-500">Your personal details</p>
              </div>
            </div>
          </div>

          {/* Information */}
          <div className="space-y-4 p-6">
            {/* Full Name */}
            <div className="flex items-center gap-4 rounded-lg bg-slate-50 p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-500">
                <FaUser />
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Full Name
                </p>

                <p className="font-semibold text-slate-800">{userData.name}</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4 rounded-lg bg-slate-50 p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-500">
                <FaEnvelope />
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Email Address
                </p>

                <p className="font-semibold text-slate-800">{userData.email}</p>
              </div>
            </div>

            {/* Date */}
            <div className="flex items-center gap-4 rounded-lg bg-slate-50 p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-purple-100 text-purple-600">
                <FaCalendarAlt />
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Date of Birth
                </p>

                <p className="font-semibold text-slate-800">
                  {userData.dateOfBirth}
                </p>
              </div>
            </div>

            {/* Gender */}
            <div className="flex items-center gap-4 rounded-lg bg-slate-50 p-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-pink-100 text-pink-500">
                <FaVenusMars />
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Gender
                </p>

                <p className="font-semibold text-slate-800">
                  {userData.gender}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ================= Change Password ================= */}
        <div className="overflow-hidden rounded-xl bg-white shadow-lg">
          {/* Card Header */}
          <div className="border-b border-gray-200 px-6 py-5">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-pink-50 text-pink-500">
                <FaLock />
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  Change Password
                </h2>

                <p className="text-sm text-gray-500">
                  Update your security credentials
                </p>
              </div>
            </div>
          </div>

          {/* Password Form */}
          <div className="space-y-5 p-6">
            {/* Current Password */}
            <div className="relative">
              <label className="absolute left-3 top-2 text-sm font-medium text-gray-700">
                Current Password
              </label>
              <Input
                placeholder="Enter your current password"
                type={showPassword ? "text" : "password"}
                startContent={<FaLock className="text-lg text-gray-400" />}
                endContent={
                  showPassword ? (
                    <FaEyeSlash
                      className="cursor-pointer text-4"
                      onClick={() => setShowPassword(false)}
                    />
                  ) : (
                    <FaEye
                      className="cursor-pointer text-4"
                      onClick={() => setShowPassword(true)}
                    />
                  )
                }
              />
            </div>

            {/* New Password */}
            <div className="relative">
              <label className="absolute left-3 top-2 text-sm font-medium text-gray-700">
                New Password
              </label>

              <Input
                placeholder="Enter your new password"
                type={showNewPassword ? "text" : "password"}
                startContent={<FaLock className="text-lg text-gray-400" />}
                endContent={
                  showNewPassword ? (
                    <FaEyeSlash
                      className="cursor-pointer text-4"
                      onClick={() => setShowNewPassword(false)}
                    />
                  ) : (
                    <FaEye
                      className="cursor-pointer text-4"
                      onClick={() => setShowNewPassword(true)}
                    />
                  )
                }
              />
            </div>

            {/* Button */}
            <button
              type="button"
              className="h-12 w-full rounded-xl bg-blue-600 text-base font-bold text-white transition hover:bg-blue-700 active:scale-[0.99]"
            >
              Update Password
            </button>
          </div>
        </div>
      </div>

<UserPosts userId={userData._id} />

    </div>
  );
}

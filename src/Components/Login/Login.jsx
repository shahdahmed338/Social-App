import React, { useState } from "react";
import style from "./Login.module.css";
import { Button, Input } from "@heroui/react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../../context/UserContext";
import { FaEye, FaEyeSlash } from "react-icons/fa";
export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  let { userToken, setUserToken } = useContext(UserContext);
  let navigate = useNavigate();
  let [userstate, setUserState] = useState("");
  let [isLoadingFlag, setisLoadingFlag] = useState(false);
  let schema = z.object({
    email: z.email("invalid email format"),
    password: z
      .string()
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_\-+=])[A-Za-z\d@$!%*?&#^()_\-+=]{8,}$/,
        "password must contain capiltal letter, small letter,number and special character",
      ),
  });

  let form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(schema),
  });
  let { register, handleSubmit, formState } = form;
  function handelRegister(values) {
    setisLoadingFlag(true);
    axios
      .post("https://route-posts.routemisr.com/users/signin", values)
      .then((res) => {
        if (res.data.success) {
          console.log(res.data);
          //programatical routing
          navigate("/");
          setisLoadingFlag(false);
          // setUserToken(localStorage.setItem("usertoken", res.data.data.token));
          localStorage.setItem("usertoken",  res.data.data.token);
          setUserToken(res.data.data.token);
        }
      })
      .catch((err) => {
        console.log(err);
        setUserState(err.response.data.message);
        setisLoadingFlag(false);
      });
  }
  return (
    <div className="w-full max-w-4xl ">
      <h1 className="text-3xl py-2 text-center font-bold">
        Welcome Back To Social App.👋{" "}
      </h1>
      <p className="text-lg text-center font-medium">
        SignIn To Join our community!
      </p>
      <h2 className="text-2xl text-red-500 text-center py-1.5">{userstate}</h2>
      <div className="container ">
        <div className="row ">
          <div className=" w-full  mx-auto ">
            <form
              className="flex flex-col gap-6"
              onSubmit={handleSubmit(handelRegister)}
              autoComplete="off"
            >
              <Input
                {...register("email")}
                label="Email"
                type="email"
                autoComplete="off"
              />
              {formState.errors.email && formState.touchedFields.email ? (
                <p className="text-red-500 text-center">
                  {formState.errors.email.message}
                </p>
              ) : (
                ""
              )}
              <Input
                {...register("password")}
                label="Password"
                type={showPassword ? "text" : "password"}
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
              {formState.errors.password && formState.touchedFields.password ? (
                <p className="text-red-500 text-center">
                  {formState.errors.password.message}
                </p>
              ) : (
                ""
              )}

              <div className="flex justify-between items-center">
                <Button isLoading={isLoadingFlag} type="submit" color="primary">
                  Login
                </Button>
                <p>
                  Doesn`t have an account?
                  <Link
                    to="/register"
                    className=" font-bold ms-1 text-blue-500 hover:underline"
                  >
                    Register
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

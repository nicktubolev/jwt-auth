import { useState } from "react";
import { useLoginMutation, useRegisterMutation } from "../api/apiSlice";
import { AuthResponse } from "../types/auth.types";
import { useDispatch } from "react-redux";
import { authUpdated } from "../app/auth/authSlice";
import { userSet } from "../app/user/userSlice";

const LoginForm = () => {
  const defaultFormData = { email: "", password: "" };
  const [formData, setFormData] = useState(defaultFormData);
  const { email, password } = formData;

  const dispatch = useDispatch();

  const [login, loginResult] = useLoginMutation();
  const [register, registerResult] = useRegisterMutation();

  const isFormFilled = Boolean(email) && Boolean(password);

  const onLogin = () => {
    if (isFormFilled)
      login({ email, password })
        .unwrap()
        .then((response: AuthResponse) => {
          localStorage.setItem("token", response.accessToken);
          dispatch(authUpdated(true));
          dispatch(userSet(response.user));
          console.log(response);
        })
        .catch((e) => console.log(e));
  };

  const onRegister = () => {
    if (isFormFilled)
      register({ email, password })
        .unwrap()
        .then((response: AuthResponse) => {
          localStorage.setItem("token", response.accessToken);
          dispatch(authUpdated(true));
          dispatch(userSet(response.user));
          console.log(response);
        })
        .catch((e) => console.log(e));
  };

  if (loginResult.isLoading || registerResult.isLoading) {
    return <h3>Loading..</h3>;
  }

  return (
    <>
      <h1 className="font-bold mb-10">Hello!</h1>
      <form className="flex flex-col gap-4 mb-5 items-start">
        <label className="text-white">Email</label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) =>
            setFormData((p) => ({ ...p, email: e.target.value }))
          }
        />
        <label className="text-white">Password</label>
        <input
          type="text"
          value={formData.password}
          onChange={(e) =>
            setFormData((p) => ({ ...p, password: e.target.value }))
          }
        />
      </form>
      <div className="flex gap-5">
        <button onClick={onLogin}>Login</button>
        <button onClick={onRegister}>Register</button>
      </div>
    </>
  );
};

export default LoginForm;

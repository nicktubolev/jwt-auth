import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import { RootState } from "./app/store";
import LoginForm from "./components/LoginForm";
import {
  useCheckAuthQuery,
  useGetUsersQuery,
  useLogoutMutation,
} from "./api/apiSlice";
import { authUpdated } from "./app/auth/authSlice";
import { userRemoved, userSet } from "./app/user/userSlice";
import { useState } from "react";

function App() {
  const isAuth = useSelector((state: RootState) => state.auth.status);
  const user = useSelector((state: RootState) => state.user);
  console.log(user);
  const dispatch = useDispatch();
  const {
    data: response,
    isError,
    isSuccess,
    error,
  } = useCheckAuthQuery(undefined, {
    skip: !localStorage.getItem("token"),
  });

  const [isGetUsersClicked, setIsGetUsersClicked] = useState(false);
  const usersResult = useGetUsersQuery(undefined, { skip: !isGetUsersClicked });

  let users;

  if (usersResult.isSuccess) {
    users = usersResult.data.map((user) => (
      <div key={user.email} className="text-white">
        {user.email}
      </div>
    ));
  }

  if (isSuccess) {
    //alternative of calling reducer
    // dispatch({ type: "auth/authUpdated", payload: true });
    dispatch(userSet(response.user));
    dispatch(authUpdated(true));
    localStorage.setItem("token", response.accessToken);
  } else if (isError) {
    console.log(error);
  }

  const [logout] = useLogoutMutation();

  const onLogout = () => {
    logout(undefined)
      .unwrap()
      .then(() => {
        localStorage.removeItem("token");
        dispatch(authUpdated(false));
        dispatch(userRemoved());
      })
      .catch((e) => console.log(e));
  };

  if (isAuth) {
    return (
      <div className="flex flex-col gap-4 text-white">
        <h1>Welcome!</h1>
        {user.isActivated ? (
          <p>Activated with {user.email}</p>
        ) : (
          <p>Email is not activated. Plead check you mailbox</p>
        )}
        <button onClick={onLogout}>logout</button>
        <button onClick={() => setIsGetUsersClicked(!isGetUsersClicked)}>
          Get list of users
        </button>
        {users}
      </div>
    );
  }

  return (
    <>
      <LoginForm />
    </>
  );
}

export default App;

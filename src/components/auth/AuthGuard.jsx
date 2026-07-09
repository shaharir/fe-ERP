// import React, { useEffect } from "react";
// import { useDispatch } from "react-redux";
// import { Navigate } from "react-router";
// import { setUser } from "../../pages/redux/slice/user.slice";

import { Navigate } from "react-router";

// const AuthGuard = ({ children }) => {
//   const dispatch = useDispatch();

//   const token = localStorage.getItem("token");
//   console.log({ token });
//   // const {
//   //   data: profileData,
//   //   isLoading,
//   //   isError,
//   // } = useProfileQuery(undefined, {
//   //   skip: !token,
//   // });
//   const profileData = {};
//   useEffect(() => {
//     if (profileData) {
//       dispatch(setUser("profileData"));
//     }
//   }, [profileData, dispatch]);
//   // const profile = { name: "sumon" };
//   // dispatch(setUser(profile));
//   if (token) {
//     return children;
//   } else return <Navigate to="/login" replace />;
// };

// export default AuthGuard;

const AuthGuard = ({ children }) => {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default AuthGuard;

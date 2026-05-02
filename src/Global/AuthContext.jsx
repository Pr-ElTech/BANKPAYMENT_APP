// import React, { createContext, useState } from "react";
// import toast from "react-hot-toast";

// export const AppAuthentication = createContext();

// const AuthContext = ({ children }) => {
//   // const [count, setCount] = useState(0);
//   // const [signupDetails, setSignupDetails] = useState({
//   //   username: "",
//   //   email: "",
//   //   password: "",
//   //   accountBalance: 50000.0,
//   //   accountDetails: null,
//   // });
//   // const [usersData, setUserData] = useState([]);
//   // const handleSignup = () => {
//   //   if (
//   //     !signupDetails.username ||
//   //     !signupDetails.email ||
//   //     !signupDetails.password
//   //   ) {
//   //     toast.error("wrong credentials❌");
//   //   }
//   // };
//   // const handleCount = () => {
//   //   count > 0 ? setCount(count + 1) : count;
//   // };

//   const initialState = {
//     signupDetail: { username: "", email: "", password: "", confirmpass:"" },
//     userData: [],
//   };

//   const signupReducer = (state, action) => {
//     switch (action.type) {
//       case "HANDLE INPUT":
//         return {
//           ...state,
//           signupDetail: {
//             ...state.signupDetail,
//             [action.field]: action.payload,
//           },
//         };
//       case "DETAIL AUTH":
//        if
//       (!state.signupDetail.username|| !state.signupDetail.email|| !state.signupDetail.password ){
//         return
//         toast.error("Credentials required❌")
//       }
//       else if(state.signupDetail.password<6) {
//         return
//         toast.error("password should be at least 6 characters!")
//       }
//       else if (state.signupDetail.password !== state.signupDetail.confirmpass) {
//         return
//         toast.error("password mismatch!❌")
//       }
//         else{
//           return
//           toast.success("signup sucessful✅")
//         }
//         };
//     }
//   };

//   return (
//     <AppAuthentication.Provider value={{ }}>
//       {children}
//     </AppAuthentication.Provider>
//   );
// };

// export default AuthContext;

import React, { createContext, useReducer } from "react";
import toast from "react-hot-toast";
import { Route, useNavigate } from "react-router-dom";

export const AppAuthentication = createContext();

const initialState = {
  signupDetail: { username: "", email: "", password: "", confirmpass: "" },
  userData: [],
  activeUserDetail: { username: "", email: "", password: "", confirmpass: "" },
  activeUser: [],
};

const signupReducer = (state, action) => {
  switch (action.type) {
    case "HANDLE_INPUT":
      return {
        ...state,
        signupDetail: {
          ...state.signupDetail,
          [action.field]: action.payload,
        },
      };
    case "REGISTER_USER":
      return {
        ...state,
        userData: [...state.userData, state.signupDetail],
        signupDetail: initialState.signupDetail,
      };
    case "ACTIVE_USERDATA":
      return {};
    case "ACTIVE_USER":
      return {};
    default:
      return state;
  }
};

const AuthContext = ({ children }) => {
  const [state, dispatch] = useReducer(signupReducer, initialState);
  const navigate = useNavigate();
  const handleSignup = (e) => {
    e.preventDefault();
    const { username, email, password, confirmpass } = state.signupDetail;

    if (!username || !email || !password) {
      return toast.error("All Credentials required! ❌");
    }
    if (password.length < 6) {
      return toast.error("Password must be at least 6 characters!");
    }
    if (password !== confirmpass) {
      return toast.error("Password mismatch! ❌");
    }

    dispatch({ type: "REGISTER_USER" });
    toast.success("Signup successful ✅");
    navigate("/loginpage");
  };

  return (
    <AppAuthentication.Provider value={{ state, dispatch, handleSignup }}>
      {children}
    </AppAuthentication.Provider>
  );
};

export default AuthContext;

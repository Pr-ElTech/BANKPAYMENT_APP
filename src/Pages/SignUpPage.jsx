import React, { useContext } from "react";
import Button from "../Components/Button";
import "../CSS/SignUpPage.css";
import { AppAuthentication } from "../Global/AuthContext";

const SignUpPage = () => {
  const { state, dispatch, handleSignup } = useContext(AppAuthentication);
  const handleOnchane = (e) => {
    dispatch({
      type: "HANDLE_INPUT",
      field: e.target.name,
      payload: e.target.value,
    });
  };

  console.log(state.signupDetail);
  return (
    <section className="SignUp-Section">
      <div className="LogoSide">
        <h1>
          PR-EL <span className="transp">BANK</span>
        </h1>
      </div>
      <form className="wrapper" onSubmit={handleSignup}>
        <div className="usernameCont">
          <input
            type="text"
            name="username"
            value={state.signupDetail.username}
            placeholder="Username"
            onChange={handleOnchane}
          />
        </div>
        <div className="emailCont">
          <input
            type="email"
            name="email"
            value={state.signupDetail.email}
            placeholder="Email"
            onChange={handleOnchane}
          />
        </div>
        <div className="passwordCont">
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={state.signupDetail.password}
            onChange={handleOnchane}
          />
        </div>
        <div className="passwordCont">
          <input
            type="password"
            name="confirmpass"
            value={state.signupDetail.confirmpass}
            placeholder="Confirm password"
            onChange={handleOnchane}
          />
        </div>
        <div className="checkboxCont">
          <input type="checkbox" />
          <p>Agree to T&C </p>
        </div>
        <div className="buttonCont">
          <Button
            onclick={handleSignup}
            className="BtnComp"
            buttonContex="Signup"
          />
          <p>Home or</p>
          <p>Login</p>
        </div>
      </form>
    </section>
  );
};

export default SignUpPage;

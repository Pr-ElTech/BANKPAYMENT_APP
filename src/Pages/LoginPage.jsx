import React from "react";
import "../CSS/SignUpPage.css";
import Button from "../Components/Button";

const LoginPage = () => {
  return (
    <section className="SignUp-Section">
      <div className="LogoSide">
        <h1>
          PR-EL <span className="transp">BANK</span>
        </h1>
      </div>
      <form className="wrapper" onSubmit={"handleSignup"}>
        <div className="emailCont">
          <input
            type="email"
            name="email"
            // value={state.signupDetail.email}
            placeholder="Email"
            // onChange={"handleOnchane"}
          />
        </div>
        <div className="passwordCont">
          <input
            type="password"
            name="password"
            placeholder="Password"
            // value={state.signupDetail.password}
            // onChange={handleOnchane}
          />
        </div>
        <div className="checkboxCont">
          <input type="checkbox" />
          <p>Agree to T&C </p>
        </div>
        <div className="buttonCont">
          <Button
            // onclick={handleSignup}
            className="BtnComp"
            buttonContex="Login"
          />
          <p>Home or</p>
          <p>Signup</p>
        </div>
      </form>
    </section>
  );
};

export default LoginPage;

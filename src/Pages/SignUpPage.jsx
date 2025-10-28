import React from "react";
import SignUpForm from "../auth/SignUpForm";
import { createUserWithEmailAndPassword, auth } from "../Config/firebaseConfig";

function SignUpPage() {
  const registerUser = (values) => {
    console.log(values);
  };
  return (
    <>
      <div className="text-center overflow-y-hidden">
        <SignUpForm registerUser={registerUser} />
      </div>
    </>
  );
}

export default SignUpPage;

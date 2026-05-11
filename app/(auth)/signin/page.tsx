import { signIn } from "@/auth";
import React from "react";

const page = () => {
  return (
    <div>
      WELCOME TO SIGN IN PAGE
      <form
        action={async (FormData) => {
          "use server";
          await signIn(FormData);
        }}
      >
        <h1>Sign Up</h1>
        <div>
          <label>Email</label>
          <input type="text" id="email" name="email" required />
        </div>
        <div>
          <label>Password</label>
          <input type="password" name="password" id="password" required />
        </div>
        <button>Sign Up</button>
      </form>
    </div>
  );
};

export default page;

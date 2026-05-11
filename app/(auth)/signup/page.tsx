import { createAccount } from "./action";

type Props = {};

const page = (props: Props) => {
  return (
    <div>
      WELCOME TO SIGN UP PAGE
      <form
        action={async (FormData) => {
          "use server";
          await createAccount(FormData);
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

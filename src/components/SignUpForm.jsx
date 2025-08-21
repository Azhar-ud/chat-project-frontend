import { signUp } from "../services/utils";
import AuthForm from "./AuthForm";

const SignUpForm = (props) => {
  const handleSignUp = async (email, password) => {
    const response = await signUp(email, password);
    return response.data;
    console.log(response.data);
  };
  return (
    <>
      <AuthForm
        onSubmit={handleSignUp}
        successMessage={"Please check your email to activate your account"}
        buttonLabel="Sign Up"
        title="Sign Up"
        setNotification={props.setNotification}
      />
    </>
  );
};

export default SignUpForm;

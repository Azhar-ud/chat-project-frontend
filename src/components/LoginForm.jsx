import { login, setToken } from "../services/utils";
import AuthForm from "./AuthForm";

const LoginForm = (props) => {
  const handleLogin = async (email, password) => {
    const response = await login(email, password);
    setToken(response.access_token);
    props.UserDispatch({ type: "SET_USER", payload: response.access_token });
    props.navigate("/");
  };
  return (
    <div>
      <AuthForm
        onSubmit={handleLogin}
        successMessage="Login successful"
        buttonLabel="Login"
        setNotification={props.setNotification}
        title="Login"
      />
    </div>
  );
};

export default LoginForm;

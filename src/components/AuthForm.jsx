import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useState } from "react";

function AuthForm(props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleAuth = async (event) => {
    event.preventDefault();
    try {
      await props.onSubmit(email, password);
      props.setNotification(props.successMessage);
      setTimeout(() => {
        props.setNotification(null);
      }, 3000);
    } catch (error) {
      console.log(error.response.data.detail);
      props.setNotification(
        error.response.data.detail || "Something went wrong"
      );
      setTimeout(() => {
        props.setNotification(null);
      }, 3000);
    }
  };
  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <Form onSubmit={handleAuth}>
        <Form.Label className="fw-bold fs-4">{props.title}</Form.Label>
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Email address</Form.Label>
          <Form.Control
            type="email"
            placeholder="Enter email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <Form.Text className="text-muted">
            We'll never share your email with anyone else.
          </Form.Text>
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </Form.Group>

        <Button variant="primary" type="submit" className="">
          {props.buttonLabel}
        </Button>
      </Form>
    </div>
  );
}

export default AuthForm;

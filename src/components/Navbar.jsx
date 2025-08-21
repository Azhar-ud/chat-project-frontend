import React from "react";
import { Navbar, Nav, Container, NavDropdown, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const AppNavbar = (props) => {
  const logOut = () => {
    localStorage.removeItem("LoggedUser");
    props.UserDispatch({ type: "LOGOUT" });
    props.navigate("/login");
    props.setNotification("Log out successful");
    setTimeout(() => {
      props.setNotification(null);
    }, 3000);
  };
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="">
      <Container>
        <Navbar.Brand href="#home">MyApp</Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to={"/"}>
              Chat
            </Nav.Link>
            {!props.user && (
              <>
                <Nav.Link as={Link} to={"/login"}>
                  Login
                </Nav.Link>
                <Nav.Link as={Link} to={"/signup"}>
                  SignUP
                </Nav.Link>
              </>
            )}
          </Nav>
          <Container className="d-flex justify-content-end"></Container>
        </Navbar.Collapse>
        {props.user && (
          <Button variant="danger" onClick={logOut}>
            Log Out
          </Button>
        )}
      </Container>
      <div className="ms-auto mt-2"></div>
    </Navbar>
  );
};

export default AppNavbar;

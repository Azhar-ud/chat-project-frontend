import { useState, useEffect, useContext } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import SignUpForm from "./components/SignUpForm";
import UserContext from "./context/UserContext";
import Chat from "./components/Chat";
import Notification from "./components/Notification";
import LoginForm from "./components/LoginForm";
import AppNavbar from "./components/Navbar";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Link,
  useNavigate,
  Navigate,
} from "react-router-dom";

function App() {
  const [notification, setNotification] = useState(null);
  const [user, UserDispatch] = useContext(UserContext);
  const navigate = useNavigate();

  useEffect(() => {
    const loggedUser = window.localStorage.getItem("LoggedUser");
    if (loggedUser) {
      UserDispatch({ type: "SET_USER", payload: loggedUser });
    }
  }, []);

  return (
    <>
      <div>
        <AppNavbar
          navigate={navigate}
          setNotification={setNotification}
          UserDispatch={UserDispatch}
          user={user}
        />
        {notification && <Notification notification={notification} />}
        <Routes>
          <Route
            path="/login"
            element={
              <LoginForm
                setNotification={setNotification}
                navigate={navigate}
                UserDispatch={UserDispatch}
              />
            }
          />
          <Route
            path="/"
            element={
              user ? (
                <Chat
                  setNotification={setNotification}
                  user={user}
                  navigate={navigate}
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/signup"
            element={
              <SignUpForm
                setNotification={setNotification}
                navigate={navigate}
              />
            }
          />
        </Routes>
      </div>
    </>
  );
}

export default App;

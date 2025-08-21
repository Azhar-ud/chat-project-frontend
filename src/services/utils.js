import axios from "axios";
const baseURL = "https://chat-project-backend-eta.vercel.app";

let token;
const setToken = (comingToken, email) => {
  const userData = {
    access_token: comingToken,
    email: email,
  };
  localStorage.setItem("LoggedUser", JSON.stringify(userData));
  token = comingToken;
};

const getToken = () => {
  const user = localStorage.getItem("LoggedUser");
  if (user) {
    return JSON.parse(user).access_token;
  }
  return null;
};

const login = async (email, password) => {
  const response = await axios.post(`${baseURL}/auth/login`, {
    email,
    password,
  });
  setToken(response.data.access_token, response.data.email);
  return response.data;
};

const signUp = async (email, password) => {
  const response = await axios.post(`${baseURL}/auth/signup`, {
    email,
    password,
  });
  return response.data;
};
const getMessages = async () => {
  try {
    const response = await axios.get(`${baseURL}/chat/`, {
      headers: {
        Authorization: `Bearer ${getToken()}`,
      },
    });
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

const sendMessage = async (content, file) => {
  const formData = new FormData();
  if (content) formData.append("msg", content);
  if (file) formData.append("file", file);
  const response = await axios.post(`${baseURL}/chat/send`, formData, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

export { login, setToken, signUp, getMessages, sendMessage };

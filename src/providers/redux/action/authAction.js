import {
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  LOADING_START,
  LOADING_END,
} from "@/providers/redux/actionType";
import axios from "axios";
import secureLocalStorage from "react-secure-storage";
import { useAuth } from "@/context/AuthContext";
const API_URL = import.meta.env.VITE_API_URL;

const commonError = "Something went wrong";

export const login = (values) => async (dispatch) => {
  dispatch({ type: LOADING_START });
  try {
    const response = await axios.post(`${API_URL}/customer/auth/login`, values);
    const { data } = response;
    const { data: loginData, status, message } = data;
    const { userData, token } = loginData ? loginData : {};
    if (status === "SUCCESS") {
      if (token) {
        // const { setToken } = useAuth();
        const user = JSON.stringify(userData);
        secureLocalStorage.setItem("token", token);
        secureLocalStorage.setItem("user", user);
        // setToken(token);
        dispatch({
          type: LOGIN_SUCCESS,
          payload: { userData, token, success: { message } },
        });
      }
    } else {
      dispatch({ type: LOADING_END });
      dispatch({
        type: LOGIN_FAILURE,
        payload: message,
      });
    }
  } catch (error) {
    dispatch({ type: LOADING_END });
    const errorMessage = error.response?.data?.message;
    dispatch({
      type: LOGIN_FAILURE,
      payload: errorMessage,
    });
  } finally {
    dispatch({ type: LOADING_END });
  }
};

export const logout = () => async (dispatch) => {
  dispatch({ type: LOADING_START });
  try {
    secureLocalStorage.removeItem("token");
    secureLocalStorage.removeItem("user");
    dispatch({ type: LOGIN_SUCCESS, payload: { userData: null, token: null } });
  } catch (error) {
    dispatch({ type: LOADING_END });
    const errorMessage = error.message || commonError;
    dispatch({
      type: LOGIN_FAILURE,
      payload: errorMessage,
    });
  } finally {
    dispatch({ type: LOADING_END });
  }
};

import {
  ADD_ADDRESS_FAILURE,
  ADD_ADDRESS_SUCCESS,
  SIGNUP_SUCCESS,
  SIGNUP_FAILURE,
  LOADING_START,
  LOADING_END,
} from "../actionType";
import axios from "axios";
import secureLocalStorage from "react-secure-storage";

const API_URL = import.meta.env.VITE_API_URL;


const commonError = "Something went wrong";

const getStoredUser = () => {
  const storedUser = secureLocalStorage.getItem("user");

  if (typeof storedUser === "string") {
    try {
      return JSON.parse(storedUser);
    } catch {
      return null;
    }
  }

  return storedUser && typeof storedUser === "object" ? storedUser : null;
};

const getAddressFromResponse = (responseData, fallbackAddress) =>
  responseData?.data?.address ||
  responseData?.data?.userData?.address ||
  responseData?.data?.user?.address ||
  fallbackAddress;

export const signupSuccess = (values) => async (dispatch) => {
  dispatch({ type: LOADING_START });
  try {
    const response = await axios.post(
      `${API_URL}/customer/signup/register`,
      values
    );
    const { data } = response;
    const { data: userData, status, message } = data;

    if (status === "SUCCESS") {
      dispatch({ type: LOADING_END });
      dispatch({
        type: SIGNUP_SUCCESS,
        payload: { userData, success: { message } },
      });
    } else {
      dispatch({ type: LOADING_END });
      dispatch({
        type: SIGNUP_FAILURE,
        payload: message ?? commonError,
      });
    }
  } catch (error) {
    dispatch({ type: LOADING_END });
    const errorMessage = error.response?.data?.message || commonError;
    dispatch({
      type: SIGNUP_FAILURE,
      payload: errorMessage,
    });
  } finally {
    dispatch({ type: LOADING_END });
  }
};

export const addCustomerAddress = (values) => async (dispatch) => {
  dispatch({ type: LOADING_START });

  try {
    const token = secureLocalStorage.getItem("token");

    if (!token) {
      const message = "Please sign in again to add your address.";
      dispatch({
        type: ADD_ADDRESS_FAILURE,
        payload: message,
      });
      return { ok: false, message };
    }

    const response = await axios.post(
      `${API_URL}/customer/profile/addAddress`,
      values,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const { data } = response;
    const { status, message } = data;

    if (status === "SUCCESS") {
      const address = getAddressFromResponse(data, values);
      const userData = {
        ...(getStoredUser() || {}),
        address,
      };

      secureLocalStorage.setItem("user", JSON.stringify(userData));
      dispatch({
        type: ADD_ADDRESS_SUCCESS,
        payload: {
          address,
          userData,
          success: { message: message || "Address saved successfully." },
        },
      });

      return { ok: true, address, userData, message };
    }

    dispatch({
      type: ADD_ADDRESS_FAILURE,
      payload: message ?? commonError,
    });
    return { ok: false, message: message ?? commonError };
  } catch (error) {
    const errorMessage = error.response?.data?.message || commonError;
    dispatch({
      type: ADD_ADDRESS_FAILURE,
      payload: errorMessage,
    });
    return { ok: false, message: errorMessage };
  } finally {
    dispatch({ type: LOADING_END });
  }
};

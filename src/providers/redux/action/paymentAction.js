import {
  PAYMENT_ACTION_SUCCESS,
  PAYMENT_ACTION_FAIL,
  LOADING_START,
  LOADING_END,
  PAYMENT_VALIDATE_SUCCESS,
  PAYMENT_VALIDATE_FAIL,
} from "../actionType";
import axios from "axios";
import secureLocalStorage from "react-secure-storage";

const API_URL = import.meta.env.VITE_API_URL;

const commonError = "Something went wrong";

export const createOrder = (orderData) => async (dispatch) => {
  dispatch({ type: LOADING_START });
  try {
    console.log("Reached action");
    const token = secureLocalStorage.getItem("token");
    console.log(token, "Token");
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    const response = await axios.post(
      `${API_URL}/customer/payments/create-order`,
      orderData
    );
    const { data } = response;
    console.log(data, 18);
    const { data: paymentData, status, message } = data;
    if (status === "SUCCESS") {
      dispatch({
        type: PAYMENT_ACTION_SUCCESS,
        payload: { paymentData, success: { message } },
      });
    } else {
      dispatch({
        type: PAYMENT_ACTION_FAIL,
        payload: message,
      });
    }
  } catch (error) {
    const errorMessage = error.response?.data?.message || commonError;
    dispatch({
      type: PAYMENT_ACTION_FAIL,
      payload: errorMessage,
    });
  } finally {
    dispatch({ type: LOADING_END });
  }
};

export const validatePayment = (paymentData) => async (dispatch) => {
  dispatch({ type: LOADING_START });
  try {
    console.log("Reached validate action");
    const token = secureLocalStorage.getItem("token");
    console.log(token, "Token");
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    const response = await axios.post(
      `${API_URL}/customer/payments/validate-payment`,
      paymentData
    );
    const { data } = response;
    console.log(data, 18);
    const { data: validatePayment, status, message } = data;
    if (status === "SUCCESS") {
      dispatch({
        type: PAYMENT_VALIDATE_SUCCESS,
        payload: { validatePayment, success: { message } },
      });
    } else {
      dispatch({
        type: PAYMENT_VALIDATE_FAIL,
        payload: message,
      });
    }
  } catch (error) {
    const errorMessage = error.response?.data?.message || commonError;
    dispatch({
      type: PAYMENT_VALIDATE_FAIL,
      payload: errorMessage,
    });
  } finally {
    dispatch({ type: LOADING_END });
  }
};

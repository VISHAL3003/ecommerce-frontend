import {
  SIGNUP_SUCCESS,
  SIGNUP_FAILURE,
  LOADING_START,
  LOADING_END,
} from "../actionType";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;


const commonError = "Something went wrong";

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

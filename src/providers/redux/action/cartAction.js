import {
  ADD_TO_CART_SUCCESS,
  ADD_TO_CART_FAILURE,
  LOADING_START,
  LOADING_END,
  LIST_CART_SUCCESS,
  LIST_CART_FAILURE,
  FETCH_PRODUCT_BY_ID_SUCCESS,
  FETCH_PRODUCT_BY_ID_FAILURE,
  UPDATE_CART_SUCCESS,
  UPDATE_CART_FAILURE,
  REMOVE_FROM_CART_SUCCESS,
  REMOVE_FROM_CART_FAILURE,
} from "@/providers/redux/actionType";
import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;

const commonError = "Something went wrong";
import secureLocalStorage from "react-secure-storage";

export const addToCart = (values) => async (dispatch) => {
  dispatch({ type: LOADING_START });
  try {
    const token = secureLocalStorage.getItem("token");
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    const response = await axios.post(`${API_URL}/customer/cart/add`, values);
    const { data } = response;
    console.log(data, 18);
    const { status, message } = data;
    if (status === "SUCCESS") {
      dispatch({
        type: ADD_TO_CART_SUCCESS,
        payload: { success: { message } },
      });
    } else {
      dispatch({ type: LOADING_END });
      dispatch({
        type: ADD_TO_CART_FAILURE,
        payload: message,
      });
    }
  } catch (error) {
    dispatch({ type: LOADING_END });
    const errorMessage = error.response?.data?.message || commonError;
    dispatch({
      type: ADD_TO_CART_FAILURE,
      payload: errorMessage,
    });
  } finally {
    dispatch({ type: LOADING_END });
  }
};

export const listCart = () => async (dispatch) => {
  dispatch({ type: LOADING_START });
  try {
    const token = secureLocalStorage.getItem("token");
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    const response = await axios.get(`${API_URL}/customer/cart/cartList`);
    const { data } = response;
    const { data: cartData, status, message } = data;
    if (status === "SUCCESS") {
      dispatch({
        type: LIST_CART_SUCCESS,
        payload: { cartData, success: { message } },
      });
    } else {
      dispatch({ type: LOADING_END });
      dispatch({
        type: LIST_CART_FAILURE,
        payload: message,
      });
    }
  } catch (error) {
    dispatch({ type: LOADING_END });
    const errorMessage = error.response?.data?.message || commonError;
    dispatch({
      type: LIST_CART_FAILURE,
      payload: errorMessage,
    });
  } finally {
    dispatch({ type: LOADING_END });
  }
};

export const updateCart = (cartId, qty, action) => async (dispatch) => {
  dispatch({ type: LOADING_START });
  try {
    const token = secureLocalStorage.getItem("token");
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    const response = await axios.put(`${API_URL}/customer/cart/update`, {
      id: cartId,
      quantity: qty,
      action,
    });
    const { data } = response;
    const { data: updatedData, status, message } = data;
    if (status === "SUCCESS") {
      dispatch({
        type: UPDATE_CART_SUCCESS,
        payload: { success: { message }, updatedData },
      });
    } else {
      dispatch({ type: LOADING_END });
      dispatch({
        type: UPDATE_CART_FAILURE,
        payload: message,
      });
    }
  } catch (error) {
    dispatch({ type: LOADING_END });
    const errorMessage = error.response?.data?.message || commonError;
    dispatch({
      type: UPDATE_CART_FAILURE,
      payload: errorMessage,
    });
  } finally {
    dispatch({ type: LOADING_END });
  }
};

export const removeFromCart = (cartId) => async (dispatch) => {
  dispatch({ type: LOADING_START });
  try {
    const token = secureLocalStorage.getItem("token");
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    const response = await axios.delete(
      `${API_URL}/customer/cart/delete/${cartId}`
    );
    const { data } = response;
    const { status, message } = data;
    if (status === "SUCCESS") {
      dispatch({
        type: REMOVE_FROM_CART_SUCCESS,
        payload: { success: { message }, removedId: cartId },
      });
    } else {
      dispatch({ type: LOADING_END });
      dispatch({
        type: REMOVE_FROM_CART_FAILURE,
        payload: message,
      });
    }
  } catch (error) {
    dispatch({ type: LOADING_END });
    const errorMessage = error.response?.data?.message || commonError;
    dispatch({
      type: REMOVE_FROM_CART_FAILURE,
      payload: errorMessage,
    });
  } finally {
    dispatch({ type: LOADING_END });
  }
};

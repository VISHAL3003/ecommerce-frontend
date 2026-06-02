import {
  FETCH_PRODUCTS_SUCCESS,
  FETCH_PRODUCTS_FAILURE,
  LOADING_START,
  LOADING_END,
  FETCH_PRODUCT_BY_ID_SUCCESS,
  FETCH_PRODUCT_BY_ID_FAILURE,
} from "@/providers/redux/actionType";
import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;

const commonError = "Something went wrong";

export const fetchProducts = () => async (dispatch) => {
  dispatch({ type: LOADING_START });
  try {
    const response = await axios.get(`${API_URL}/products/list`);
    const { data } = response;
    const { data: productsData, status, message } = data;
    if (status === "SUCCESS") {
      dispatch({
        type: FETCH_PRODUCTS_SUCCESS,
        payload: { productsData, success: { message } },
      });
    } else {
      dispatch({ type: LOADING_END });
      dispatch({
        type: FETCH_PRODUCTS_FAILURE,
        payload: message,
      });
    }
  } catch (error) {
    dispatch({ type: LOADING_END });
    const errorMessage = error.response?.data?.message || commonError;
    dispatch({
      type: FETCH_PRODUCTS_FAILURE,
      payload: errorMessage,
    });
  } finally {
    dispatch({ type: LOADING_END });
  }
};

export const fetchProductById = (id) => async (dispatch) => {
  dispatch({ type: LOADING_START });
  try {
    const response = await axios.get(`${API_URL}/products/${id}`);
    const { data } = response;
    const { data: productData, status, message } = data;
    if (status === "SUCCESS") {
      dispatch({
        type: FETCH_PRODUCT_BY_ID_SUCCESS,
        payload: { productData, success: { message } },
      });
    } else {
      dispatch({ type: LOADING_END });
      dispatch({
        type: FETCH_PRODUCT_BY_ID_FAILURE,
        payload: message,
      });
    }
  } catch (error) {
    dispatch({ type: LOADING_END });
    const errorMessage = error.response?.data?.message || commonError;
    dispatch({
      type: FETCH_PRODUCT_BY_ID_FAILURE,
      payload: errorMessage,
    });
  } finally {
    dispatch({ type: LOADING_END });
  }
};

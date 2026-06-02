import { combineReducers } from "redux";
import errorReducer from "./errorReducer";
import userReducer from "./userReducer"; 
import authReducer from "./authReducer"; 
import productsReducer from "./productsReducer";
import cartReducer from "./cartReducer";
import paymentReducer from "./paymentReducer";

const rootReducer = combineReducers({
  error: errorReducer,
  user: userReducer,
  auth: authReducer,
  products: productsReducer,
  cart: cartReducer,
  payment: paymentReducer,
});

export default rootReducer;

import { configureStore } from "@reduxjs/toolkit";
import swapiReducer from "./swapiSlice";
import todoReducer from "./todoSlice";

const store = configureStore({
  reducer: {
    swapi: swapiReducer,
    todo: todoReducer,
  },
});

export default store;

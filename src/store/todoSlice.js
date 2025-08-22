import { createSlice } from "@reduxjs/toolkit";

let nextId = 1;

const todoSlice = createSlice({
  name: "todo",
  initialState: {
    items: [],
  },
  reducers: {
    addTodo(state, action) {
      state.items.push({ id: nextId++, text: action.payload });
    },
    removeTodo(state, action) {
      state.items = state.items.filter((todo) => todo.id !== action.payload);
    },
    clearTodos(state) {
      state.items = [];
    },
  },
});

export const { addTodo, removeTodo, clearTodos } = todoSlice.actions;
export default todoSlice.reducer;

import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchPeople } from "./store/swapiSlice";
import { addTodo, removeTodo } from "./store/todoSlice";
import Header from "./components/Header";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [activeSection, setActiveSection] = useState("swapi");
  const dispatch = useDispatch();
  const { people, status, error } = useSelector((state) => state.swapi);
  const todos = useSelector((state) => state.todo.items);
  const [todoText, setTodoText] = useState("");

  useEffect(() => {
    dispatch(fetchPeople());
  }, [dispatch]);

  const handleAddTodo = () => {
    if (todoText.trim() !== "") {
      dispatch(addTodo(todoText));
      setTodoText("");
    }
  };

  return (
    <div className="App">
      <Header setActiveSection={setActiveSection} />
      <main>
        {activeSection === "swapi" && (
          <>
            <h2> SWAPI Персонажі</h2>
            {status === "loading" && <p>Завантаження...</p>}
            {status === "failed" && (
              <p style={{ color: "red" }}>Помилка: {error}</p>
            )}
            {status === "succeeded" && (
              <ul>
                {people.map((p, index) => (
                  <li key={index}>{p.name}</li>
                ))}
              </ul>
            )}
            <hr />
          </>
        )}

        {activeSection === "todo" && (
          <>
            <h2>📝 TODO</h2>
            <div>
              <input
                type="text"
                value={todoText}
                onChange={(e) => setTodoText(e.target.value)}
                placeholder="Нове завдання..."
              />
              <button onClick={handleAddTodo}>Додати</button>
            </div>
            <ul>
              {todos.map((todo) => (
                <li key={todo.id}>
                  {todo.text}
                  <button onClick={() => dispatch(removeTodo(todo.id))}>
                    ❌
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;

import { useEffect, useReducer } from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import axios from "axios";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AddTodo from "./pages/AddTodo";
import EditTodo from "./pages/EditTodo";

import {
  todoReducer,
  initialState
} from "./todoReducer";

import "./App.css";

const API = "http://localhost:5000/api/todos";

function App() {
  const [state, dispatch] = useReducer(
    todoReducer,
    initialState
  );

  const fetchTodos = async () => {
    dispatch({ type: "FETCH_START" });

    try {
      const response = await axios.get(API);

      dispatch({
        type: "FETCH_SUCCESS",
        payload: response.data
      });

    } catch (error) {
      dispatch({
        type: "FETCH_ERROR",
        payload:
          error.response?.data?.message || error.message
      });
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async (title) => {
    try {
      const response = await axios.post(API, { title });

      dispatch({
        type: "ADD_TODO",
        payload: response.data
      });

      return true;

    } catch (error) {
      alert(error.response?.data?.message || "Failed to add task");
      return false;
    }
  };

  const updateTodo = async (id, title) => {
    try {
      const response = await axios.put(
        `${API}/${id}`,
        { title }
      );

      dispatch({
        type: "UPDATE_TODO",
        payload: response.data
      });

      return true;

    } catch (error) {
      alert(error.response?.data?.message || "Failed to update task");
      return false;
    }
  };

  const toggleTodo = async (todo) => {
    try {
      const response = await axios.put(
        `${API}/${todo._id}`,
        { completed: !todo.completed }
      );

      dispatch({
        type: "UPDATE_TODO",
        payload: response.data
      });

    } catch (error) {
      alert("Failed to update task");
    }
  };

  const deleteTodo = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API}/${id}`);

      dispatch({
        type: "DELETE_TODO",
        payload: id
      });

    } catch (error) {
      alert("Failed to delete task");
    }
  };

  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={
            <Home
              todos={state.todos}
              loading={state.loading}
              error={state.error}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          }
        />

        <Route
          path="/add"
          element={
            <AddTodo onAdd={addTodo} />
          }
        />

        <Route
          path="/edit/:id"
          element={
            <EditTodo
              todos={state.todos}
              onUpdate={updateTodo}
            />
          }
        />

        <Route
          path="*"
          element={
            <div className="not-found">
              <h1>404</h1>
              <p>Page not found</p>
            </div>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
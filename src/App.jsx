import { Component, useState } from "react";

import { nanoid } from "nanoid";

import { Container } from "./components/Container/Container";

import { TodoEditor } from "./components/TodoEditor/TodoEditor";
import { Info } from "./components/Info/Info";
import { Filter } from "./components/Filter/Filter";
import { TodoList } from "./components/TodoList/TodoList";

import initialTodos from "./data/todo.json";

function App() {
	const [todos, setTodos] = useState(initialTodos);
	const [filter, setFilter] = useState("");

	const handleAdd = (text) => {
		if (!text) return;

		setTodos([...todos, { id: nanoid(), text: text, completed: false }]);
	};

	const handleFilter = (e) => {
		setFilter(e.currentTarget.value);
	};

	const handleCheck = (id) => {
		setTodos(
			todos.map((el) => {
				if (el.id == id) {
					return { ...el, completed: !el.completed };
				}

				return el;
			})
		);
	};

	const handleDelete = (id) => {
		setTodos(todos.filter((todo) => todo.id !== id));
	};

	return (
		<>
			<Container>
				<Info taskQuantity={todos.length} completedQuantity={todos.filter((todo) => todo.completed).length} />
				<Filter filterValue={filter} handleFilter={handleFilter} />
				<TodoEditor onAdd={handleAdd} />
				<TodoList todos={todos.filter((todo) => todo.text.toLowerCase().includes(filter.toLowerCase()))} onCheck={handleCheck} handleDelete={handleDelete} />
			</Container>
		</>
	);
}

export default App;

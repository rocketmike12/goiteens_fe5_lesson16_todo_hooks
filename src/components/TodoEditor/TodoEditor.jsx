import { Component } from "react";

import styles from "./TodoEditor.module.scss";

export const TodoEditor = function (props) {
	const handleSubmit = (evt) => {
		evt.preventDefault();

		const form = evt.currentTarget;
		const todo = form.elements.todo.value;

		props.onAdd(todo);

		form.reset();
	};

	return (
		<>
			<form onSubmit={handleSubmit} className={styles["todo-editor"]}>
				<input type="text" placeholder="текст" name="todo" className={styles["todo-editor__input"]} />
				<button type="submit" className={styles["todo-editor__button"]}>
					додати
				</button>
			</form>
		</>
	);
};

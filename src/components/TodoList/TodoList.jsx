import { Component } from "react";

import { Todo } from "./Todo";

import styles from "./TodoList.module.scss";

export const TodoList = function (props) {
	return (
		<>
			<ul className={styles["todo-list"]}>
				{props.todos.map((todo) => (
					<Todo onCheck={props.onCheck} handleDelete={props.handleDelete} id={todo.id} text={todo.text} completed={todo.completed} key={todo.id} />
				))}
			</ul>
		</>
	);
};

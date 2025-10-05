import { Component } from "react";

import { MdDeleteOutline } from "react-icons/md";

import styles from "./TodoList.module.scss";

export const Todo = function (props) {
	const handleDelete = () => {
		props.handleDelete(props.id);
	};

	return (
		<>
			<li className={styles["todo-list__item"]}>
				<div className={styles["todo-list__checkbox"]}>
					<input
						type="checkbox"
						checked={props.completed}
						onChange={() => {
							props.onCheck(props.id);
						}}
						className={styles["todo-list__checkbox-input"]}
					/>
					<span className={styles["todo-list__checkbox-checkmark"]}></span>
				</div>

				<p className={`${styles["todo-list__text"]} ${props.completed ? styles["todo-list__text-checked"] : ""}`}>{props.text}</p>

				<button className={styles["todo-list__delete"]} onClick={handleDelete}>
					<MdDeleteOutline />
				</button>
			</li>
		</>
	);
};

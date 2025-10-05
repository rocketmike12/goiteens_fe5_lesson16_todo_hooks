import { Component } from "react";

import styles from "./Info.module.scss";

export const Info = function (props) {
	return (
		<>
			<div className={styles["info"]}>
				<p className={styles["info__text"]}>Всього завдань: {props.taskQuantity}</p>
				<p className={styles["info__text"]}>Виконано завдань: {props.completedQuantity}</p>
			</div>
		</>
	);
};

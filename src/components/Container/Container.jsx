import { Component } from "react";
import styles from "./Container.module.scss";

export const Container = function (props) {
	return (
		<>
			<div className={styles["container"]}>{props.children}</div>
		</>
	);
};

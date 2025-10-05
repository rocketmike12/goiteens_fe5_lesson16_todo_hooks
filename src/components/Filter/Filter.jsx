import { Component } from "react";

import styles from "./Filter.module.scss";

export const Filter = function (props) {
	return (
		<>
			<div className={styles["filter"]}>
				<input type="text" placeholder="🔍" value={props.filterValue} onChange={props.handleFilter} className={styles["filter__input"]} />
			</div>
		</>
	);
};

import type { Component } from "solid-js";
import { Press } from "./Press";
import { ProgressContainer } from "./ProgressContainer";
import { UserSelect } from "./UserSelect";

export const Deposit: Component = () => {
	return (
		<ProgressContainer>
			<UserSelect />
			<Press />
		</ProgressContainer>
	);
};

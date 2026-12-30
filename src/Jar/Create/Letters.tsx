import type { Component } from "solid-js";
import { styled } from "solid-styled-components";

type Props = {
	children: string | number;
};

const Container = styled("div")({
	display: "flex",
	justifyContent: "center",
	alignItems: "center",
	padding: "0 1px",
	transform: "scale(0.8)",
});

export const Letters: Component<Props> = (props) => {
	return <Container>{props.children}</Container>;
};

import { styled } from "solid-styled-components";
import { vars } from "@/css";

const Container = styled("div")({
	fontSize: "12px",
	color: vars.progress,
});

export const Hint = () => {
	return <Container>abcdefghijklmnopqrstuvwxyz 0123456789 -</Container>;
};

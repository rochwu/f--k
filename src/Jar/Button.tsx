import type { IconCopy, IconProps } from "@tabler/icons-solidjs";
import type { Component, JSX } from "solid-js";
import { Dynamic } from "solid-js/web";
import { keyframes, styled } from "solid-styled-components";
import { vars } from "@/css";

type Props = {
	onPointerDown: JSX.CustomEventHandlersCamelCase<HTMLButtonElement>["onPointerDown"];
	icon: typeof IconCopy;
	color?: string;
	spin?: boolean;
	style?: JSX.CSSProperties;
};

const rotate = keyframes({
	to: { transform: "rotate(360deg)" },
});

const Container = styled("button")({
	all: "unset",
	cursor: "pointer",
	display: "flex",
	justifyContent: "center",
	alignItems: "center",
	backgroundColor: vars.interactive.background,
	borderRadius: "50%",

	// iOS best practices
	width: vars.buttonSize,
	aspectRatio: "1",
});

const iconProps: IconProps = {
	size: "2em",
};

export const Button: Component<Props> = (props) => {
	return (
		<Container onPointerDown={props.onPointerDown} style={props.style}>
			<Dynamic
				component={props.icon}
				{...iconProps}
				color={props.color ?? vars.interactive.hint}
				style={{
					animation: props.spin ? `${rotate} 1s linear infinite` : undefined,
				}}
			/>
		</Container>
	);
};

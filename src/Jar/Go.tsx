import { IconCoin, IconDotsCircleHorizontal } from "@tabler/icons-solidjs";
import type { Component, JSX } from "solid-js";
import { vars } from "@/css";
import { Mode, setMode } from "@/signals/meta";
import { Button } from "./Button";

type Props = {
	mode: Mode;
};

const style: JSX.CSSProperties = {
	position: "absolute",
	bottom: vars.gap,
	left: vars.gap,
};

/**
 * Decide to make `Go` with a mode so that the transition of state is clearer
 * One can only go from a specific mode to another
 */
export const Go: Component<Props> = (props) => {
	const set = () => {
		setMode(props.mode);
	};

	const mode = () => {
		switch (props.mode) {
			case Mode.List:
				return IconDotsCircleHorizontal;
			default:
				return IconCoin;
		}
	};

	return <Button onPointerDown={set} icon={mode()} style={style} />;
};

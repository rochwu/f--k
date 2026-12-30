import {
	IconCircleCheckFilled,
	IconCircleDashedCheck,
	IconCircleDashedPlus,
	IconCirclePlusFilled,
	IconCloudOff,
	IconDice6Filled,
	IconLoader2,
} from "@tabler/icons-solidjs";
import { type Component, createSignal, Index } from "solid-js";
import { styled } from "solid-styled-components";
import { vars } from "@/css";
import { Button } from "../Button";
import { gen } from "./gen";
import { Hint } from "./Hint";
import { JarNameLabel, UserNameLabel } from "./Labels";
import { save } from "./save";
import { Text, type TextProps } from "./Text";

type Props = {};

type Status = "idle" | "saving" | "taken" | "failed";

const Container = styled("div")({
	display: "flex",
	flexDirection: "column",
	position: "relative",
	gap: vars.gap,
	height: "100%",
	width: "100%",
});

const Flex = styled("div")({
	display: "flex",
	flexDirection: "row",
	position: "relative",
	gap: vars.gap,
});

const Row = styled(Flex)({
	width: "100%",
});

export const Create: Component<Props> = () => {
	const [users, setUsers] = createSignal<string[]>(["", ""]);

	const [jarName, setJarName] = createSignal(gen());
	const [status, setStatus] = createSignal<Status>("idle");

	const create = async () => {
		if (!savable() || status() === "saving") {
			return;
		}

		const name = jarName();

		setStatus("saving");

		const result = await save({
			jarName: name,
			users: users()
				.map((user) => user.trim())
				.filter(Boolean),
		});

		if (result === "saved") {
			// Reloads the page, so that the store loads the new jar
			window.location.search = new URLSearchParams({ where: name }).toString();

			return;
		}

		// Name could've changed while saving
		setStatus(result === "taken" && name !== jarName() ? "idle" : result);
	};

	const clear = (...statuses: Status[]) => {
		if (statuses.includes(status())) {
			setStatus("idle");
		}
	};

	const changeJarName: TextProps["onChange"] = (raw) => {
		// URL friendly
		const sanitized = raw.replace(/\s+/g, "-").toLowerCase();

		if (sanitized.match(/^[a-z0-9-]*$/)) {
			setJarName(sanitized);
			clear("taken", "failed");
		}
	};

	const regen = () => {
		setJarName(gen());
		clear("taken", "failed");
	};

	const lastFilled = () => {
		return !!users().at(-1);
	};

	const add = () => {
		if (lastFilled()) {
			setUsers((prev) => [...prev, ""]);
		}
	};

	const savable = () => {
		const players = users();

		return !!jarName() && !!players[0].trim() && !!players[1].trim();
	};

	const saveIcon = () => {
		if (status() === "saving") {
			return { icon: IconLoader2, spin: true };
		}

		if (!savable()) {
			return {
				icon: IconCircleDashedCheck,
				color: vars.interactive.disabled,
			};
		}

		if (status() === "failed") {
			return { icon: IconCloudOff, color: vars.danger };
		}

		return { icon: IconCircleCheckFilled };
	};

	return (
		<Container>
			<Row>
				<Text
					label={<JarNameLabel />}
					value={jarName()}
					onChange={changeJarName}
					invalid={status() === "taken"}
					autofocus
				/>
			</Row>
			<Row style={{ "justify-content": "space-between" }}>
				<Hint />
				<Flex>
					<Button icon={IconDice6Filled} onPointerDown={regen} />
					<Button {...saveIcon()} onPointerDown={create} />
				</Flex>
			</Row>
			<Index each={users()}>
				{(user, index) => {
					const change: TextProps["onChange"] = (value) => {
						setUsers((previous) => {
							return [
								...previous.slice(0, index),
								value,
								...previous.slice(index + 1),
							];
						});
						clear("failed");
					};

					return (
						<Row>
							<Text
								label={
									<UserNameLabel
										number={index + 1}
										required={index === 0 || index === 1}
									/>
								}
								defaultValue={user()}
								onChange={change}
							/>
						</Row>
					);
				}}
			</Index>
			<Row style={{ "justify-content": "end" }}>
				<Button
					icon={lastFilled() ? IconCirclePlusFilled : IconCircleDashedPlus}
					color={lastFilled() ? undefined : vars.interactive.disabled}
					onPointerDown={add}
				/>
			</Row>
		</Container>
	);
};

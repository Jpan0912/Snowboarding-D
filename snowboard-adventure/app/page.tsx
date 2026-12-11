"use client";

import { useState } from "react";

const memories = [
	{
		month: "October 2025",
		label: "Spring Beginnings",
		description: "",
		photos: [
			"/photos/october-2025/IMG_7031.PNG",
			"/photos/october-2025/IMG_9418.JPEG",
			"/photos/october-2025/IMG_9684.PNG",
		],
	},
	{
		month: "November 2025",
		label: "Spring Adventure",
		description: "",
		photos: [
			"/photos/november-2025/F34DB395-A8EE-4D8D-A5DE-3F1B1FCC6EEE.JPEG",
			"/photos/november-2025/IMG_0188.JPEG",
			"/photos/november-2025/IMG_0300.JPEG",
		],
	},
	{
		month: "December 2025",
		label: "Summer Magic",
		description: "",
		photos: [
			"/photos/december-2025/IMG_0413.PNG",
			"/photos/december-2025/IMG_0460.JPEG",
			"/photos/december-2025/IMG_0609.MP4",
		],
	},
	{
		month: "January 2026",
		label: "Peak of Summer",
		description: "",
		photos: [
			"/photos/january-2026/IMG_1376_still.JPEG",
			"/photos/january-2026/IMG_1540.JPEG",
			"/photos/january-2026/IMG_2080.JPEG",
		],
	},
	{
		month: "February 2026",
		label: "Summer Together",
		description: "",
		photos: [
			"/photos/february-2026/IMG_2710.JPEG",
			"/photos/february-2026/IMG_3012.JPEG",
			"/photos/february-2026/IMG_3175.JPEG",
		],
	},
	{
		month: "March 2026",
		label: "Autumn Checkpoint",
		description: "",
		photos: [
			"/photos/march-2026/IMG_3413.JPEG",
			"/photos/march-2026/IMG_3612.JPEG",
			"/photos/march-2026/5B9AD340-3CAC-4FC8-A0BB-B91B08FDD1E8.MP4",
		],
	},
	{
		month: "April 2026",
		label: "Autumn Adventure",
		description: "",
		photos: [
			"/photos/april-2026/IMG_3875.JPEG",
			"/photos/april-2026/IMG_3977.JPEG",
			"/photos/april-2026/63530D44-95ED-4BE9-AD3A-3E312A047CB9.MP4",
		],
	},
	{
		month: "May 2026",
		label: "Golden Autumn",
		description: "",
		photos: [
			"/photos/may-2026/att.89LklBPUxKtj7s27LzdtgUC1N0dz1cPldUAN6_2F2ns.JPEG",
			"/photos/may-2026/IMG_4426.JPEG",
			"/photos/may-2026/IMG_4529.JPEG",
		],
	},
	{
		month: "June 2026",
		label: "Winter Journey",
		description: "",
		photos: [
			"/photos/june-2026/285.JPEG",
			"/photos/june-2026/IMG_4651.MP4",
			"/photos/june-2026/IMG_4779.JPEG",
		],
	},
	{
		month: "July 2026",
		label: "Winter Adventure",
		description: "",
		photos: [
			"/photos/july-2026/IMG_5258.PNG",
			"/photos/july-2026/IMG_5389.JPEG",
			"/photos/july-2026/C9DC49C6-E7FE-4798-B7D1-75D14837A365.mp4",
		],
	},
	{
		month: "August 2026",
		label: "Cozy Winter Days",
		description: "",
		photos: [
			"/photos/august-2026/IMG_5631.JPEG",
			"/photos/august-2026/IMG_5742.JPEG",
			"/photos/august-2026/IMG_5552.MP4",
		],
	},
	{
		month: "September 2026",
		label: "Spring Approaches",
		description: "",
		photos: [
			"/photos/september-2026/IMG_5822.JPEG",
			"/photos/september-2026/IMG_5831.JPEG",
			"/photos/september-2026/A6D272B0-3C3B-49A7-9D14-65ED6B69092F.mp4",
		],
	},
	{
		month: "October 2026",
		label: "Spring One Year",
		description: "",
		photos: [
			"/photos/october-2026/IMG_6397.PNG",
			"/photos/october-2026/IMG_6422.PNG",
			"/photos/october-2026/IMG_6455.MP4",
		],
	},
	{
		month: "November 2026",
		label: "Spring Almost Home",
		description: "",
		photos: [
			"/photos/november-2026/IMG_6577.MP4",
			"/photos/november-2026/IMG_6711.MP4",
			"/photos/november-2026/IMG_6891.JPEG",
		],
	},
	{
		month: "December 2026",
		label: "Summer Finale",
		description: "",
		photos: [
			"/photos/december-2026/IMG_6958.JPEG",
			"/photos/december-2026/IMG_6960.JPEG",
		],
	},
];

const segmentSize = 6;

function getSegment(progress: number) {
	if (progress < 0) return 0;
	if (progress >= memories.length) return 2;
	return Math.min(Math.floor(progress / segmentSize), 2);
}

function getSegmentPositions(segment: number, count: number) {
	const xPattern =
		segment === 0
			? [58, 39, 61, 42, 60, 38]
			: segment === 1
			? [42, 62, 40, 59, 43, 61]
			: [58, 40, 62];

	return Array.from({ length: count }, (_, index) => ({
		top: segment === 2 ? `${18 + index * 24}%` : `${14 + index * 12}%`,
		left: `${xPattern[index]}%`,
	}));
}

export default function Home() {
	const [started, setStarted] = useState(false);
	const [progress, setProgress] = useState(-1);

	const cabinReached = progress === memories.length;
	const segment = getSegment(progress);
	const segmentStart = segment * segmentSize;
	const segmentMonths = memories.slice(segmentStart, segmentStart + segmentSize);
	const segmentPositions = getSegmentPositions(segment, segmentMonths.length);
	const currentMemory =
		progress >= 0 && progress < memories.length
			? memories[progress]
			: null;

	function rideToNextMemory() {
		setProgress((current) =>
			current < memories.length ? current + 1 : current,
		);
	}

	function previousSegment() {
		setProgress((current) => {
			if (current < 0) return current;
			const currentSegment = getSegment(current);
			if (currentSegment === 0) return -1;
			return (currentSegment - 1) * segmentSize;
		});
	}

	function nextSegment() {
		setProgress((current) => {
			if (current < 0) return 0;
			const nextSegmentIndex = getSegment(current) + 1;
			if (nextSegmentIndex >= 3) return memories.length;
			return nextSegmentIndex * segmentSize;
		});
	}

	if (!started) {
		return (
			<main className="start-screen">
				<div className="start-snow" aria-hidden="true">
					{Array.from({ length: 32 }, (_, index) => (
						<span
							key={index}
							style={{
								"--snow-left": `${(index * 37) % 100}%`,
								"--snow-delay": `${(index % 9) * -0.7}s`,
								"--snow-speed": `${7 + (index % 5)}s`,
							} as React.CSSProperties}
						/>
					))}
				</div>

				<section className="start-content">
					<div className="pixel-snowflake" aria-hidden="true">❄</div>
					<p className="start-kicker">A ONE-YEAR ADVENTURE</p>
					<h1>ANNIVERSARY</h1>
					<h2>ADVENTURE</h2>

					<button className="press-start" onClick={() => setStarted(true)}>
						PRESS START
					</button>

					<p className="start-footer">YEAR ONE · OCT 2025 — DEC 2026</p>
				</section>
			</main>
		);
	}

	return (
		<main className="mountain-screen">
			<div className="screen-snow" aria-hidden="true">
				{Array.from({ length: 24 }, (_, index) => (
					<span
						key={index}
						style={{
							"--snow-left": `${(index * 43) % 100}%`,
							"--snow-delay": `${(index % 8) * -0.8}s`,
							"--snow-speed": `${8 + (index % 4)}s`,
						} as React.CSSProperties}
					/>
				))}
			</div>

			<header className="game-header">
				<button className="back-button" onClick={() => setStarted(false)}>
					← TITLE
				</button>
				<div>
					<span>ANNIVERSARY</span>
					<strong>YEAR ONE</strong>
				</div>
				<div className="progress-copy">
					{cabinReached
						? "FINISHED"
						: `SEGMENT ${segment + 1}/3 · ${progress + 2}/${memories.length + 1}`}
				</div>
			</header>

			<section className="world-map" aria-label="Love Mountain checkpoint map">
				<div className="map-stage">
					{/* TODO: Keep or replace this purchased/generated background as your final mountain art. */}
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img
						className="mountain-image"
						src="/background/mountain_background.png"
						alt="Snowy pixel mountain valley"
					/>
					<div className="ground-band" aria-hidden="true" />
					<div className="snow-slope" aria-hidden="true" />
					<div className="snow-cap" aria-hidden="true" />

					{segment === 0 && <div className="summit">✦ START</div>}

					{segment === 2 && (
						<div className="cabin" aria-label="Cozy cabin">⌂</div>
					)}

					<div className="forest forest-left" aria-hidden="true">
						{Array.from({ length: 7 }, (_, index) => <span key={index}>▲</span>)}
					</div>
					<div className="forest forest-right" aria-hidden="true">
						{Array.from({ length: 6 }, (_, index) => <span key={index}>▲</span>)}
					</div>

					<svg className="trail" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
						<polyline
							points={[
								...(segment === 0 ? ["58,12"] : []),
								...segmentPositions.map((position) => {
									const left = Number.parseInt(position.left, 10);
									const top = Number.parseInt(position.top, 10);
									return `${left},${top}`;
								}),
								...(segment === 2 ? ["36,82"] : []),
							].join(" ")}
						/>
					</svg>

					{segment === 0 && (
						<div className="checkpoint start-checkpoint" style={{ top: "12%", left: "58%" }}>
							<span className="checkpoint-marker">{progress >= 0 ? "✓" : "▶"}</span>
							<span className="checkpoint-name">START</span>
						</div>
					)}

					{segmentMonths.map((memory, index) => {
						const globalIndex = segmentStart + index;
						const position = segmentPositions[index];

						return (
							<div
								className={`checkpoint ${globalIndex === progress ? "active" : ""} ${globalIndex < progress ? "complete" : ""}`}
								style={{ top: position.top, left: position.left }}
								key={memory.month}
								role="button"
								tabIndex={0}
								onClick={() => setProgress(globalIndex)}
								onKeyDown={(event) => {
									if (event.key === "Enter" || event.key === " ") {
										event.preventDefault();
										setProgress(globalIndex);
									}
								}}
							>
								<span className="checkpoint-marker">
									{globalIndex < progress ? "✓" : globalIndex + 1}
								</span>
								<span className="checkpoint-name">{memory.month}</span>

								{index % 2 === 0 && (
									<img
										className="checkpoint-animal"
										src={index % 4 === 0
											? "/decorations/pixel-fox-skier.svg"
											: "/decorations/pixel-bear-snowboarder.svg"}
										alt=""
									/>
								)}

								{memory.month === "October 2026" && (
									<div className="checkpoint-pumpkin" aria-label="Halloween pumpkin">
										<span className="pumpkin-eye pumpkin-eye-left" />
										<span className="pumpkin-eye pumpkin-eye-right" />
										<span className="pumpkin-smile" />
									</div>
								)}

								{(memory.month === "December 2025" || memory.month === "December 2026") && (
									<div className="checkpoint-christmas-tree" aria-label="Christmas tree">
										<span className="tree-star">★</span>
										<span className="tree-light tree-light-one" />
										<span className="tree-light tree-light-two" />
										<span className="tree-light tree-light-three" />
									</div>
								)}
							</div>
						);
					})}

					{segment === 2 && (
						<div className="checkpoint cabin-checkpoint" style={{ top: "82%", left: "36%" }}>
							<span className={`checkpoint-marker ${cabinReached ? "complete" : ""}`}>
								{cabinReached ? "✓" : "🏠"}
							</span>
							<span className="checkpoint-name">CABIN</span>
						</div>
					)}

					<div
						className="rider rider-a"
						style={
							progress < 0
								? { top: "12%", left: "58%" }
								: cabinReached
									? { top: "82%", left: "36%" }
									: {
										top: segmentPositions[progress - segmentStart]?.top ?? "12%",
										left: segmentPositions[progress - segmentStart]?.left ?? "58%",
									}
						}
						aria-label="You and your partner riding together"
					>
						🏂 <span>❤</span> 🏂
					</div>

					<div className="pixel-village" aria-label="Snowy pixel village at the base of the mountain">
						<div className="sprite-house sprite-house-1" />
						<div className="sprite-house sprite-house-2" />
						<div className="sprite-house sprite-house-3" />
						<div className="sprite-house sprite-house-4" />
					</div>
				</div>

				<div className="segment-navigation">
					<button onClick={previousSegment} disabled={segment === 0 && progress < 0}>←</button>
					<span>{segment === 0 ? "OCT 2025 — MAR 2026" : segment === 1 ? "APR — SEP 2026" : "OCT — DEC 2026"}</span>
					<button onClick={nextSegment} disabled={segment === 2}>→</button>
				</div>
			</section>

			<aside className="memory-card">
				<p className="memory-month">
					{cabinReached ? "The Summit Cabin" : progress < 0 ? "Start Here" : currentMemory?.month}
				</p>
				<h3>
					{cabinReached ? "We made it gang!!! 😎😎😎" : progress < 0 ? "Anniversary" : currentMemory?.label}
				</h3>

				{progress < 0 && !cabinReached && (
					<div className="start-anniversary-gifs">
						<img className="start-anniversary-gif" src="/background/colmillosdulces-sweetfangs.gif" alt="Sweet sleeping cat animation" />
						<img className="start-anniversary-gif" src="/background/jerry-dance.gif" alt="Jerry dancing" />
						<img className="start-anniversary-gif" src="/background/knuckle-x-sonic-humping.gif" alt="Funny character animation" />
						<img className="start-anniversary-gif" src="/background/vibing-waddle-dee.gif" alt="Vibing Waddle Dee" />
					</div>
				)}

				{currentMemory && !cabinReached && (
					<div className="memory-photos" aria-label={`${currentMemory.photos.length} media items from ${currentMemory.month}`}>
						{/* Media files are loaded from the matching month folder. */}
						{currentMemory.photos.map((photo, index) => (
							<div className={`memory-photo`} key={photo}>
								{/* eslint-disable-next-line @next/next/no-img-element */}
								{/\.mp4$/i.test(photo) ? (
									<video
										src={photo}
										controls
										playsInline
										aria-label={`${currentMemory.month} memory ${index + 1}`}
									/>
								) : (
									<img
										src={photo}
										alt={`${currentMemory.month} memory ${index + 1}`}
										onError={(event) => { event.currentTarget.style.display = "none"; }}
									/>
								)}
							</div>
						))}
					</div>
				)}

				<p>
					{/* TODO: Replace this text with the personal story for this month. */}
					{cabinReached
						? "A whole year of memories, carved into the mountain.\n\nHappy One Year Anniversary Manqi Bao babe guy!, thank you for being there for me and always supporting me this year. I love you so much bao guy. 😁🥰"
						: progress < 0
							? "Omg Wow Bao!!! 那么快就一年！！！"
							: currentMemory?.description}
				</p>

				<button
					className="ride-button"
					onClick={rideToNextMemory}
					disabled={cabinReached}
				>
					{cabinReached
						? "CABIN REACHED"
						: progress < 0
							? "RIDE TO OCTOBER →"
							: progress === memories.length - 1
								? "RIDE TO THE CABIN →"
								: "RIDE TO NEXT MEMORY →"}
				</button>

				{cabinReached && (
					<img
						className="cabin-anniversary-photo"
						src="/photos/Lucia Jason.JPG"
						alt="Lucia and Jason"
					/>
				)}
			</aside>
		</main>
	);
}

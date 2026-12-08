"use client";

import { useState } from "react";

const memories = [
	{ month: "October 2025", label: "The Beginning" },
	{ month: "November 2025", label: "Adventure Begins" },
	{ month: "December 2025", label: "Winter Magic" },
	{ month: "January 2026", label: "Snowplanet" },
	{ month: "February 2026", label: "Together in Winter" },
	{ month: "March 2026", label: "Spring Checkpoint" },
	{ month: "April 2026", label: "April Adventure" },
	{ month: "May 2026", label: "May Memories" },
	{ month: "June 2026", label: "Summer Journey" },
	{ month: "July 2026", label: "July Adventure" },
	{ month: "August 2026", label: "August Days" },
	{ month: "September 2026", label: "Autumn Approaches" },
	{ month: "October 2026", label: "One Year" },
	{ month: "November 2026", label: "Almost Home" },
	{ month: "December 2026", label: "The Final Memory" },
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
					<h1>LOVEBOARD</h1>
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
					<span>LOVEBOARD</span>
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
					<div className="snow-slope" aria-hidden="true" />

					{segment === 0 && <div className="summit">✦ START</div>}

					{segment === 2 && (
						<div className="cabin" aria-label="Cozy cabin">⌂</div>
					)}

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
							>
								<span className="checkpoint-marker">
									{globalIndex < progress ? "✓" : globalIndex + 1}
								</span>
								<span className="checkpoint-name">{memory.month}</span>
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
					{cabinReached ? "One Year Together" : progress < 0 ? "Loveboard Adventure" : currentMemory?.label}
				</h3>
				<p>
					{/* TODO: Add your personal memory for this checkpoint. */}
					{cabinReached
						? "A whole year of memories, carved into the mountain."
						: progress < 0
							? "Begin the journey from October 2025."
							: "Add your favourite memory from this month here."}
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
			</aside>
		</main>
	);
}

import styled, {css, keyframes} from 'styled-components'

const settle = keyframes`
	from {
		opacity: 0;
		transform: translateY(18px);
	}
	to {
		opacity: 1;
		transform: none;
	}
`

export const HeroSection = styled.section`
	position: relative;
	display: flex;
	flex-direction: column;
	justify-content: center;
	min-height: calc(100svh - var(--nav-height) - var(--space-xl));
	padding: clamp(2rem, 6vw, 4rem) 0;
	scroll-margin-top: var(--nav-height);
`

export const Eyebrow = styled.p`
	display: flex;
	align-items: center;
	gap: var(--space-md);
	margin: 0 0 clamp(1.25rem, 3vw, 2rem);
	font-size: 0.8125rem;
	font-weight: 600;
	letter-spacing: 0.18em;
	text-transform: uppercase;
	color: var(--color-accent);

	&::before {
		content: '';
		width: 2.5rem;
		height: 2px;
		background: currentColor;
	}
`

/* The headline is never animated: it is readable from the first paint. */
export const Headline = styled.h1`
	margin: 0;
	font-size: clamp(2.375rem, 8.4vw, 6.25rem);
	font-weight: 750;
	line-height: 1.02;
	letter-spacing: -0.04em;
	overflow-wrap: break-word;
	hyphens: auto;

	span {
		display: block;
	}

	span + span {
		font-family: var(--font-serif);
		font-style: italic;
		font-weight: 400;
		letter-spacing: -0.02em;
		color: var(--color-accent);

		@media (min-width: 768px) {
			padding-left: 8%;
		}
	}
`

export const Lower = styled.div`
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: var(--space-xl);
	margin-top: clamp(1.5rem, 4vw, 3rem);

	@media (min-width: 900px) {
		grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
		gap: 4rem;
		align-items: start;
	}
`

export const Role = styled.p`
	margin: 0 0 var(--space-md);
	font-size: clamp(1.125rem, 2.2vw, 1.5rem);
	font-weight: 650;
	line-height: 1.35;
`

export const Intro = styled.p`
	max-width: 52ch;
	margin: 0;
	font-size: 1.0625rem;
	line-height: 1.75;
	color: var(--color-text-muted);
`

export const Actions = styled.div`
	display: flex;
	flex-wrap: wrap;
	gap: var(--space-md);
	margin-top: var(--space-xl);
`

export const Action = styled.a.withConfig({
	shouldForwardProp: (prop) => prop !== '$primary',
})<{$primary?: boolean}>`
	display: inline-flex;
	align-items: center;
	gap: var(--space-sm);
	min-height: 48px;
	padding: 0.75rem 1.5rem;
	border: 1px solid
		${({$primary}) =>
			$primary ? 'transparent' : 'var(--color-border-strong)'};
	border-radius: 999px;
	background: ${({$primary}) =>
		$primary ? 'var(--color-accent)' : 'transparent'};
	color: ${({$primary}) =>
		$primary ? 'var(--color-on-accent)' : 'var(--color-text)'};
	font-weight: 550;
	text-decoration: none;
	transition:
		background var(--transition-fast),
		border-color var(--transition-fast);

	&:hover {
		border-color: var(--color-accent);
		background: ${({$primary}) =>
			$primary ? 'var(--color-accent-hover)' : 'var(--color-tint)'};
	}

	@media (prefers-reduced-motion: no-preference) {
		span {
			transition: transform var(--transition-fast);
		}

		&:hover span {
			transform: translateY(2px);
		}
	}
`

export const Motif = styled.svg`
	display: none;
	width: 100%;
	max-width: 440px;
	height: auto;
	justify-self: end;
	margin-top: -1rem;
	overflow: visible;
	fill: none;
	stroke-linejoin: round;

	@media (min-width: 900px) {
		display: block;
	}

	/* Small screens: a quiet mark beside the name, outside the text flow */
	@media (max-width: 899px) {
		display: block;
		position: absolute;
		top: 0.25rem;
		right: 0;
		width: 92px;
		margin: 0;
	}

	.back path {
		stroke: var(--color-border-strong);
		stroke-width: 1;
		opacity: 0.55;
	}

	.middle path {
		fill: var(--color-accent);
		fill-opacity: 0.12;
		stroke: var(--color-accent);
		stroke-opacity: 0.35;
	}

	.front path {
		stroke: var(--color-accent);
		stroke-width: 2;
	}

	.axis {
		stroke: var(--color-border-strong);
		stroke-dasharray: 2 7;
		opacity: 0.7;
	}

	.ring {
		stroke: var(--color-accent);
		stroke-width: 1.5;
	}

	.dot,
	.small {
		fill: var(--color-accent);
	}

	.square {
		stroke: var(--color-accent);
		stroke-width: 2;
	}

	@media (prefers-reduced-motion: no-preference) {
		.layer {
			${css`
				animation: ${settle} 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both;
			`}
		}

		.middle {
			animation-delay: 0.1s;
		}

		.front {
			animation-delay: 0.2s;
		}

		.focus {
			animation-delay: 0.35s;
		}
	}
`

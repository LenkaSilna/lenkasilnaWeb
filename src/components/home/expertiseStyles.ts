import styled from 'styled-components'

/*
 * Editorial layout: hierarchy comes from type, space and a staggered rhythm.
 * Heights always follow content.
 */
export const Header = styled.div`
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: var(--space-lg);

	@media (min-width: 900px) {
		grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
		gap: 5rem;
		align-items: end;
	}
`

export const Intro = styled.p`
	max-width: 34ch;
	margin: 0;
	font-family: var(--font-serif);
	font-size: clamp(1.25rem, 2.4vw, 1.625rem);
	font-style: italic;
	line-height: 1.45;
`

export const Areas = styled.div`
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: 3rem;
	align-items: start;
	margin-top: clamp(3rem, 7vw, 5.5rem);

	@media (min-width: 900px) {
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}
`

export const Area = styled.article`
	@media (min-width: 900px) {
		&:nth-child(2) {
			margin-top: 3.5rem;
		}

		&:nth-child(3) {
			margin-top: 7rem;
		}
	}

	/* Single column: shift every other block instead */
	@media (min-width: 600px) and (max-width: 899px) {
		max-width: 75%;

		&:nth-child(2) {
			justify-self: end;
		}
	}
`

export const Glyph = styled.svg`
	display: block;
	width: 56px;
	height: 56px;
	margin-bottom: var(--space-lg);
	fill: var(--color-accent);
	fill-opacity: 0.1;
	stroke: var(--color-accent);
	stroke-width: 1.5;

	.core {
		fill-opacity: 1;
		stroke: none;
	}
`

export const AreaTitle = styled.h3`
	margin: 0 0 var(--space-md);
	font-size: 1.5rem;
	line-height: 1.25;
	letter-spacing: -0.015em;
	overflow-wrap: break-word;
	hyphens: auto;
`

export const AreaBody = styled.div`
	line-height: 1.75;
	color: var(--color-text-muted);

	p {
		margin: 0;
	}

	p + p {
		margin-top: var(--space-md);
	}

	strong {
		color: var(--color-text);
		font-weight: 600;
	}
`

export const Stack = styled.section`
	margin-top: clamp(3rem, 6vw, 4.5rem);
	padding: var(--space-md) var(--space-lg) var(--space-lg);
	border-radius: 16px;
	background: var(--color-tint);
`

export const StackTitle = styled.h3`
	margin: 0 0 var(--space-md);
	font-size: 1.125rem;
	scroll-margin-top: calc(var(--nav-height) + var(--space-lg));
`

/*
 * Compact overview: category name and tools run in one text flow on phones,
 * wider screens set the categories side by side.
 */
export const ToolList = styled.dl`
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: 0;
	margin: 0;
	font-size: 0.8125rem;
	line-height: 1.8;

	@media (min-width: 600px) {
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-md) var(--space-xl);
	}

	@media (min-width: 1000px) {
		grid-template-columns: repeat(4, minmax(0, 1fr));
	}
`

export const ToolRow = styled.div`
	& + & {
		margin-top: var(--space-sm);
		padding-top: var(--space-sm);
		border-top: 1px solid var(--color-border);
	}

	dt {
		display: inline;
		margin-right: var(--space-sm);
		font-weight: 600;
	}

	dd {
		display: inline;
		margin: 0;
	}

	ul {
		display: inline;
		list-style: none;
		padding: 0;
		margin: 0;
	}

	li {
		display: inline-flex;
		align-items: center;
		gap: 5px;
		margin-right: 0.75rem;
		white-space: nowrap;
	}

	@media (min-width: 600px) {
		& + & {
			margin-top: 0;
			padding-top: 0;
			border-top: 0;
		}

		dt,
		dd,
		ul {
			display: block;
		}

		dt {
			margin: 0 0 2px;
			font-weight: 400;
			color: var(--color-text-muted);
			padding-bottom: 2px;
			border-bottom: 1px solid var(--color-border);
		}

		ul {
			display: flex;
			flex-wrap: wrap;
		}
	}

	img {
		width: 14px;
		height: 14px;
		object-fit: contain;
	}

	/* Dark monochrome logos would disappear on the dark background */
	[data-theme='dark'] & img[src$='/github.svg'],
	[data-theme='dark'] & img[src$='/nextjs.svg'],
	[data-theme='dark'] & img[src$='/circleci.svg'] {
		filter: invert(0.9);
	}

	[data-theme='dark'] & img[src$='/insomnia.svg'] {
		filter: brightness(2);
	}

	[data-theme='dark'] & img[src$='/sentry.svg'] {
		filter: brightness(0) invert(0.85);
	}
`

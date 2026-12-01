import styled from 'styled-components'

const columns = `
	display: grid;
	grid-template-columns: minmax(0, 1fr);

	@media (min-width: 768px) {
		grid-template-columns: minmax(0, 16rem) minmax(0, 1fr);
		column-gap: 3rem;
	}
`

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
	margin-top: clamp(3.5rem, 7vw, 5.5rem);
	padding: var(--space-lg);
	border-radius: 16px;
	background: var(--color-tint);
`

export const StackTitle = styled.h3`
	margin: 0 0 var(--space-lg);
	font-size: 1.125rem;
	scroll-margin-top: calc(var(--nav-height) + var(--space-lg));
`

export const ToolList = styled.dl`
	margin: 0;
	font-size: 0.875rem;
	line-height: 1.7;
`

export const ToolRow = styled.div`
	${columns}

	& + & {
		margin-top: var(--space-sm);
	}

	dt {
		color: var(--color-text-muted);
	}

	dd {
		margin: 0;
	}

	ul {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-xs) var(--space-lg);
		list-style: none;
		padding: 0;
		margin: 0;
	}

	li {
		display: inline-flex;
		align-items: center;
		gap: 6px;
	}

	img {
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

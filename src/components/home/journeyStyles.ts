import styled from 'styled-components'

export const Timeline = styled.ol`
	list-style: none;
	margin: 0;
	padding: 0;
`

export const Entry = styled.li.withConfig({
	shouldForwardProp: (prop) => prop !== '$current',
})<{$current: boolean}>`
	position: relative;
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: var(--space-sm);
	padding: 0 0 3rem 2rem;

	/* The line connects the markers and stops at the last one */
	&::before {
		content: '';
		position: absolute;
		top: 0.5rem;
		bottom: -0.5rem;
		left: 6px;
		width: 1px;
		background: var(--color-border-strong);
		opacity: 0.45;
	}

	&:last-child {
		padding-bottom: 0;
	}

	&:last-child::before {
		display: none;
	}

	&::after {
		content: '';
		position: absolute;
		top: 0.4rem;
		left: 0;
		width: 13px;
		height: 13px;
		border: 2px solid var(--color-accent);
		border-radius: 50%;
		background: ${({$current}) =>
			$current ? 'var(--color-accent)' : 'var(--color-tint)'};
		box-sizing: border-box;
	}

	@media (min-width: 900px) {
		grid-template-columns: 15rem minmax(0, 1fr);
		gap: 3rem;
	}
`

export const Period = styled.span`
	font-family: var(--font-serif);
	font-size: 1.125rem;
	font-style: italic;
	color: var(--color-accent);
`

export const Role = styled.h3`
	margin: 0 0 var(--space-xs);
	font-size: 1.375rem;
	line-height: 1.3;
	letter-spacing: -0.01em;
`

export const Meta = styled.p`
	margin: 0;
	font-size: 0.9375rem;
	color: var(--color-text-muted);

	strong {
		color: var(--color-text);
		font-weight: 600;
	}
`

export const Context = styled.p`
	max-width: 60ch;
	margin: var(--space-md) 0 var(--space-sm);
	line-height: 1.7;
`

export const Details = styled.details`
	summary {
		display: inline-flex;
		align-items: center;
		gap: var(--space-xs);
		min-height: 32px;
		cursor: pointer;
		list-style: none;
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--color-accent);
	}

	summary::-webkit-details-marker {
		display: none;
	}

	summary::after {
		content: '+';
	}

	&[open] summary::after {
		content: '−';
	}

	p {
		max-width: 60ch;
		margin: var(--space-sm) 0 0;
		line-height: 1.7;
		color: var(--color-text-muted);
	}
`

export const Tags = styled.ul`
	display: flex;
	flex-wrap: wrap;
	gap: var(--space-xs) var(--space-sm);
	list-style: none;
	margin: var(--space-md) 0 var(--space-sm);
	padding: 0;

	li {
		padding: 2px 10px;
		border: 1px solid var(--color-border-strong);
		border-radius: 999px;
		font-size: 0.75rem;
		color: var(--color-text-muted);
	}
`

export const OrgLink = styled.a`
	display: inline-block;
	margin-right: var(--space-md);
	padding: 0.25rem 0;
	font-size: 0.8125rem;
	color: var(--color-text-muted);
	text-decoration: none;

	&:hover {
		color: var(--color-accent);
	}
`

export const MoreButton = styled.button`
	margin-top: 3rem;
	min-height: 44px;
	padding: 0.5rem 1.25rem;
	border: 1px solid var(--color-border-strong);
	border-radius: 999px;
	background: transparent;
	color: var(--color-text);
	font: inherit;
	font-size: 0.9375rem;
	cursor: pointer;

	&:hover {
		border-color: var(--color-accent);
	}
`

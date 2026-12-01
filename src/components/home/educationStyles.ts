import styled from 'styled-components'

export const Schools = styled.ul`
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
	gap: 3rem;
	list-style: none;
	margin: 0;
	padding: 0;
`

export const School = styled.li`
	img {
		display: block;
		object-fit: contain;
		margin-bottom: var(--space-md);
	}

	h3 {
		margin: 0 0 var(--space-xs);
		font-size: 1.375rem;
		line-height: 1.3;
	}

	p {
		margin: 0;
		font-family: var(--font-serif);
		font-size: 1.125rem;
		font-style: italic;
	}

	small {
		display: block;
		margin-top: var(--space-xs);
		color: var(--color-text-muted);
	}
`

export const Columns = styled.div`
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: 3rem;
	margin-top: 4.5rem;

	@media (min-width: 900px) {
		grid-template-columns: minmax(0, 7fr) minmax(0, 4fr);
		gap: 5rem;
		align-items: start;
	}
`

export const Subtitle = styled.h3`
	margin: 0 0 var(--space-lg);
	font-size: 1.125rem;
	scroll-margin-top: calc(var(--nav-height) + var(--space-lg));
`

export const CourseList = styled.ul`
	list-style: none;
	margin: 0;
	padding: 0;

	li {
		display: grid;
		grid-template-columns: 3.5rem minmax(0, 1fr);
		gap: var(--space-sm);
		padding: 0.375rem 0;
		font-size: 0.9375rem;
		line-height: 1.6;
	}

	li > span:first-child {
		font-family: var(--font-serif);
		font-style: italic;
		color: var(--color-accent);
	}

	a {
		color: inherit;
		text-underline-offset: 3px;
	}
`

export const MoreCourses = styled.details`
	summary {
		display: inline-flex;
		align-items: center;
		gap: var(--space-xs);
		min-height: 40px;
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
`

export const Levels = styled.ul`
	list-style: none;
	margin: 0;
	padding: 0;

	li {
		display: grid;
		grid-template-columns: 2rem minmax(0, 1fr) auto;
		align-items: center;
		gap: var(--space-sm);
		padding: 0.625rem 0;
	}

	strong {
		font-family: var(--font-serif);
		font-size: 1.125rem;
		font-style: italic;
		font-weight: 400;
		color: var(--color-accent);
	}
`

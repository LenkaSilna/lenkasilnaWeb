import styled from 'styled-components'

export const Questions = styled.div`
	details {
		border-bottom: 1px solid var(--color-border);
	}

	summary {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: var(--space-lg);
		padding: var(--space-lg) 0;
		cursor: pointer;
		list-style: none;
		font-size: 1.125rem;
		font-weight: 600;
		line-height: 1.4;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	summary::after {
		content: '+';
		flex-shrink: 0;
		font-family: var(--font-serif);
		font-size: 1.75rem;
		font-weight: 400;
		color: var(--color-accent);
	}

	details[open] summary::after {
		content: '−';
	}

	summary:hover {
		color: var(--color-accent);
	}

	p {
		max-width: 60ch;
		margin: 0;
		padding-bottom: var(--space-lg);
		line-height: 1.75;
		color: var(--color-text-muted);
	}

	a {
		color: var(--color-accent);
		text-underline-offset: 3px;
	}
`

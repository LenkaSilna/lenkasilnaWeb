import styled from 'styled-components'
import {DisplayTitle, EditorialSection} from './editorialStyles'

export const ContactSection = styled(EditorialSection)`
	padding-top: clamp(4.5rem, 12vw, 9rem);
	padding-bottom: clamp(4.5rem, 12vw, 9rem);
	/* The band runs into the footer: cancels the bottom padding of <main> */
	margin-bottom: calc(-1 * var(--space-lg));

	@media (min-width: 768px) {
		margin-bottom: calc(-1 * var(--space-xl));
	}
`

export const ContactHead = styled.div`
	display: flex;
	flex-direction: column;
	gap: var(--space-lg);

	@media (min-width: 900px) {
		flex-direction: row;
		align-items: flex-end;
		justify-content: space-between;
		gap: 4rem;
	}
`

/* The three area shapes from Expertise, repeated as a closing mark */
export const ContactMotif = styled.div`
	display: flex;
	order: -1;
	gap: var(--space-md);

	svg {
		width: 32px;
		height: 32px;
		margin: 0;
	}

	@media (min-width: 900px) {
		order: 0;
		align-items: flex-end;
		gap: var(--space-lg);

		svg {
			width: 80px;
			height: 80px;
		}

		/* The same staggered rhythm as the areas above */
		svg:nth-child(2) {
			transform: translateY(-2rem);
		}

		svg:nth-child(3) {
			transform: translateY(-4rem);
		}
	}
`

export const ContactTitle = styled(DisplayTitle)`
	font-size: clamp(3rem, 12vw, 7.5rem);
	line-height: 1.02;
	letter-spacing: -0.04em;
`

export const ContactTagline = styled.p`
	max-width: 20ch;
	margin: var(--space-md) 0 0;
	font-family: var(--font-serif);
	font-size: clamp(1.75rem, 4.8vw, 3.5rem);
	font-style: italic;
	line-height: 1.2;
	letter-spacing: -0.02em;
	color: var(--color-accent);
	text-wrap: balance;
`

export const ContactDetails = styled.div`
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: var(--space-xl);
	margin-top: clamp(2.5rem, 6vw, 4.5rem);
	padding-top: var(--space-xl);
	border-top: 1px solid var(--color-border);

	@media (min-width: 900px) {
		grid-template-columns: minmax(0, 1fr) auto;
		align-items: center;
		gap: 4rem;
	}
`

export const ContactIntro = styled.p`
	max-width: 48ch;
	margin: 0;
	font-size: 1.0625rem;
	line-height: 1.75;
`

export const ContactActions = styled.ul`
	display: flex;
	flex-wrap: wrap;
	gap: var(--space-md);
	list-style: none;
	align-items: flex-start;
	margin: 0;
	padding: 0;

	li:first-child a {
		min-height: 56px;
		padding-inline: 2rem;
		font-size: 1.0625rem;
	}

	li:not(:first-child) a {
		min-height: 56px;
	}

	@media (max-width: 599px) {
		flex-direction: column;
		align-items: stretch;

		a {
			display: flex;
			justify-content: center;
		}
	}
`

export const BookingNote = styled.p`
	margin: var(--space-sm) 0 0;
	font-size: 0.8125rem;
	text-align: center;
	color: var(--color-text-muted);
`

export const FormSlot = styled.div`
	margin-top: clamp(2.5rem, 6vw, 4rem);
`

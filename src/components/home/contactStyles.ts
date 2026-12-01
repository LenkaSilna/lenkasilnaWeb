import styled from 'styled-components'
import {DisplayTitle} from './editorialStyles'

export const ContactTitle = styled(DisplayTitle)`
	font-size: clamp(2.5rem, 7vw, 4.75rem);
`

export const ContactActions = styled.ul`
	display: flex;
	flex-wrap: wrap;
	gap: var(--space-md);
	list-style: none;
	margin: var(--space-xl) 0 0;
	padding: 0;
`

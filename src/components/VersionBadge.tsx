import styled from 'styled-components'

const Badge = styled.div`
	position: fixed;
	bottom: 3.5rem;
	right: 0.75rem;
	font-size: 0.6875rem;
	color: var(--color-text-muted);
	background: var(--color-surface);
	padding: 0.2rem 0.5rem;
	border-radius: 4px;
	pointer-events: none;
	user-select: none;
	z-index: 50;
`

const VersionBadge = () => (
	<Badge aria-hidden="true">v{process.env.NEXT_PUBLIC_APP_VERSION}</Badge>
)

export default VersionBadge

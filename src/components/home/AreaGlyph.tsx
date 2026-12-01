import {Glyph} from './expertiseStyles'

const SHAPES = {
	// Echoes the planes, point and square of the hero motif
	quality: <path d="M4 24 24 6l20 18-20 18Z" />,
	frontend: <rect x="8" y="8" width="32" height="32" />,
	ai: <circle cx="24" cy="24" r="18" />,
}

const AreaGlyph = ({area}: {area: keyof typeof SHAPES}) => (
	<Glyph viewBox="0 0 48 48" aria-hidden="true" focusable="false">
		{SHAPES[area]}
		<circle className="core" cx="24" cy="24" r="4" />
	</Glyph>
)

export default AreaGlyph

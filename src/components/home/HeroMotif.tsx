import {Motif} from './heroStyles'

/**
 * Three offset planes meeting in one point: several perspectives, one product.
 * Purely decorative.
 */
const HeroMotif = () => (
	<Motif viewBox="0 0 440 340" aria-hidden="true" focusable="false">
		<g className="layer back">
			<path d="M40 118 220 34l180 84-180 84Z" />
		</g>
		<g className="layer middle">
			<path d="M40 170 220 86l180 84-180 84Z" />
		</g>
		<g className="layer front">
			<path d="M40 222 220 138l180 84-180 84Z" />
		</g>
		<g className="layer focus">
			<path className="axis" d="M220 8v318" />
			<circle className="ring" cx="220" cy="170" r="34" />
			<circle className="dot" cx="220" cy="170" r="9" />
			<rect className="square" x="388" y="48" width="18" height="18" />
			<circle className="small" cx="52" cy="292" r="6" />
		</g>
	</Motif>
)

export default HeroMotif

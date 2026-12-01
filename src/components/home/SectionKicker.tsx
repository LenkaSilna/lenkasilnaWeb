import {Kicker} from './editorialStyles'

/** Decorative section number followed by the section name. */
const SectionKicker = ({index, label}: {index: number; label: string}) => (
	<Kicker>
		<span aria-hidden="true">{String(index).padStart(2, '0')}</span>
		{label}
	</Kicker>
)

export default SectionKicker

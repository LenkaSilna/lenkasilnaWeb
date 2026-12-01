import {test, expect} from '@playwright/test'
import {LOCALES} from './fixtures'
import {
	getPublicProjects,
	labProjects,
	type LabProject,
} from '../src/components/home/labData'

test('all locales define the same, non-empty keys', () => {
	const expected = Object.keys(LOCALES[0].messages).sort()
	for (const {messages} of LOCALES) {
		expect(Object.keys(messages).sort()).toEqual(expected)
		expect(Object.values(messages).filter((v) => !v.trim())).toEqual([])
	}
})

test('copy avoids generic marketing phrases', () => {
	expect(JSON.stringify(LOCALES[0].messages)).not.toMatch(
		/passionate|cutting-edge|innovative solutions|world-class|seamless/i
	)
})

test.describe('Personal Lab publication rules', () => {
	const project = (id: string, visibility: LabProject['visibility']) =>
		({id, visibility}) as LabProject

	test('nothing is published yet', () => {
		expect(getPublicProjects(labProjects)).toEqual([])
	})

	test('hidden projects are excluded and at most three are shown', () => {
		const list = ['a', 'b', 'c', 'd'].map((id) => project(id, 'public'))
		const shown = getPublicProjects([project('x', 'hidden'), ...list])
		expect(shown.map((p) => p.id)).toEqual(['a', 'b', 'c'])
	})
})

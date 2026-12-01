import type {Locale} from '../../localization/locales'

export type LabStatus = 'concept' | 'prototype' | 'in-development' | 'live'

export type LabProject = {
	id: string
	title: string
	problem: Record<Locale, string>
	approach: Record<Locale, string>
	/** Must reflect evidence, never ambition */
	status: LabStatus
	/** Only a working, verified output. No link is shown without it. */
	verifiedUrl?: string
	/** Only `public` projects are rendered */
	visibility: 'public' | 'hidden'
	/** Date the status was last verified, `YYYY-MM-DD` */
	updatedAt: string
}

export const LAB_PROJECT_LIMIT = 3

/**
 * Add a project only after the owner approves it. This file ships to the
 * browser (and the repository is public), so do not keep drafts here.
 */
export const labProjects: LabProject[] = []

export const getPublicProjects = (projects: LabProject[]): LabProject[] =>
	projects
		.filter((project) => project.visibility === 'public')
		.slice(0, LAB_PROJECT_LIMIT)

export const publicLabProjects = getPublicProjects(labProjects)

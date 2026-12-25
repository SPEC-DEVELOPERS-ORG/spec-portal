import { useParams, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { getDivision } from '../data/divisions'
import {
  getDivisionResources,
  getDivisionRoadmap,
  getDivisionTeammates,
} from '../data/divisionDetailsDemo'
import OverviewTab from '../components/division/OverviewTab'
import RoadmapTab from '../components/division/RoadmapTab'
import ResourcesTab from '../components/division/ResourcesTab'
import TeammatesTab from '../components/division/TeammatesTab'
import WelcomeBanner from '../components/dashboard/WelcomeBanner'
import DivisionEventsPreview from '../components/events/DivisionEventsPreview'
import AnnouncementsPanel from '../components/division/AnnouncementsPanel'

const VALID_TAB_IDS = new Set(['overview', 'roadmap', 'resources', 'teammates'])

export default function DivisionDetails({ divisionSlug }) {
  const { slug: routeSlug } = useParams()
  const { user } = useAuth()
  const [searchParams] = useSearchParams()

  const division = getDivision(routeSlug || divisionSlug)
  const requestedTab = searchParams.get('tab')
  const activeTab = VALID_TAB_IDS.has(requestedTab) ? requestedTab : 'overview'

  // DivisionRoute guards URL-based division pages before this component renders.
  if (!division) return null

  const roadmapStages = getDivisionRoadmap(division.slug)
  const resources = getDivisionResources(division.slug)
  const teammates = getDivisionTeammates(division.slug)

  return (
    <div className="space-y-6">
      {activeTab === 'overview' && (
        <WelcomeBanner memberName={user?.name || 'Member'} division={division} />
      )}

      <section
        aria-label={`${division.name} division ${activeTab}`}
        className="space-y-5"
      >
        {activeTab === 'overview' && (
          <>
            <OverviewTab division={division} />
            <AnnouncementsPanel division={division} />
            <DivisionEventsPreview division={division} />
          </>
        )}
        {activeTab === 'roadmap' && <RoadmapTab stages={roadmapStages} divisionSlug={division.slug} />}
        {activeTab === 'resources' && <ResourcesTab resources={resources} />}
        {activeTab === 'teammates' && (
          <TeammatesTab teammates={teammates} divisionName={division.name} />
        )}
      </section>
    </div>
  )
}

import { Link, useParams, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { getDivision } from '../data/divisions'
import {
  getDivisionResources,
  getDivisionRoadmap,
  getDivisionTeammates,
} from '../data/divisionDetailsDemo'
import { getUserDivision, isAdmin } from '../utils/access'
import DivisionTabs from '../components/division/DivisionTabs'
import OverviewTab from '../components/division/OverviewTab'
import RoadmapTab from '../components/division/RoadmapTab'
import ResourcesTab from '../components/division/ResourcesTab'
import TeammatesTab from '../components/division/TeammatesTab'
import {
  ArrowLeftIcon,
  BookOpenIcon,
  LayersIcon,
  ShowcaseIcon,
  UsersIcon,
} from '../components/ui/Icons'

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayersIcon },
  { id: 'roadmap', label: 'Roadmap', icon: ShowcaseIcon },
  { id: 'resources', label: 'Resources', icon: BookOpenIcon },
  { id: 'teammates', label: 'Teammates', icon: UsersIcon },
]

const VALID_TAB_IDS = new Set(TABS.map((t) => t.id))

export default function DivisionDetails() {
  const { slug } = useParams()
  const { user } = useAuth()
  const [searchParams, setSearchParams] = useSearchParams()

  const division = getDivision(slug)
  const assignedDivision = getUserDivision(user)
  const adminViewingOther =
    isAdmin(user) &&
    division &&
    (!assignedDivision || assignedDivision.slug !== division.slug)

  const requestedTab = searchParams.get('tab')
  const activeTab = VALID_TAB_IDS.has(requestedTab) ? requestedTab : 'overview'

  const handleTabChange = (tabId) => {
    setSearchParams(tabId === 'overview' ? {} : { tab: tabId }, { replace: true })
  }

  // DivisionRoute already blocks invalid/unauthorized access before this renders.
  if (!division) return null

  const roadmapStages = getDivisionRoadmap(division.slug)
  const resources = getDivisionResources(division.slug)
  const teammates = getDivisionTeammates(division.slug)

  return (
    <div className="space-y-6">
      {/* Division header */}
      <section className="relative overflow-hidden rounded-2xl bg-spec p-6 text-white sm:p-8">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/15"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 right-16 h-32 w-32 rotate-12 border border-white/15"
        />

        <div className="relative z-10">
          <Link
            to="/divisions"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-white/85 transition hover:text-white"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            <span>Back to My Division</span>
          </Link>

          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <span
                aria-hidden="true"
                className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-white/15 text-2xl backdrop-blur-sm"
              >
                {division.icon}
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-semibold leading-tight sm:text-3xl">
                    {division.name} Division
                  </h1>
                  {adminViewingOther && (
                    <span className="rounded-full border border-white/30 bg-white/15 px-2.5 py-0.5 text-xs font-medium">
                      Admin view
                    </span>
                  )}
                </div>
                <p className="mt-1.5 max-w-2xl text-sm text-white/90 sm:text-base">
                  {division.blurb}
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Accessible tab navigation */}
      <DivisionTabs
        tabs={TABS}
        activeTab={activeTab}
        onChange={handleTabChange}
      />

      {/* Active tab panel */}
      <div
        role="tabpanel"
        id={`panel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
      >
        {activeTab === 'overview' && <OverviewTab division={division} />}
        {activeTab === 'roadmap' && <RoadmapTab stages={roadmapStages} />}
        {activeTab === 'resources' && <ResourcesTab resources={resources} />}
        {activeTab === 'teammates' && (
          <TeammatesTab teammates={teammates} divisionName={division.name} />
        )}
      </div>

      
    </div>
  )
}

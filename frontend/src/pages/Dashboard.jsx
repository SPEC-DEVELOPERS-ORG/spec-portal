import { useAuth } from '../context/useAuth'
import { getDivision } from '../data/divisions'
import { demoShowcaseProjects } from '../data/dashboardDemo'
import { getDashboardRoadmap } from '../data/divisionDetailsDemo'
import { getUpcomingPreviewEvents } from '../data/eventsDemo'
import WelcomeBanner from '../components/dashboard/WelcomeBanner'
import StatCard from '../components/dashboard/StatCard'
import LearningProgressCard from '../components/dashboard/LearningProgressCard'
import UpcomingEventsCard from '../components/dashboard/UpcomingEventsCard'
import RecentProjectsCard from '../components/dashboard/RecentProjectsCard'
import MemberInfoCard from '../components/dashboard/MemberInfoCard'
import {
  BookOpenIcon,
  CalendarIcon,
  LayersIcon,
} from '../components/ui/Icons'

export default function Dashboard() {
  const { user } = useAuth()
  const division = getDivision(user?.division)
  const divisionPath = division ? `/divisions/${division.slug}` : null

  const roadmap = division ? getDashboardRoadmap(division.slug) : null
  const progressPercent = roadmap?.totalCount
    ? Math.round((roadmap.completedCount / roadmap.totalCount) * 100)
    : null
  const upcomingEvents = getUpcomingPreviewEvents(user, 3)

  return (
    <div className="space-y-6">
      <WelcomeBanner
        memberName={user?.name || 'Member'}
        division={division}
        role={user?.role}
      />

      {/* Quick overview KPI cards */}
      <section aria-label="Member statistics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          icon={LayersIcon}
          label="Assigned Division"
          value={division ? division.name : 'Unassigned'}
          hint={division ? 'Open your division space' : 'A division has not been assigned yet'}
          to={divisionPath}
        />
        <StatCard
          icon={BookOpenIcon}
          label="Learning Progress"
          value={roadmap ? `${progressPercent}%` : '—'}
          hint={roadmap
            ? `${roadmap.completedCount}/${roadmap.totalCount} milestones`
            : division
              ? `No roadmap is available for ${division.name} yet`
              : 'You haven’t been assigned to a division yet'}
          to={roadmap ? divisionPath : null}
        />
        <StatCard
          icon={CalendarIcon}
          label="Upcoming Events"
          value={String(upcomingEvents.length)}
          hint="Relevant sessions"
          to="/events"
        />
      </section>

      {/* Main dashboard content grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <LearningProgressCard
            roadmap={roadmap}
            division={division}
            divisionPath={divisionPath}
          />
          <RecentProjectsCard projects={demoShowcaseProjects} />
        </div>

        <div className="space-y-6">
          <MemberInfoCard user={user} division={division} />
          <UpcomingEventsCard events={upcomingEvents} />
        </div>
      </div>
    </div>
  )
}

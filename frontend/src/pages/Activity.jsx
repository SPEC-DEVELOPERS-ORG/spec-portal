import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../context/useAuth'
import { ActivityIcon, AwardIcon, BookOpenIcon, CalendarIcon, LayersIcon, UsersIcon } from '../components/ui/Icons'
import { portalApi } from '../services/portalApi'
import { getMemberActivitySamples } from '../data/memberActivitySamples'
import { canUseSampleData } from '../data/sampleData'
import { demoShowcaseProjects } from '../data/dashboardDemo'
import { demoEvents } from '../data/eventsDemo'
import { getDivisionRoadmap } from '../data/divisionDetailsDemo'

const ACHIEVEMENT_ICONS = { project: LayersIcon, learning: BookOpenIcon, participant: CalendarIcon, team: UsersIcon, creator: AwardIcon }

function makeFeed(contributions, achievements) {
  const contributionItems = contributions.map((item) => {
    const activity = { ...item }
    delete activity.status
    delete activity.verificationStatus
    return {
      ...activity,
      activityType: item.category || item.type || 'Club contribution',
      kind: 'contribution',
      date: item.date || item.createdAt,
    }
  })
  const earnedItems = achievements.filter((item) => item.status === 'earned' || item.earned === true).map((item) => ({
    id: `achievement-${item.id || item.name}`,
    title: item.name,
    description: item.description,
    activityType: 'Achievement',
    kind: 'achievement',
    date: item.awardedAt || item.awardDate,
    relatedItem: item.relatedItem,
    icon: item.icon,
  }))
  return [...contributionItems, ...earnedItems].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

function ActivityCard({ item }) {
  const AchievementIcon = ACHIEVEMENT_ICONS[item.icon] || AwardIcon
  const isAchievement = item.kind === 'achievement'
  return <article className="relative rounded-2xl border border-line bg-page p-4 sm:p-5">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="flex min-w-0 items-start gap-3">
        <span className={`inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl ${isAchievement ? 'bg-spec/12 text-spec' : 'bg-tint text-mute'}`}>
          {isAchievement ? <AchievementIcon className="h-5 w-5" /> : <ActivityIcon className="h-5 w-5" />}
        </span>
        <div className="min-w-0"><div className="flex flex-wrap items-center gap-2"><span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${isAchievement ? 'bg-spec/12 text-spec' : 'border border-line bg-tint text-mute'}`}>{isAchievement ? 'Achievement' : item.activityType}</span></div><h2 className="mt-2 font-semibold text-ink">{item.title}</h2></div>
      </div>
      <time className="text-xs text-mute" dateTime={item.date}>{item.date ? new Date(item.date).toLocaleDateString() : 'Date unavailable'}</time>
    </div>
    <p className="mt-3 text-sm leading-relaxed text-mute">{item.description}</p>
    {item.relatedItem && <p className="mt-3 text-xs text-mute"><span className="font-semibold text-ink">Related: </span>{item.relatedItem}</p>}
  </article>
}

function AchievementProgressCard({ achievement }) {
  const Icon = ACHIEVEMENT_ICONS[achievement.icon] || AwardIcon
  const earned = achievement.status === 'earned' || achievement.earned === true
  const progress = achievement.progress
  const ratio = progress?.target ? Math.max(0, Math.min(100, Math.round((progress.current / progress.target) * 100))) : null
  return <article className="rounded-2xl border border-line bg-page p-4">
    <div className="flex items-start gap-3"><span className={`inline-flex h-10 w-10 flex-none items-center justify-center rounded-xl ${earned ? 'bg-spec/12 text-spec' : 'bg-tint text-mute'}`}><Icon className="h-5 w-5" /></span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-start justify-between gap-2"><h3 className="font-semibold text-ink">{achievement.name}</h3><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${earned ? 'bg-spec/12 text-spec' : 'border border-line bg-tint text-mute'}`}>{earned ? 'Earned' : 'In progress'}</span></div><p className="mt-1 text-sm text-mute">{achievement.description}</p></div></div>
    <p className="mt-3 text-xs text-mute"><span className="font-semibold text-ink">Requirement: </span>{achievement.requirement}</p>
    {progress && ratio !== null && <div className="mt-3"><div className="flex justify-between gap-2 text-xs text-mute"><span>{progress.label}</span><span>{progress.current} / {progress.target}</span></div><div className="mt-1.5 h-2 overflow-hidden rounded-full bg-tint" role="progressbar" aria-label={`${achievement.name} progress`} aria-valuemin="0" aria-valuemax={progress.target} aria-valuenow={progress.current}><div className="h-full rounded-full bg-spec" style={{ width: `${ratio}%` }} /></div></div>}
    {earned && <p className="mt-3 text-xs text-mute">Awarded {achievement.awardedAt || achievement.awardDate || 'date unavailable'}</p>}
  </article>
}

export default function Activity() {
  const { user } = useAuth()
  const [contributions, setContributions] = useState([])
  const [achievements, setAchievements] = useState([])
  const [loading, setLoading] = useState(true)
  const [usingSamples, setUsingSamples] = useState(false)
  const [typeFilter, setTypeFilter] = useState('all')

  useEffect(() => {
    let active = true
    portalApi.getMemberActivity()
      .then((data) => {
        if (!active) return
        const liveContributions = Array.isArray(data?.contributions) ? data.contributions : []
        const liveAchievements = Array.isArray(data?.achievements) ? data.achievements : []
        if (liveContributions.length || liveAchievements.length) {
          setContributions(liveContributions)
          setAchievements(liveAchievements)
        } else if (canUseSampleData) {
          const samples = getMemberActivitySamples(user?.division)
          setContributions(samples.contributions)
          setAchievements(samples.achievements)
          setUsingSamples(true)
        }
      })
      .catch(() => {
        if (active && canUseSampleData) {
          const samples = getMemberActivitySamples(user?.division)
          setContributions(samples.contributions)
          setAchievements(samples.achievements)
          setUsingSamples(true)
        }
      })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [user?.division])

  const feed = useMemo(() => makeFeed(contributions, achievements).map((item) => {
    if (!usingSamples || item.relatedItem || !item.relatedRecordId) return item
    let relatedItem
    if (item.relatedRecordType === 'project') relatedItem = demoShowcaseProjects.find((project) => project.id === item.relatedRecordId)?.title
    if (item.relatedRecordType === 'event') relatedItem = demoEvents.find((event) => event.id === item.relatedRecordId)?.title
    if (item.relatedRecordType === 'roadmap') {
      relatedItem = getDivisionRoadmap(user?.division)?.flatMap((stage) => stage.milestones.map((milestone, index) => ({
        ...milestone,
        id: `${user?.division}-${stage.stage}-${index + 1}`,
      }))).find((milestone) => milestone.id === item.relatedRecordId)?.title
    }
    return { ...item, relatedItem }
  }), [contributions, achievements, user?.division, usingSamples])
  const types = useMemo(() => [...new Set(feed.map((item) => item.activityType))].sort(), [feed])
  const filtered = feed.filter((item) => typeFilter === 'all' || item.activityType === typeFilter)
  const earnedCount = achievements.filter((item) => item.status === 'earned' || item.earned === true).length

  return <div className="space-y-8">
    <header><h1 className="text-2xl font-semibold text-ink sm:text-3xl">Activity</h1><p className="mt-2 max-w-3xl text-sm text-mute">A chronological record of contributions, milestones, participation, and achievements.</p></header>

    <section aria-labelledby="activity-feed-heading" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3"><h2 id="activity-feed-heading" className="text-xl font-semibold text-ink">Activity feed</h2><div className="flex flex-wrap gap-2">
        <label className="sr-only" htmlFor="activity-type">Filter activity type</label><select id="activity-type" value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)} className="rounded-xl border border-line bg-page px-3 py-2 text-sm text-ink"><option value="all">All activity types</option>{types.map((type) => <option key={type}>{type}</option>)}</select>
      </div></div>
      {loading ? <p role="status" className="rounded-xl border border-line bg-page p-5 text-sm text-mute">Loading activity…</p> : filtered.length === 0 ? <p className="rounded-xl border border-dashed border-line bg-tint/50 p-5 text-sm text-mute">No activity matches these filters.</p> : <div className="relative space-y-3 pl-4 before:absolute before:bottom-5 before:left-0 before:top-5 before:w-px before:bg-line">{filtered.map((item) => <ActivityCard key={`${item.kind}-${item.id || item.title}`} item={item} />)}</div>}
    </section>

    <section aria-labelledby="achievement-progress-heading" className="space-y-4"><div className="flex flex-wrap items-baseline justify-between gap-2"><h2 id="achievement-progress-heading" className="text-xl font-semibold text-ink">Achievement progress</h2><p className="text-sm text-mute">{earnedCount} earned</p></div>{loading ? <p role="status" className="rounded-xl border border-line bg-page p-5 text-sm text-mute">Loading achievement progress…</p> : <div className="grid gap-3 md:grid-cols-2">{achievements.map((item) => <AchievementProgressCard key={item.id || item.name} achievement={item} />)}</div>}</section>
  </div>
}

import { useState } from 'react'
import { useAuth } from '../context/useAuth'
import { getUserDivision } from '../utils/access'
import ProfileHeader from '../components/profile/ProfileHeader'
import AccountInfoCard from '../components/profile/AccountInfoCard'
import PersonalInfoSection from '../components/profile/PersonalInfoSection'
import { CheckCircleIcon } from '../components/ui/Icons'

export default function Profile() {
  const { user, updateUser } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [savedMessage, setSavedMessage] = useState('')

  const division = getUserDivision(user)

  // Only display email if present on the existing user object (or if sign-in ID is an email).
  const displayEmail =
    user?.email || (user?.name?.includes('@') ? user.name : null)

  const handleSaveProfile = (allowedFields) => {
    // Only personal fields are passed; division, role, and membershipStatus stay untouched.
    updateUser({
      avatarUrl: allowedFields.avatarUrl,
      bio: allowedFields.bio,
      links: allowedFields.links,
    })
    setIsEditing(false)
    setSavedMessage('Profile changes saved locally in your browser.')
  }

  return (
    <div className="space-y-6">
      <ProfileHeader
        user={user}
        division={division}
        displayEmail={displayEmail}
        isEditing={isEditing}
        onStartEdit={() => {
          setSavedMessage('')
          setIsEditing(true)
        }}
      />

      {savedMessage && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl border border-spec/30 bg-spec/10 px-4 py-3 text-sm font-medium text-ink"
        >
          <CheckCircleIcon className="h-5 w-5 flex-none text-spec" />
          <span>{savedMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PersonalInfoSection
            key={`${user?.name || 'member'}-${isEditing ? 'edit' : 'view'}`}
            user={user}
            isEditing={isEditing}
            onStartEdit={() => {
              setSavedMessage('')
              setIsEditing(true)
            }}
            onCancelEdit={() => setIsEditing(false)}
            onSave={handleSaveProfile}
          />
        </div>

        <div>
          <AccountInfoCard
            user={user}
            division={division}
            displayEmail={displayEmail}
          />
        </div>
      </div>
    </div>
  )
}

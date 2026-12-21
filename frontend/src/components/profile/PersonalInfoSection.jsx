import { useState } from 'react'
import Avatar from '../ui/Avatar'
import { ExternalLinkIcon } from '../ui/Icons'

const MAX_BIO_LENGTH = 300
const MAX_IMAGE_BYTES = 1024 * 1024 // 1 MB limit to avoid overflowing localStorage

const FIELD_CLASS =
  'w-full rounded-xl border border-line bg-tint px-4 py-2.5 text-sm text-ink placeholder:text-mute outline-none transition focus:border-spec'

const LINK_FIELDS = [
  { key: 'github', label: 'GitHub URL', placeholder: 'https://github.com/username' },
  { key: 'linkedin', label: 'LinkedIn URL', placeholder: 'https://linkedin.com/in/username' },
  { key: 'portfolio', label: 'Website / Portfolio', placeholder: 'https://your-site.example' },
]

function isValidOptionalUrl(value) {
  const trimmed = String(value || '').trim()
  if (!trimmed) return true
  try {
    const parsed = new URL(trimmed)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:'
  } catch {
    return false
  }
}

function buildDraft(user) {
  return {
    avatarUrl: user?.avatarUrl || '',
    bio: user?.bio || '',
    links: {
      github: user?.links?.github || '',
      linkedin: user?.links?.linkedin || '',
      portfolio: user?.links?.portfolio || '',
    },
  }
}

export default function PersonalInfoSection({
  user,
  isEditing,
  onStartEdit,
  onCancelEdit,
  onSave,
}) {
  const [draft, setDraft] = useState(() => buildDraft(user))
  const [errors, setErrors] = useState({})
  const [fileError, setFileError] = useState('')

  const handleOpenEdit = () => {
    setDraft(buildDraft(user))
    setErrors({})
    setFileError('')
    onStartEdit()
  }

  const handleCancel = () => {
    setDraft(buildDraft(user))
    setErrors({})
    setFileError('')
    onCancelEdit()
  }

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setFileError('')

    if (!file.type.startsWith('image/')) {
      setFileError('Choose an image file (PNG, JPG, or WebP).')
      e.target.value = ''
      return
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setFileError('Image must be 1 MB or smaller for local browser preview storage.')
      e.target.value = ''
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraft((prev) => ({ ...prev, avatarUrl: reader.result }))
      }
    }
    reader.onerror = () => {
      setFileError('Could not read the selected image.')
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = {}

    if (
      draft.avatarUrl &&
      !draft.avatarUrl.startsWith('data:image/') &&
      !isValidOptionalUrl(draft.avatarUrl)
    ) {
      nextErrors.avatarUrl = 'Enter a valid http:// or https:// image URL.'
    }

    if (draft.bio.length > MAX_BIO_LENGTH) {
      nextErrors.bio = `Keep your biography within ${MAX_BIO_LENGTH} characters.`
    }

    LINK_FIELDS.forEach(({ key, label }) => {
      if (!isValidOptionalUrl(draft.links[key])) {
        nextErrors[key] = `Enter a valid http:// or https:// link for ${label}.`
      }
    })

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    // Explicitly allow-list editable personal fields only.
    onSave({
      avatarUrl: draft.avatarUrl.trim() || null,
      bio: draft.bio.trim(),
      links: {
        github: draft.links.github.trim(),
        linkedin: draft.links.linkedin.trim(),
        portfolio: draft.links.portfolio.trim(),
      },
    })
  }

  const currentLinks = LINK_FIELDS.map((field) => ({
    ...field,
    value: user?.links?.[field.key] || '',
  })).filter((item) => Boolean(item.value))

  return (
    <section className="rounded-2xl border border-line bg-page p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-ink">Personal Information</h2>
          <p className="mt-0.5 text-xs text-mute">
            Your photo, short biography, and optional contact links
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-spec/12 px-2.5 py-0.5 text-[11px] font-medium text-spec">
            Editable
          </span>
          {!isEditing && (
            <button
              type="button"
              onClick={handleOpenEdit}
              className="cursor-pointer rounded-xl border border-line bg-tint px-3.5 py-1.5 text-xs font-semibold text-ink transition hover:border-spec hover:text-spec"
            >
              Edit Profile
            </button>
          )}
        </div>
      </div>

      {!isEditing ? (
        <div className="mt-5 space-y-6">
          {/* Biography */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-mute">
              Biography
            </h3>
            {user?.bio ? (
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink">
                {user.bio}
              </p>
            ) : (
              <p className="mt-2 rounded-xl border border-dashed border-line bg-tint/50 px-4 py-3 text-sm text-mute">
                No biography added yet. Select <strong className="font-medium text-ink">Edit Profile</strong> to introduce yourself.
              </p>
            )}
          </div>

          {/* Contact & social links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-mute">
              Social &amp; Contact Links
            </h3>
            {currentLinks.length > 0 ? (
              <ul className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {currentLinks.map((link) => (
                  <li key={link.key}>
                    <a
                      href={link.value}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 rounded-xl border border-line bg-tint/60 px-4 py-2.5 text-sm font-medium text-ink transition hover:border-spec hover:text-spec"
                    >
                      <span className="truncate">{link.label.replace(' URL', '')}</span>
                      <ExternalLinkIcon className="h-4 w-4 flex-none text-spec" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 rounded-xl border border-dashed border-line bg-tint/50 px-4 py-3 text-sm text-mute">
                No social or portfolio links added yet.
              </p>
            )}
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-5">
          {/* Profile photo editor */}
          <div className="rounded-xl border border-line bg-tint/40 p-4">
            <label className="block text-sm font-medium text-ink" htmlFor="avatar-url">
              Profile Photo
            </label>
            <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Avatar
                name={user?.name}
                src={draft.avatarUrl || null}
                size="xl"
              />
              <div className="flex-1 space-y-2.5">
                <div className="flex flex-wrap gap-2">
                  <label className="cursor-pointer rounded-xl border border-line bg-page px-3.5 py-2 text-xs font-semibold text-ink transition hover:border-spec">
                    <span>Upload image</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                  {draft.avatarUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        setDraft((prev) => ({ ...prev, avatarUrl: '' }))
                        setFileError('')
                      }}
                      className="cursor-pointer rounded-xl border border-line bg-page px-3.5 py-2 text-xs font-semibold text-red-500 transition hover:border-red-400"
                    >
                      Remove photo
                    </button>
                  )}
                </div>

                <input
                  id="avatar-url"
                  type="url"
                  value={draft.avatarUrl.startsWith('data:image/') ? '' : draft.avatarUrl}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, avatarUrl: e.target.value }))
                  }
                  placeholder="Or paste an https:// image URL"
                  className={FIELD_CLASS}
                />
                {fileError && (
                  <p role="alert" className="text-xs text-red-500">
                    {fileError}
                  </p>
                )}
                {errors.avatarUrl && (
                  <p role="alert" className="text-xs text-red-500">
                    {errors.avatarUrl}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Biography editor */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="profile-bio" className="text-sm font-medium text-ink">
                Biography
              </label>
              <span className="text-xs text-mute">
                {draft.bio.length}/{MAX_BIO_LENGTH}
              </span>
            </div>
            <textarea
              id="profile-bio"
              rows={4}
              maxLength={MAX_BIO_LENGTH}
              value={draft.bio}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, bio: e.target.value }))
              }
              placeholder="Write a short introduction about your interests and what you are building."
              className={`${FIELD_CLASS} mt-1.5 min-h-24 resize-y`}
            />
            {errors.bio && (
              <p role="alert" className="mt-1 text-xs text-red-500">
                {errors.bio}
              </p>
            )}
          </div>

          {/* Social & contact links */}
          <div className="space-y-3">
            <p className="text-sm font-medium text-ink">Social &amp; Contact Links</p>
            {LINK_FIELDS.map(({ key, label, placeholder }) => (
              <div key={key}>
                <label
                  htmlFor={`profile-link-${key}`}
                  className="mb-1 block text-xs font-medium text-mute"
                >
                  {label}
                </label>
                <input
                  id={`profile-link-${key}`}
                  type="url"
                  value={draft.links[key]}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      links: { ...prev.links, [key]: e.target.value },
                    }))
                  }
                  placeholder={placeholder}
                  className={FIELD_CLASS}
                />
                {errors[key] && (
                  <p role="alert" className="mt-1 text-xs text-red-500">
                    {errors[key]}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-line pt-4">
            <button
              type="button"
              onClick={handleCancel}
              className="cursor-pointer rounded-xl border border-line bg-tint px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-spec"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded-xl bg-spec px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-spec-dark"
            >
              Save Changes
            </button>
          </div>
        </form>
      )}
    </section>
  )
}

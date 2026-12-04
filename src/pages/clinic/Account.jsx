import { UserProfile } from '@clerk/react'
import { PageHeader } from './kit'
import { clerkAppearance } from '../../lib/clerkAppearance'
import { DEMO } from '../../lib/demo'

/** Staff change the temporary password they received here. */
export default function Account() {
  return (
    <>
      <PageHeader title="My account" back="/clinic" />
      {DEMO ? (
        <p className="card p-5 text-sm">Demo mode has no passwords. Log out and pick another person on the login screen.</p>
      ) : (
        <UserProfile routing="path" path="/clinic/account" appearance={clerkAppearance} />
      )}
    </>
  )
}

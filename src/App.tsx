import { useState } from 'react'
import { useDynamicContext } from '@dynamic-labs/sdk-react-core'
import { AuthModal } from './components/auth-modal'
import { Button } from './components/ui/button'

function App() {
  const { user, primaryWallet, handleLogOut } = useDynamicContext()
  const [open, setOpen] = useState(false)

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-6 p-6 text-center">
      <h1 className="text-2xl font-semibold">Dynamic Headless Demo</h1>
      <p className="text-zinc-400">
        A minimal headless authentication experience with email, social and
        wallet connect.
      </p>

      {!user ? (
        <Button onClick={() => setOpen(true)} className="px-5 py-3">
          Authenticate
        </Button>
      ) : (
        <div className="space-y-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-left">
            <div className="text-sm text-zinc-400">Signed in</div>
            <div className="font-mono text-sm">
              {user.email || primaryWallet?.address || 'Connected'}
            </div>
          </div>
          <Button
            onClick={() => handleLogOut()}
            variant="secondary"
            className="w-full"
          >
            Log out
          </Button>
        </div>
      )}

      <AuthModal open={open} onClose={() => setOpen(false)} />
    </main>
  )
}

export default App

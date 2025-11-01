import {
  useConnectWithOtp,
  useDynamicContext,
  useSocialAccounts,
  useWalletOptions,
} from '@dynamic-labs/sdk-react-core'
import { ProviderEnum } from '@dynamic-labs/types'
import { WalletIcon } from '@dynamic-labs/wallet-book'
import { useEffect, useMemo, useState } from 'react'
import { CHAIN_ICON, CHAIN_NAME } from '../constants/chains'
import { useLocalStorage } from '../hooks/use-local-storage'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import {
  Dialog,
  DialogBackButton,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog'
import { Input } from './ui/input'
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from './ui/input-otp'
import { Label } from './ui/label'

type Step =
  | 'start'
  | 'email'
  | 'email-otp'
  | 'social'
  | 'wallet'
  | 'wallet-chain'

export function AuthModal({
  open,
  onClose,
}: Readonly<{ open: boolean; onClose: () => void }>) {
  const { user } = useDynamicContext()
  const [step, setStep] = useState<Step>('start')
  const [email, setEmail] = useState('')
  const [walletKey, setWalletKey] = useState(0)
  const [selectedWalletGroup, setSelectedWalletGroup] = useState<{
    group: string
    groupName: string
    wallets: ReturnType<typeof useWalletOptions>['walletOptions']
  } | null>(null)

  useEffect(() => {
    if (!open) {
      setStep('start')
      setEmail('')
      setWalletKey(0)
      setSelectedWalletGroup(null)
    }
  }, [open])

  useEffect(() => {
    if (user) onClose()
  }, [user, onClose])

  const getBackButton = () => {
    if (step === 'start') return null

    const handleBack = () => {
      if (step === 'email-otp') {
        setStep('email')
      } else if (step === 'wallet-chain') {
        setStep('wallet')
        setSelectedWalletGroup(null)
      } else if (step === 'wallet') {
        setStep('start')
      } else {
        setStep('start')
      }
    }

    return <DialogBackButton onClick={handleBack} />
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) onClose()
      }}
    >
      <DialogContent backButton={getBackButton()}>
        <DialogHeader>
          <DialogTitle>Authenticate</DialogTitle>
        </DialogHeader>

        {step === 'start' && (
          <div className="space-y-3">
            <Button
              onClick={() => setStep('email')}
              variant="secondary"
              className="w-full justify-start"
            >
              Continue with email
            </Button>
            <Button
              onClick={() => setStep('social')}
              variant="secondary"
              className="w-full justify-start"
            >
              Continue with social
            </Button>
            <Button
              onClick={() => setStep('wallet')}
              variant="secondary"
              className="w-full justify-start"
            >
              Connect a wallet
            </Button>
          </div>
        )}

        {step === 'email' && (
          <EmailForm
            email={email}
            onEmailChange={setEmail}
            onSent={() => setStep('email-otp')}
          />
        )}

        {step === 'email-otp' && <OtpForm onVerified={() => onClose()} />}

        {step === 'social' && <SocialGrid />}

        {step === 'wallet' && (
          <WalletSection
            key={walletKey}
            onSelectWalletGroup={(group) => {
              setSelectedWalletGroup(group)
              setStep('wallet-chain')
            }}
          />
        )}

        {step === 'wallet-chain' && selectedWalletGroup && (
          <WalletChainSection walletGroup={selectedWalletGroup} />
        )}
      </DialogContent>
    </Dialog>
  )
}

function EmailForm({
  email,
  onEmailChange,
  onSent,
}: Readonly<{
  email: string
  onEmailChange: (v: string) => void
  onSent: () => void
}>) {
  const { connectWithEmail } = useConnectWithOtp()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setPending(true)
    setError(null)
    try {
      await connectWithEmail(email)
      onSent()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send code')
    } finally {
      setPending(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <Label htmlFor="email">Email</Label>
      <Input
        id="email"
        type="email"
        value={email}
        onChange={(e) => onEmailChange(e.target.value)}
        placeholder="you@example.com"
      />
      {error && <p className="text-sm text-red-400">{error}</p>}
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? 'Sending…' : 'Continue'}
      </Button>
    </form>
  )
}

function OtpForm({ onVerified }: Readonly<{ onVerified: () => void }>) {
  const { verifyOneTimePassword, retryOneTimePassword } = useConnectWithOtp()
  const [otp, setOtp] = useState('')
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!otp) return
    setPending(true)
    setError(null)
    try {
      await verifyOneTimePassword(otp)
      onVerified()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to verify code')
    } finally {
      setPending(false)
    }
  }

  const resend = async () => {
    setPending(true)
    setError(null)
    try {
      await retryOneTimePassword()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to resend code')
    } finally {
      setPending(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <Label htmlFor="otp">Enter 6-digit code</Label>
      <InputOTP
        aria-label="One-time password"
        maxLength={6}
        value={otp}
        onChange={setOtp}
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      {error && <p className="text-sm text-red-400">{error}</p>}
      <div className="flex w-full gap-2">
        <Button
          type="button"
          onClick={resend}
          disabled={pending}
          variant="secondary"
        >
          Resend
        </Button>
        <Button type="submit" disabled={pending} className="flex-1">
          {pending ? 'Verifying…' : 'Verify'}
        </Button>
      </div>
    </form>
  )
}

const socials: { id: ProviderEnum; label: string; disabled?: boolean }[] = [
  { id: ProviderEnum.Google, label: 'Google' },
  { id: ProviderEnum.Discord, label: 'Discord', disabled: true },
  { id: ProviderEnum.Twitter, label: 'Twitter', disabled: true },
  { id: ProviderEnum.Coinbasesocial, label: 'Coinbase', disabled: true },
]

function SocialGrid() {
  const { error, isProcessing, signInWithSocialAccount } = useSocialAccounts()
  const [processingId, setProcessingId] = useState<ProviderEnum | null>(null)

  const onClick = async (id: ProviderEnum) => {
    setProcessingId(id)
    try {
      await signInWithSocialAccount(id)
    } finally {
      setProcessingId(null)
    }
  }

  return (
    <div className="grid grid-cols-2 gap-3">
      {socials.map((s) => (
        <Button
          key={s.id}
          onClick={() => onClick(s.id)}
          disabled={s.disabled || isProcessing || !!error}
          variant="secondary"
          className="justify-center"
        >
          {processingId === s.id ? 'Connecting…' : s.label}
        </Button>
      ))}
    </div>
  )
}

function WalletSection({
  onSelectWalletGroup,
}: Readonly<{
  onSelectWalletGroup: (group: {
    group: string
    groupName: string
    wallets: ReturnType<typeof useWalletOptions>['walletOptions']
  }) => void
}>) {
  type Wallet = ReturnType<typeof useWalletOptions>['walletOptions'][0]
  interface WalletGroup {
    group: string
    groupName: string
    wallets: Wallet[]
  }

  const [lastUsedWallet] = useLocalStorage('dynamic_last_used_wallet', '')
  const { walletOptions, selectWalletOption } = useWalletOptions()

  const groupWallets: WalletGroup[] = useMemo(() => {
    const sorted = [...walletOptions].sort((a, b) => {
      if (lastUsedWallet === a.name.toLowerCase()) return -1
      if (lastUsedWallet === b.name.toLowerCase()) return 1
      if (a.isInstalledOnBrowser && !b.isInstalledOnBrowser) return -1
      if (!a.isInstalledOnBrowser && b.isInstalledOnBrowser) return 1
      return 0
    })
    const map: Record<string, WalletGroup> = {}
    sorted.forEach((w) => {
      const g = w.group
      if (!g) return
      map[g] ??= { group: g, groupName: w.groupName ?? g, wallets: [] }
      map[g].wallets.push(w)
      const order = ['ETH', 'EVM', 'SOL', 'BTC']
      map[g].wallets.sort(
        (a, b) => order.indexOf(a.chain) - order.indexOf(b.chain)
      )
    })
    return Object.values(map).slice(0, 13)
  }, [walletOptions, lastUsedWallet])

  const [pendingKey, setPendingKey] = useState<string | null>(null)

  const onSelectWalletGroupInternal = async (wg: WalletGroup) => {
    if (wg.wallets.length > 1) {
      // Navigate to chain selection step
      onSelectWalletGroup(wg)
      return
    }
    // Single wallet - connect directly
    const wallet = wg.wallets[0]
    if (!wallet) return
    setPendingKey(wallet.key)
    try {
      await selectWalletOption(wallet.key, false, true)
    } finally {
      setPendingKey(null)
    }
  }

  return (
    <div className="space-y-2">
      <div className="text-muted-foreground text-sm">Select a wallet</div>
      <div className="-mx-6 -mb-6 max-h-80 space-y-2 overflow-y-auto px-6 pb-6">
        {groupWallets.map((item) => {
          const wallet = item.wallets[0]
          if (!wallet) return null
          const isInstalled = wallet.isInstalledOnBrowser
          const isMultiWallet = item.wallets.length > 1
          return (
            <Button
              key={item.group}
              onClick={() => onSelectWalletGroupInternal(item)}
              variant="secondary"
              className="w-full justify-start"
            >
              <div className="flex h-6 w-6 items-center justify-center">
                {pendingKey === wallet.key ? (
                  <span className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-white/60 border-t-transparent" />
                ) : (
                  <WalletIcon
                    walletKey={wallet.key}
                    width={24}
                    height={24}
                    alt=" "
                    className="h-6 w-6"
                  />
                )}
              </div>
              <span className="ml-3">{item.groupName}</span>
              {isInstalled ? (
                <Badge variant="default" className="ml-auto">
                  installed
                </Badge>
              ) : isMultiWallet ? (
                <Badge variant="destructive" className="ml-auto">
                  multi chain
                </Badge>
              ) : null}
            </Button>
          )
        })}
      </div>
    </div>
  )
}

function WalletChainSection({
  walletGroup,
}: Readonly<{
  walletGroup: {
    group: string
    groupName: string
    wallets: ReturnType<typeof useWalletOptions>['walletOptions']
  }
}>) {
  const { selectWalletOption } = useWalletOptions()
  const [pendingKey, setPendingKey] = useState<string | null>(null)

  return (
    <div className="space-y-3">
      <div className="text-muted-foreground text-sm">
        Select a chain to connect with {walletGroup.groupName}
      </div>
      <div className="space-y-2">
        {walletGroup.wallets.map((wallet) => {
          const chainName = CHAIN_NAME[wallet.chain as keyof typeof CHAIN_NAME]
          const chainIcon = CHAIN_ICON[wallet.chain as keyof typeof CHAIN_ICON]
          return (
            <Button
              key={wallet.key}
              onClick={async () => {
                setPendingKey(wallet.key)
                try {
                  await selectWalletOption(wallet.key, false, true)
                } finally {
                  setPendingKey(null)
                }
              }}
              variant="secondary"
              className="w-full justify-start"
            >
              {pendingKey === wallet.key ? (
                <span className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-white/60 border-t-transparent" />
              ) : (
                <img
                  src={chainIcon}
                  alt=""
                  width={24}
                  height={24}
                  className="h-6 w-6"
                />
              )}
              <span className="ml-3">{chainName}</span>
            </Button>
          )
        })}
      </div>
    </div>
  )
}

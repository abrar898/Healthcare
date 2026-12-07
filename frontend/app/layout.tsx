import type { Metadata, Viewport } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { ThemeProvider } from '@/contexts/ThemeContext'
// import { VideoCallProvider } from '@/contexts/VideoCallProvider'
import IncomingCallModal from '@/components/video/IncomingCallModal'
import VideoCallWindow from '@/components/video/VideoCallWindow'
import { LoaderProvider } from '@/contexts/LoaderContext'
import Loader from '@/components/Loader'
import dynamic from 'next/dynamic'

const VideoCallProvider = dynamic(
  () => import('@/contexts/VideoCallProvider'),
  { ssr: false }
)
// import dynamic from 'next/dynamic'

// const DynamicVideoCallProvider = dynamic(
//   () => import('@/contexts/VideoCallProvider'),
//   { ssr: false }
// )

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
const display = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-display', weight: ['600', '700', '800'], display: 'swap' })

export const metadata: Metadata = {
  title: { default: 'BioCare · Healthcare for everyone', template: '%s · BioCare' },
  description: 'BioCare connects patients, doctors, health workers and pharmacies: video consultations, e-prescriptions, an AI symptom checker and nearby hospitals in one place.',
  icons: { icon: '/favicon.svg' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0d9488',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${display.variable} font-sans antialiased`}>
        <ThemeProvider>
          <LoaderProvider>
            <Loader />
            <VideoCallProvider>
              {children}
              <IncomingCallModal />
              <VideoCallWindow />
              <ToastContainer position="top-right" autoClose={3000} />
            </VideoCallProvider>
          </LoaderProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}


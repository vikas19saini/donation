import './globals.css'

export const metadata = {
  title: 'Help Our Unborn Baby Fight CHD TOF - Crowdfunding',
  description: 'Our precious baby has been diagnosed with Tetralogy of Fallot (TOF). Support our little warrior in getting life-saving surgery and medical care.',
  keywords: 'crowdfunding, CHD, TOF, Tetralogy of Fallot, baby, medical fund, heart defect',
  openGraph: {
    title: 'Help Our Unborn Baby Fight CHD TOF',
    description: 'Support our baby\'s fight against Tetralogy of Fallot. Every contribution helps.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
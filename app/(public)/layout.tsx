import Navbar  from '@/components/Navbar'
import  Hero  from '@/components/Hero'
import  Projects  from '@/components/Projects'
import  Skills  from '@/components/Skills'
import  Footer  from '@/components/Footer'
import { Suspense } from 'react'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Suspense fallback={<div className="h-screen" />}>
        <Hero name="Your Name" title="Your Title" bio="Your bio" />
      </Suspense>
      <Suspense fallback={<div className="h-96" />}>
        <Skills />
      </Suspense>
      <Suspense fallback={<div className="h-96" />}>
        <Projects />
      </Suspense>
      <Footer />
    </main>
  )
}
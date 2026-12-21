import { SeoHead } from '../components/SeoHead'
import { SectionNavProvider } from '../context/SectionNavContext'
import { Navbar } from '../components/Navbar'
import { FullPageStage } from '../components/FullPageStage'
import { Hero } from '../components/Hero'
import { About } from '../components/About'
import { ResearchSection } from '../components/ResearchSection'
import { ExperienceSection } from '../components/ExperienceSection'
import { ProjectsSection } from '../components/ProjectsSection'
import { SkillsSection } from '../components/SkillsSection'
import { EducationSection } from '../components/EducationSection'
import { ContactSlide } from '../components/ContactSlide'

/** Order must match SECTION in context/SectionNavContext.jsx. */
const sections = [
  Hero,
  About,
  ResearchSection,
  ProjectsSection,
  SkillsSection,
  ExperienceSection,
  EducationSection,
  ContactSlide,
]

export function Home() {
  return (
    <SectionNavProvider sectionCount={sections.length}>
      <SeoHead />
      <div className="fixed inset-0 z-0 flex flex-col bg-surface">
        <Navbar />
        <div className="relative min-h-0 flex-1">
          <FullPageStage sections={sections} />
        </div>
      </div>
    </SectionNavProvider>
  )
}

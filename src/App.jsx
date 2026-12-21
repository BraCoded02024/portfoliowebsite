import { Home } from './pages/Home'
import { ResearchCaseStudy } from './pages/ResearchCaseStudy'

/**
 * No router dependency: pages are plain links and Vercel rewrites /research/* to index.html
 * (see vercel.json). Add a new research page by adding a path check here.
 */
function currentPath() {
  return window.location.pathname.replace(/\/+$/, '') || '/'
}

function App() {
  const path = currentPath()

  if (path === '/research/beyond-the-firewall') {
    return <ResearchCaseStudy />
  }

  // /research has no page of its own: send it to the Research section of the home page.
  if (path === '/research') {
    window.location.replace('/#research')
    return null
  }

  return <Home />
}

export default App

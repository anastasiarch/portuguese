import { NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Rules from './pages/Rules'
import Reading from './pages/Reading'
import Verbs from './pages/Verbs'
import VerbPage from './pages/VerbPage'
import Flashcards from './pages/Flashcards'
import Drill from './pages/Drill'
import Phrases from './pages/Phrases'
import './index.css'

const links: [string, string][] = [
  ['/', 'Home'],
  ['/cognates', 'Cognates'],
  ['/reading', 'Reading'],
  ['/phrases', 'Phrases'],
  ['/verbs', 'Verbs'],
  ['/cards', 'Flashcards'],
  ['/drill', 'Drill'],
]

export default function App() {
  return (
    <>
      <nav>
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === '/'}>
            {label}
          </NavLink>
        ))}
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cognates" element={<Rules />} />
          <Route path="/reading" element={<Reading />} />
          <Route path="/phrases" element={<Phrases />} />
          <Route path="/verbs" element={<Verbs />} />
          <Route path="/verbs/:inf" element={<VerbPage />} />
          <Route path="/cards" element={<Flashcards />} />
          <Route path="/drill" element={<Drill />} />
        </Routes>
      </main>
    </>
  )
}

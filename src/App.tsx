import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { ProgressProvider } from './hooks/ProgressContext'
import { About } from './pages/About'
import { Home } from './pages/Home'
import { Mock } from './pages/Mock'
import { MockResults } from './pages/MockResults'
import { MockRun } from './pages/MockRun'
import { Practice } from './pages/Practice'
import { PracticeSession } from './pages/PracticeSession'
import { ProgressPage } from './pages/ProgressPage'
import { Theory } from './pages/Theory'
import { TheoryTopic } from './pages/TheoryTopic'

export default function App() {
  return (
    <ProgressProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="theory" element={<Theory />} />
            <Route path="theory/:topicId" element={<TheoryTopic />} />
            <Route path="practice" element={<Practice />} />
            <Route path="practice/:topicId" element={<PracticeSession />} />
            <Route path="mock" element={<Mock />} />
            <Route path="mock/run" element={<MockRun />} />
            <Route path="mock/results" element={<MockResults />} />
            <Route path="progress" element={<ProgressPage />} />
            <Route path="about" element={<About />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ProgressProvider>
  )
}

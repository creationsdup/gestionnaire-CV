import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AppShell } from '@/components/layout/AppShell'
import { DashboardPage } from '@/pages/DashboardPage'
import { ApplicationsPage } from '@/pages/ApplicationsPage'
import { ApplicationDetailPage } from '@/pages/ApplicationDetailPage'
import { NewApplicationPage } from '@/pages/NewApplicationPage'
import { CVBuilderPage } from '@/pages/CVBuilderPage'
import { LibraryPage } from '@/pages/LibraryPage'
import { CalendarPage } from '@/pages/CalendarPage'
import { SettingsPage } from '@/pages/SettingsPage'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60,
      retry: 1,
    },
  },
})

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<AppShell />}>
            <Route index element={<DashboardPage />} />
            <Route path="candidatures" element={<ApplicationsPage />} />
            <Route path="candidatures/new" element={<NewApplicationPage />} />
            <Route path="candidatures/:id" element={<ApplicationDetailPage />} />
            <Route path="cv" element={<CVBuilderPage />} />
            <Route path="bibliotheque" element={<LibraryPage />} />
            <Route path="calendrier" element={<CalendarPage />} />
            <Route path="parametres" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

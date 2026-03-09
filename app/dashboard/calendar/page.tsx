"use client"
import { isBefore } from "date-fns"
import FullCalendar from "@fullcalendar/react"
import dayGridPlugin from "@fullcalendar/daygrid"
import { EventContentArg } from "@fullcalendar/core/index.js"
import { useGetProjects } from '@/features/projects/api/use-get-projects'
import { useOpenProjectDetail } from "@/features/projects/hooks/use-open-project-detail"
import { cn } from "@/lib/utils"
import { useCallback } from "react"

export default function CalendarPage() {

  const projectsQuery = useGetProjects()

  const { onOpen } = useOpenProjectDetail()

  const projects = projectsQuery.data || []

  const events = projects.filter((project) => project.releaseDate !== null).map((project) => ({ id: project.id, title: project.name, date: new Date(project.releaseDate!) }))

  const renderEventContent = useCallback((eventInfo: EventContentArg) => {
    const title = eventInfo.event.title
    const date = eventInfo.event.startStr
    const id = eventInfo.event.id

    return (
      <div
        role="button"
        onClick={() => onOpen(id)}
        className={cn(
          "rounded-lg border border-l-4 px-2 py-1 w-full transition-opacity hover:opacity-80 cursor-pointer",
          isBefore(date, new Date())
            ? "border-l-rose-500 bg-rose-50 text-rose-900 border-rose-200"
            : "border-l-primary bg-primary/5 text-primary border-primary/20"
        )}
      >
        <p className="text-sm font-semibold truncate">{title}</p>
        <p className="text-xs font-medium opacity-70">Release date</p>
      </div>
    )
  }, [onOpen])

  return (
    <div className="rounded-2xl border border-border bg-white p-4 shadow-card">
      <FullCalendar
        plugins={[dayGridPlugin]}
        initialView="dayGridMonth"
        events={events}
        eventContent={renderEventContent}
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth',
        }}
      />
    </div>
  )
}

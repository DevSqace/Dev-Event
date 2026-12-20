'use client'

import posthog from "posthog-js"

export const posthogLog = {
  eventsExplored() {
    posthog.logger.info("event discovery explored", {
      action: "explore_events",
    })
  },
  eventSelected(eventSlug: string) {
    posthog.logger.info("featured event selected", {
      event_slug: eventSlug,
    })
  },
}

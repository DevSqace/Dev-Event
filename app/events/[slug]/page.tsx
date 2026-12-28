import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import BookEvent from "@/components/BookEvent";
import {getSimilarEventsByslug} from "@/lib/action/event.action";
import EventCard from "@/components/EventCard";
import { IEvent } from "@/database";
import {log} from "node:util";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

type PageProps = {
    params: Promise<{ slug: string }>;
};

const parseList = (list?: string[]): string[] => {
    if (!list || list.length === 0) return [];

    if (list.length === 1 && list[0].trim().startsWith("[")) {
        try {
            return JSON.parse(list[0]);
        } catch {
            return list;
        }
    }

    return list;
};

const EventTags = ({ tags }: { tags: string[] }) => (
    <div className="flex flex-row flex-wrap gap-2">
        {tags.map((tag) => (
            <div className="pill" key={tag}>{tag}</div>
        ))}
    </div>
);

const EventDetailItem = ({ icon, alt, label }: { icon: string; alt: string; label: string }) => (
    <div className="flex flex-row items-center justify-start gap-2">
        <Image src={icon} alt={alt} width={17} height={17} />
        <p>{label}</p>
    </div>
);

const EventAgenda = ({ agendaItems }: { agendaItems: string[] }) => (
    <div className="agenda">
        <h2>Agenda</h2>
        <ul>
            {agendaItems.map((agendaItem) => (
                <li key={agendaItem}>{agendaItem}</li>
            ))}
        </ul>
    </div>
);

// All the waiting (params + fetch) happens in this component
const EventDetails = async ({ params }: PageProps) => {
    const { slug } = await params;

    const response = await fetch(`${BASE_URL}/api/events/${slug}`);

    if (response.status === 404) return notFound();
    if (!response.ok) {
        throw new Error(`Fetch failed: ${response.status} ${response.url}`);
    }

    const { event } = await response.json();

    if (!event) return notFound();

    const { description, image, overview, date, time, location, mode, agenda, tags, organizer } = event;

    if (!description) return notFound();

    const bookings = 10;

    const similarEvents: IEvent[] = await getSimilarEventsByslug(slug);

    console.log({similarEvents});

    return (
        <section id="event">
            <div className="header">
                <h1>Event Description</h1>
                <p className="mt-2">{description}</p>
            </div>

            <div className="details">
                {/* Left Side - Event Content */}
                <div className="content">
                    <Image src={image} alt="Event Banner" width={800} height={800} />

                    <section className="flex-col-gap-2">
                        <h2>Overview</h2>
                        <p>{overview}</p>
                    </section>

                    <section className="flex-col-gap-2 items-start text-left">
                        <h2>Event Details</h2>
                        <EventDetailItem icon="/icons/calendar.svg" alt="calendar" label={date} />
                        <EventDetailItem icon="/icons/clock.svg" alt="clock" label={time} />
                        <EventDetailItem icon="/icons/pin.svg" alt="pin" label={location} />
                        <EventDetailItem icon="/icons/mode.svg" alt="mode" label={mode} />
                    </section>

                    <EventAgenda agendaItems={parseList(agenda)} />

                    <section className="flex-col-gap-2">
                        <h2>About the Organizer</h2>
                        <p>{organizer}</p>
                    </section>

                    <EventTags tags={parseList(tags)} />
                </div>

                {/* Right Side - Booking Form */}
                <aside className="booking">
                    <div className="sign-up">
                        <h2>Book Your Spot</h2>
                        <BookEvent />
                    </div>
                </aside>
            </div>

            <div className="flex w-full flex-col gap-4 pt-20">
                <h2>Similar Event</h2>
                <div className="events">
                    {similarEvents.length > 0 && similarEvents.map((similarEvent: IEvent) => (
                        <EventCard
                            key={similarEvent.slug}
                            title={similarEvent.title}
                            image={similarEvent.image}
                            slug={similarEvent.slug}
                            location={similarEvent.location}
                            date={similarEvent.date}
                            time={similarEvent.time}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

// NOT async: renders the shell immediately and streams the event in
const EventDetailsPage = ({ params }: PageProps) => {
    return (
        <Suspense fallback={<p className="p-10 text-center">Loading event...</p>}>
            <EventDetails params={params} />
        </Suspense>
    );
};

export default EventDetailsPage;
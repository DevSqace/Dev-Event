export type EventItem = {
    image: string;
    title: string;
    slug: string;
    location: string;
    date: string;
    time: string;
}

export const events: EventItem[] = [
    {
        title: 'GitHub Universe 2026',
        image: '/images/event1.png',
        slug: 'github-universe-2026',
        location: 'San Francisco, CA',
        date: 'October 28–29, 2026',
        time: '9:00 AM',
    },
    {
        title: 'Web Summit 2026',
        image: '/images/event2.png',
        slug: 'web-summit-2026',
        location: 'Lisbon, Portugal',
        date: 'November 9–12, 2026',
        time: '9:00 AM',
    },
    {
        title: 'React Summit US 2026',
        image: '/images/event3.png',
        slug: 'react-summit-us-2026',
        location: 'New York, NY',
        date: 'November 17 & 20, 2026',
        time: '9:00 AM',
    },
    {
        title: 'AWS re:Invent 2026',
        image: '/images/event4.png',
        slug: 'aws-reinvent-2026',
        location: 'Las Vegas, NV',
        date: 'November 30–December 4, 2026',
        time: '8:30 AM',
    },
    {
        title: 'React Day Berlin 2026',
        image: '/images/event5.png',
        slug: 'react-day-berlin-2026',
        location: 'Berlin, Germany',
        date: 'December 4 & 7, 2026',
        time: '9:00 AM',
    },
    {
        title: 'KubeCon + CloudNativeCon Europe 2027',
        image: '/images/event6.png',
        slug: 'kubecon-cloudnativecon-europe-2027',
        location: 'Barcelona, Spain',
        date: 'March 15–18, 2027',
        time: '9:00 AM',
    },
];

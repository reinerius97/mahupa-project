import { useEffect } from 'react';
import { Head } from '@inertiajs/react';
import Navbar from '@/components/landing/navbar';
import HeroSection from '@/components/landing/hero-section';
import AboutSection from '@/components/landing/about-section';
import DivisionsSection from '@/components/landing/divisions-section';
import StructureSection from '@/components/landing/structure-section';
import EventsSection from '@/components/landing/events-section';
import ActivitiesSection from '@/components/landing/activities-section';
import Footer from '@/components/landing/footer';
import type { Division, OrganizationMember, Event, Activity } from '@/types';

interface Props {
    settings: Record<string, string | null>;
    divisions: Division[];
    members: OrganizationMember[];
    events: Event[];
    activities: Activity[];
    currentPeriod: string;
}

export default function Home({
    settings,
    divisions,
    members,
    events,
    activities,
    currentPeriod,
}: Props) {
    useEffect(() => {
        document.documentElement.style.scrollBehavior = 'smooth';
        return () => {
            document.documentElement.style.scrollBehavior = 'auto';
        };
    }, []);

    return (
        <div className="min-h-screen bg-[#F3F5F4] text-[#0F2318] font-sans selection:bg-[#1A4D2E] selection:text-white">
            <Head title={settings.hero_title || 'MAHUPA — Mahasiswa Hukum Pencinta Alam'} />
            
            <Navbar settings={settings} />
            
            <main className="flex flex-col items-center w-full px-6 lg:px-8">
                <HeroSection settings={settings} />
                <AboutSection settings={settings} />
                <DivisionsSection divisions={divisions} />
                <StructureSection members={members} currentPeriod={currentPeriod} />
                <EventsSection events={events} />
                <ActivitiesSection activities={activities} />
            </main>
            
            <Footer settings={settings} />
        </div>
    );
}
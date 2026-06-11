import { Link } from '@inertiajs/react';
import { Calendar, MapPin, Clock } from 'lucide-react';
import type { Event } from '@/types';

interface Props {
    events: Event[];
}

export default function EventsSection({ events }: Props) {
    const formatDay = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.getDate().toString().padStart(2, '0');
    };

    const formatMonthYear = (dateStr: string) => {
        const date = new Date(dateStr);
        // Map to Indonesian manually for simplicity, or just use number format
        return date.toLocaleDateString('id-ID', { month: 'short', year: 'numeric' }).toUpperCase();
    };

    return (
        <section id="events" className="flex w-full items-center justify-center py-8">
            <div className="w-full max-w-5xl">
                
                <div className="mb-8 border-b border-[#e3e3e0] pb-4">
                    <h2 className="text-2xl font-bold tracking-wide uppercase text-[#0A1F15] mb-1">Kegiatan</h2>
                    <p className="text-[#4A6455] font-medium text-sm tracking-widest">Agenda ekspedisi, pertemuan dan kegiatan lainnya</p>
                </div>

                {events.length === 0 ? (
                    <div className="bg-white p-8 rounded-lg shadow-[inset_0px_0px_0px_1px_rgba(26,26,0,0.12)] flex flex-col items-center justify-center text-center">
                        <Calendar className="h-8 w-8 text-[#A8C5B0] mb-3" />
                        <p className="text-sm text-[#4A6455]">Belum ada acara yang dijadwalkan.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {events.map((event) => (
                            <Link href={`/events/${event.id}`} key={event.id} className="group relative flex flex-col bg-white rounded-lg overflow-hidden cursor-pointer transition-all duration-300 after:absolute after:inset-0 after:rounded-lg after:pointer-events-none after:shadow-[inset_0px_0px_0px_1px_rgba(26,26,0,0.12)] hover:after:shadow-[inset_0px_0px_0px_1px_rgba(26,77,46,0.5)] after:transition-shadow after:duration-300">
                                
                                {/* Image Area */}
                                <div className="relative h-40 overflow-hidden bg-[#EFECE6] border-b border-[#e3e3e0]">
                                    {event.image ? (
                                        <img 
                                            src={`/storage/${event.image}`} 
                                            alt={event.title}
                                            className="w-full h-full object-cover" 
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <Calendar className="w-8 h-8 text-[#A8C5B0]" />
                                        </div>
                                    )}
                                </div>

                                {/* Content Area */}
                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="flex gap-4 mb-4">
                                        <div className="flex flex-col items-center justify-center shrink-0 w-12 h-12 rounded-sm border border-[#D4A853]/50 bg-[#D4A853]/10">
                                            <span className="text-lg font-bold leading-none text-[#0A1F15]">{formatDay(event.event_date)}</span>
                                            <span className="text-[9px] font-bold tracking-wider leading-none mt-1 text-[#D4A853] uppercase">{formatMonthYear(event.event_date).split(' ')[0]}</span>
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-base mb-1 line-clamp-2 text-[#0A1F15] group-hover:text-[#1A4D2E] transition-colors">
                                                {event.title}
                                            </h3>
                                            {(event.event_time || event.location) && (
                                                <div className="flex flex-wrap gap-x-3 gap-y-1 text-[#4A6455] text-[11px]">
                                                    {event.event_time && (
                                                        <span className="flex items-center gap-1">
                                                            <Clock className="w-3 h-3" /> {event.event_time.substring(0, 5)} WIB
                                                        </span>
                                                    )}
                                                    {event.location && (
                                                        <span className="flex items-center gap-1">
                                                            <MapPin className="w-3 h-3" /> <span className="line-clamp-1">{event.location}</span>
                                                        </span>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <p className="text-[#4A6455] text-[13px] line-clamp-3 leading-relaxed mt-auto pt-4 border-t border-[#e3e3e0]">
                                        {event.description}
                                    </p>
                                    <div className="mt-4 pt-3 border-t border-[#e3e3e0] text-[#D4A853] text-[12px] font-bold uppercase tracking-wider flex items-center gap-1 group-hover:gap-2 transition-all">
                                        Detail Acara <span className="text-lg leading-none">&rarr;</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

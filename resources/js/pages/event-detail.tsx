import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Calendar, MapPin, Clock } from 'lucide-react';
import Navbar from '@/components/landing/navbar';
import Footer from '@/components/landing/footer';
import type { Event } from '@/types';

interface Props {
    event: Event;
    settings: Record<string, string | null>;
}

export default function EventDetail({ event, settings }: Props) {
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', { 
            weekday: 'long',
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
    };

    return (
        <div className="min-h-screen bg-[#F3F5F4] text-[#0F2318] font-sans selection:bg-[#1A4D2E] selection:text-white flex flex-col">
            <Head title={`${event.title} - MAHUPA`} />
            
            <Navbar settings={settings} />
            
            <main className="flex flex-col items-center w-full px-6 lg:px-8 flex-grow pt-6 pb-20">
                <div className="w-full max-w-3xl">
                    
                    <Link href="/#events" className="inline-flex items-center text-sm font-medium text-[#4A6455] hover:text-[#1A4D2E] mb-6 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Kembali ke Beranda
                    </Link>

                    <article className="bg-white rounded-xl shadow-[inset_0px_0px_0px_1px_rgba(26,26,0,0.12)] overflow-hidden">
                        {/* Cover Image */}
                        <div className="relative w-full h-64 sm:h-80 md:h-96 bg-[#EFECE6] border-b border-[#e3e3e0]">
                            {event.image ? (
                                <img 
                                    src={`/storage/${event.image}`} 
                                    alt={event.title}
                                    className="w-full h-full object-cover" 
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                    <Calendar className="w-16 h-16 text-[#A8C5B0]" />
                                </div>
                            )}
                        </div>

                        {/* Content */}
                        <div className="p-8 md:p-12">
                            <h1 className="text-3xl md:text-4xl font-bold text-[#0A1F15] mb-6 leading-tight">
                                {event.title}
                            </h1>
                            
                            <div className="flex flex-col sm:flex-row flex-wrap gap-6 mb-8 p-6 bg-[#FAFAFA] rounded-lg border border-[#e3e3e0]">
                                <div className="flex items-start gap-3">
                                    <div className="mt-0.5 text-[#1A4D2E]">
                                        <Calendar className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-bold text-[#4A6455] uppercase tracking-wider mb-1">Tanggal</p>
                                        <p className="font-medium text-[#0A1F15]">{formatDate(event.event_date)}</p>
                                    </div>
                                </div>
                                
                                {event.event_time && (
                                    <div className="flex items-start gap-3">
                                        <div className="mt-0.5 text-[#1A4D2E]">
                                            <Clock className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[11px] font-bold text-[#4A6455] uppercase tracking-wider mb-1">Waktu</p>
                                            <p className="font-medium text-[#0A1F15]">{event.event_time.substring(0, 5)} WIB</p>
                                        </div>
                                    </div>
                                )}
                                
                                {event.location && (
                                    <div className="flex items-start gap-3">
                                        <div className="mt-0.5 text-[#1A4D2E]">
                                            <MapPin className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-[11px] font-bold text-[#4A6455] uppercase tracking-wider mb-1">Lokasi</p>
                                            <p className="font-medium text-[#0A1F15] max-w-[200px] leading-snug">{event.location}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                            
                            <div className="prose prose-[#4A6455] max-w-none prose-p:leading-relaxed">
                                <h3 className="text-lg font-bold text-[#0A1F15] mb-4 border-b border-[#e3e3e0] pb-2">Deskripsi Acara</h3>
                                <p className="whitespace-pre-line text-[#4A6455] text-base md:text-lg">
                                    {event.description}
                                </p>
                            </div>
                        </div>
                    </article>
                    
                </div>
            </main>
            
            <Footer settings={settings} />
        </div>
    );
}

import { Link } from '@inertiajs/react';
import { Image as ImageIcon, Camera } from 'lucide-react';
import type { Activity } from '@/types';

interface Props {
    activities: Activity[];
}

export default function ActivitiesSection({ activities }: Props) {
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' });
    };

    return (
        <section id="activities" className="flex w-full items-center justify-center py-8">
            <div className="w-full max-w-5xl">
                
                <div className="mb-8 border-b border-[#e3e3e0] pb-4">
                    <h2 className="text-2xl font-bold uppercase tracking-normal text-[#0A1F15] mb-1">Aktivitas Terbaru</h2>
                    <p className="text-[#4A6455] font-medium text-sm tracking-widest">Galeri ekspedisi, perjalanan dan kegiatan lainnya</p>
                </div>

                {activities.length === 0 ? (
                    <div className="bg-white p-8 rounded-lg shadow-[inset_0px_0px_0px_1px_rgba(26,26,0,0.12)] flex flex-col items-center justify-center text-center">
                        <ImageIcon className="h-8 w-8 text-[#A8C5B0] mb-3" />
                        <p className="text-sm text-[#4A6455]">Belum ada aktivitas yang dipublikasikan.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {activities.map((activity) => (
                            <Link 
                                href={`/activities/${activity.id}`}
                                key={activity.id} 
                                className="group relative flex flex-col bg-white rounded-lg transition-all duration-300 overflow-hidden cursor-pointer after:absolute after:inset-0 after:rounded-lg after:pointer-events-none after:shadow-[inset_0px_0px_0px_1px_rgba(26,26,0,0.12)] hover:after:shadow-[inset_0px_0px_0px_1px_rgba(26,77,46,0.5)] after:transition-shadow after:duration-300"
                            >
                                <div className="relative h-48 w-full border-b border-[#e3e3e0] bg-[#EFECE6]">
                                    {activity.image ? (
                                        <img 
                                            src={`/storage/${activity.image}`} 
                                            alt={activity.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <ImageIcon className="w-8 h-8 text-[#A8C5B0]" />
                                        </div>
                                    )}
                                    
                                    {activity.images && activity.images.length > 0 && (
                                        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-sm shadow-sm flex items-center text-[#0A1F15] text-[10px] font-bold uppercase">
                                            <Camera className="w-3 h-3 mr-1" />
                                            {activity.images.length} Foto
                                        </div>
                                    )}
                                </div>

                                <div className="p-6">
                                    <div className="text-[#1A4D2E] text-[11px] font-bold mb-1.5 uppercase tracking-wider">
                                        {formatDate(activity.activity_date)}
                                    </div>
                                    <h3 className="font-semibold text-lg mb-2 leading-tight line-clamp-2 text-[#0A1F15] group-hover:text-[#1A4D2E] transition-colors">
                                        {activity.title}
                                    </h3>
                                    <p className="text-[#4A6455] text-[13px] line-clamp-2 leading-relaxed">
                                        {activity.description}
                                    </p>
                                    
                                    <div className="mt-4 pt-3 border-t border-[#e3e3e0] text-[#D4A853] text-[12px] font-bold uppercase tracking-wider flex items-center gap-1 group-hover:gap-2 transition-all">
                                        Lihat Detail <span className="text-lg leading-none">&rarr;</span>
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

import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Calendar, Image as ImageIcon } from 'lucide-react';
import Navbar from '@/components/landing/navbar';
import Footer from '@/components/landing/footer';
import type { Activity } from '@/types';

interface Props {
    activity: Activity;
    settings: Record<string, string | null>;
}

export default function ActivityDetail({ activity, settings }: Props) {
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
            <Head title={`${activity.title} - MAHUPA`} />
            
            <Navbar settings={settings} />
            
            <main className="flex flex-col items-center w-full px-6 lg:px-8 flex-grow pt-6 pb-20">
                <div className="w-full max-w-3xl">
                    
                    <Link href="/#activities" className="inline-flex items-center text-sm font-medium text-[#4A6455] hover:text-[#1A4D2E] mb-6 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Kembali ke Beranda
                    </Link>

                    <article className="bg-white rounded-xl shadow-[inset_0px_0px_0px_1px_rgba(26,26,0,0.12)] overflow-hidden">
                        {/* Cover Image */}
                        <div className="relative w-full h-64 sm:h-80 md:h-96 bg-[#EFECE6] border-b border-[#e3e3e0]">
                            {activity.image ? (
                                <img 
                                    src={`/storage/${activity.image}`} 
                                    alt={activity.title}
                                    className="w-full h-full object-cover" 
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                    <ImageIcon className="w-12 h-12 text-[#A8C5B0]" />
                                </div>
                            )}
                        </div>

                        {/* Content */}
                        <div className="p-8 md:p-12">
                            <div className="flex items-center text-[#D4A853] text-sm font-bold uppercase tracking-wider mb-4 gap-2">
                                <Calendar className="w-4 h-4" />
                                {formatDate(activity.activity_date)}
                            </div>
                            
                            <h1 className="text-3xl md:text-4xl font-bold text-[#0A1F15] mb-8 leading-tight">
                                {activity.title}
                            </h1>
                            
                            <div className="prose prose-[#4A6455] max-w-none prose-p:leading-relaxed prose-p:mb-6">
                                {/* Use whitespace-pre-line to respect line breaks from the textarea input */}
                                <p className="whitespace-pre-line text-[#4A6455] text-base md:text-lg">
                                    {activity.description}
                                </p>
                            </div>
                        </div>

                        {/* Gallery */}
                        {activity.images && activity.images.length > 0 && (
                            <div className="border-t border-[#e3e3e0] p-8 md:p-12 bg-[#FAFAFA]">
                                <h3 className="text-xl font-bold text-[#0A1F15] mb-6 border-b-2 border-[#1A4D2E] pb-2 inline-block">
                                    Galeri Foto ({activity.images.length})
                                </h3>
                                
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                                    {activity.images.map((img) => (
                                        <div key={img.id} className="relative aspect-square rounded-lg overflow-hidden border border-[#e3e3e0] bg-[#EFECE6] group shadow-sm">
                                            <img 
                                                src={`/storage/${img.image_path}`} 
                                                alt={img.caption || `Galeri ${activity.title}`}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                                            />
                                            {img.caption && (
                                                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                                                    <p className="text-white text-xs font-medium line-clamp-2">
                                                        {img.caption}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </article>
                    
                </div>
            </main>
            
            <Footer settings={settings} />
        </div>
    );
}

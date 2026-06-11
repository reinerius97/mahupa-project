import { FormEvent } from 'react';
import { Head, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Trash2 } from 'lucide-react';
import type { SiteSetting } from '@/types';

interface Props {
    settings: SiteSetting[];
}

export default function SiteSettingIndex({ settings }: Props) {
    // Helper to get setting value by key
    const getSetting = (key: string) => {
        const setting = settings.find((s) => s.key === key);
        return setting?.value || '';
    };

    // Helper to get full setting object
    const getSettingObj = (key: string) => {
        return settings.find((s) => s.key === key);
    };

    const { data, setData, post, processing } = useForm({
        hero_title: getSetting('hero_title'),
        hero_tagline: getSetting('hero_tagline'),
        hero_image: null as File | null,
        remove_hero_image: false,
        
        about_text: getSetting('about_text'),
        mission: getSetting('mission'),
        vision: getSetting('vision'),
        
        contact_email: getSetting('contact_email'),
        contact_phone: getSetting('contact_phone'),
        contact_address: getSetting('contact_address'),
        
        instagram_url: getSetting('instagram_url'),
        youtube_url: getSetting('youtube_url'),
        tiktok_url: getSetting('tiktok_url'),
        
        _method: 'PUT',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        post('/dashboard/site-settings', { forceFormData: true });
    };

    return (
        <div className="flex flex-col gap-4 p-4">
            <Head title="Site Settings" />
            
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Site Settings</h1>
                    <p className="text-muted-foreground">Manage global content for the landing page.</p>
                </div>
                <Button type="button" onClick={submit} disabled={processing}>
                    {processing ? 'Saving...' : 'Save All Settings'}
                </Button>
            </div>

            <form onSubmit={submit} className="space-y-6">
                {/* Hero Section */}
                <Card>
                    <CardHeader>
                        <CardTitle>Hero Section</CardTitle>
                        <CardDescription>The main banner at the top of the landing page.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="hero_title">Hero Title</Label>
                            <Input
                                id="hero_title"
                                value={data.hero_title}
                                onChange={(e) => setData('hero_title', e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="hero_tagline">Hero Tagline</Label>
                            <Input
                                id="hero_tagline"
                                value={data.hero_tagline}
                                onChange={(e) => setData('hero_tagline', e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="hero_image">Hero Background Image</Label>
                            {getSettingObj('hero_image')?.value && !data.remove_hero_image && (
                                <div className="mb-2">
                                    <div className="relative inline-block group">
                                        <img 
                                            src={`/storage/${getSettingObj('hero_image')?.value}`} 
                                            alt="Hero background" 
                                            className="h-32 w-auto object-cover rounded-md border" 
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setData('remove_hero_image', true)}
                                            className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-md text-white"
                                        >
                                            <Trash2 className="h-6 w-6" />
                                        </button>
                                    </div>
                                </div>
                            )}
                            <Input
                                id="hero_image"
                                type="file"
                                accept="image/*"
                                onChange={(e) => setData('hero_image', e.target.files?.[0] ?? null)}
                            />
                            <p className="text-xs text-muted-foreground">Recommended size: 1920x1080px or larger.</p>
                        </div>
                    </CardContent>
                </Card>

                {/* About Section */}
                <Card>
                    <CardHeader>
                        <CardTitle>About Section</CardTitle>
                        <CardDescription>Organization profile, mission, and vision.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="about_text">About Text</Label>
                            <textarea
                                id="about_text"
                                value={data.about_text}
                                onChange={(e) => setData('about_text', e.target.value)}
                                className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="mission">Mission (Misi)</Label>
                                <textarea
                                    id="mission"
                                    value={data.mission}
                                    onChange={(e) => setData('mission', e.target.value)}
                                    className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="vision">Vision (Visi)</Label>
                                <textarea
                                    id="vision"
                                    value={data.vision}
                                    onChange={(e) => setData('vision', e.target.value)}
                                    className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Contact Information */}
                <Card>
                    <CardHeader>
                        <CardTitle>Contact Information</CardTitle>
                        <CardDescription>Displayed in the footer.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="contact_email">Email Address</Label>
                                <Input
                                    id="contact_email"
                                    type="email"
                                    value={data.contact_email}
                                    onChange={(e) => setData('contact_email', e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="contact_phone">Phone Number</Label>
                                <Input
                                    id="contact_phone"
                                    value={data.contact_phone}
                                    onChange={(e) => setData('contact_phone', e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="contact_address">Physical Address</Label>
                            <textarea
                                id="contact_address"
                                value={data.contact_address}
                                onChange={(e) => setData('contact_address', e.target.value)}
                                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background"
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Social Media */}
                <Card>
                    <CardHeader>
                        <CardTitle>Social Media Links</CardTitle>
                        <CardDescription>Masukkan username saja tanpa URL. Kosongkan untuk menyembunyikan ikon.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="instagram_url">Instagram Username</Label>
                            <Input
                                id="instagram_url"
                                type="text"
                                placeholder="Misal: mahupa_untar"
                                value={data.instagram_url}
                                onChange={(e) => setData('instagram_url', e.target.value.replace('https://instagram.com/', '').replace('https://www.instagram.com/', '').replace('@', ''))}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="youtube_url">YouTube Username</Label>
                            <Input
                                id="youtube_url"
                                type="text"
                                placeholder="Misal: mahupachannel"
                                value={data.youtube_url}
                                onChange={(e) => setData('youtube_url', e.target.value.replace('https://youtube.com/', '').replace('https://www.youtube.com/', '').replace('@', ''))}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="tiktok_url">TikTok Username</Label>
                            <Input
                                id="tiktok_url"
                                type="text"
                                placeholder="Misal: mahupa.official"
                                value={data.tiktok_url}
                                onChange={(e) => setData('tiktok_url', e.target.value.replace('https://tiktok.com/', '').replace('https://www.tiktok.com/', '').replace('@', ''))}
                            />
                        </div>
                    </CardContent>
                </Card>

                <div className="flex justify-end pt-4 pb-8">
                    <Button type="submit" disabled={processing} size="lg">
                        {processing ? 'Saving...' : 'Save All Settings'}
                    </Button>
                </div>
            </form>
        </div>
    );
}

SiteSettingIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Site Settings', href: '/dashboard/site-settings' },
    ],
};

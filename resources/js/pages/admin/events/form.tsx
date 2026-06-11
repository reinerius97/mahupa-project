import { FormEvent } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import type { Event } from '@/types';

interface Props {
    event?: Event;
}

export default function EventForm({ event }: Props) {
    // Basic date formatter for the date input
    const getFormattedDate = (dateString?: string) => {
        if (!dateString) return new Date().toISOString().split('T')[0];
        return dateString.split('T')[0];
    };

    const { data, setData, post, processing, errors } = useForm({
        title: event?.title ?? '',
        description: event?.description ?? '',
        location: event?.location ?? '',
        event_date: getFormattedDate(event?.event_date),
        event_time: event?.event_time ?? '',
        image: null as File | null,
        remove_image: false,
        is_published: event?.is_published ?? true,
        _method: event ? 'PUT' : undefined,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (event) {
            post(`/dashboard/events/${event.id}`, { forceFormData: true });
        } else {
            post('/dashboard/events', { forceFormData: true });
        }
    };

    return (
        <div className="flex flex-col gap-4 p-4">
            <Head title={event ? `Edit Event: ${event.title}` : "Create Event"} />
            
            <div className="flex items-center gap-4">
                <Button asChild variant="outline" size="icon">
                    <Link href="/dashboard/events">
                        <ArrowLeft className="h-4 w-4" />
                    </Link>
                </Button>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">{event ? 'Edit Event' : 'Create Event'}</h1>
                    <p className="text-muted-foreground">
                        {event ? 'Update the details of the event.' : 'Schedule a new event.'}
                    </p>
                </div>
            </div>

            <Card>
                <form onSubmit={submit}>
                    <CardHeader>
                        <CardTitle>Event Details</CardTitle>
                        <CardDescription>All fields marked with an asterisk (*) are required.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="title">Title *</Label>
                            <Input
                                id="title"
                                value={data.title}
                                onChange={(e) => setData('title', e.target.value)}
                                placeholder="e.g., Pendidikan Dasar MAHUPA"
                            />
                            {errors.title && <p className="text-sm text-destructive">{errors.title}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Description *</Label>
                            <textarea
                                id="description"
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                placeholder="Describe the event..."
                                className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            />
                            {errors.description && <p className="text-sm text-destructive">{errors.description}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="location">Location (optional)</Label>
                            <Input
                                id="location"
                                value={data.location}
                                onChange={(e) => setData('location', e.target.value)}
                                placeholder="e.g., Gunung Gede Pangrango"
                            />
                            {errors.location && <p className="text-sm text-destructive">{errors.location}</p>}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="event_date">Event Date *</Label>
                                <Input
                                    id="event_date"
                                    type="date"
                                    value={data.event_date}
                                    onChange={(e) => setData('event_date', e.target.value)}
                                />
                                {errors.event_date && <p className="text-sm text-destructive">{errors.event_date}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="event_time">Event Time (optional)</Label>
                                <Input
                                    id="event_time"
                                    type="time"
                                    value={data.event_time}
                                    onChange={(e) => setData('event_time', e.target.value)}
                                />
                                {errors.event_time && <p className="text-sm text-destructive">{errors.event_time}</p>}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="image">Image (optional)</Label>
                            {event?.image && !data.remove_image && (
                                <div className="mb-2">
                                    <p className="text-sm mb-2 text-muted-foreground">Current Image:</p>
                                    <div className="relative inline-block group">
                                        <img src={`/storage/${event.image}`} alt={event.title} className="h-32 w-auto object-cover rounded-md border" />
                                        <button
                                            type="button"
                                            onClick={() => setData('remove_image', true)}
                                            className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-md text-white"
                                        >
                                            <Trash2 className="h-6 w-6" />
                                        </button>
                                    </div>
                                </div>
                            )}
                            <Input
                                id="image"
                                type="file"
                                accept="image/*"
                                onChange={(e) => setData('image', e.target.files?.[0] ?? null)}
                            />
                            {errors.image && <p className="text-sm text-destructive">{errors.image}</p>}
                        </div>

                        <div className="flex items-center space-x-2 pt-2">
                            <Checkbox
                                id="is_published"
                                checked={data.is_published}
                                onCheckedChange={(checked) => setData('is_published', checked as boolean)}
                            />
                            <Label htmlFor="is_published" className="cursor-pointer">
                                Published (visible on website)
                            </Label>
                            {errors.is_published && <p className="text-sm text-destructive">{errors.is_published}</p>}
                        </div>

                        <div className="flex justify-end pt-6">
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Saving...' : 'Save Event'}
                            </Button>
                        </div>
                    </CardContent>
                </form>
            </Card>
        </div>
    );
}

EventForm.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Events', href: '/dashboard/events' },
    ],
};

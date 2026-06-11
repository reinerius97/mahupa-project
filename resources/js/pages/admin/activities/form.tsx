import { FormEvent, useState } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { ArrowLeft, Trash2, Upload, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import type { Activity } from '@/types';

interface Props {
    activity?: Activity;
}

export default function ActivityForm({ activity }: Props) {
    const [removedImages, setRemovedImages] = useState<number[]>([]);
    
    // Basic date formatter for the date input
    const getFormattedDate = (dateString?: string) => {
        if (!dateString) return new Date().toISOString().split('T')[0];
        return dateString.split('T')[0];
    };

    const { data, setData, processing, errors } = useForm({
        title: activity?.title ?? '',
        description: activity?.description ?? '',
        activity_date: getFormattedDate(activity?.activity_date),
        image: null as File | null,
        remove_image: false,
        gallery: [] as File[],
        is_published: activity?.is_published ?? true,
    });

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setData('gallery', [...data.gallery, ...Array.from(e.target.files)]);
        }
    };

    const removeNewFile = (index: number) => {
        const newGallery = [...data.gallery];
        newGallery.splice(index, 1);
        setData('gallery', newGallery);
    };

    const removeExistingImage = (id: number) => {
        setRemovedImages([...removedImages, id]);
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();
        
        const formData = new FormData();
        formData.append('title', data.title);
        formData.append('description', data.description);
        formData.append('activity_date', data.activity_date);
        formData.append('is_published', data.is_published ? '1' : '0');
        
        if (data.image) {
            formData.append('image', data.image);
        }
        
        if (data.remove_image) {
            formData.append('remove_image', '1');
        }
        
        if (data.gallery.length > 0) {
            data.gallery.forEach((file, index) => {
                formData.append(`gallery[${index}]`, file);
            });
        }
        
        if (removedImages.length > 0) {
            removedImages.forEach((id, index) => {
                formData.append(`removed_images[${index}]`, String(id));
            });
        }

        if (activity) {
            formData.append('_method', 'PUT');
            router.post(`/dashboard/activities/${activity.id}`, formData, { forceFormData: true });
        } else {
            router.post('/dashboard/activities', formData, { forceFormData: true });
        }
    };

    return (
        <div className="flex flex-col gap-4 p-4">
            <Head title={activity ? `Edit Activity: ${activity.title}` : "Create Activity"} />
            
            <div className="flex items-center gap-4">
                <Button asChild variant="outline" size="icon">
                    <Link href="/dashboard/activities">
                        <ArrowLeft className="h-4 w-4" />
                    </Link>
                </Button>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">{activity ? 'Edit Activity' : 'Create Activity'}</h1>
                    <p className="text-muted-foreground">
                        {activity ? 'Update the activity details and gallery.' : 'Add a new activity or report.'}
                    </p>
                </div>
            </div>

            <form onSubmit={submit} className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Activity Details</CardTitle>
                        <CardDescription>Primary information about the activity.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="title">Title *</Label>
                            <Input
                                id="title"
                                value={data.title}
                                onChange={(e) => setData('title', e.target.value)}
                                placeholder="e.g., Ekspedisi Puncak Mahameru"
                            />
                            {errors.title && <p className="text-sm text-destructive">{errors.title}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Description *</Label>
                            <textarea
                                id="description"
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                placeholder="Describe the activity..."
                                className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            />
                            {errors.description && <p className="text-sm text-destructive">{errors.description}</p>}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="activity_date">Activity Date *</Label>
                                <Input
                                    id="activity_date"
                                    type="date"
                                    value={data.activity_date}
                                    onChange={(e) => setData('activity_date', e.target.value)}
                                />
                                {errors.activity_date && <p className="text-sm text-destructive">{errors.activity_date}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="image">Cover Image (optional)</Label>
                                {activity?.image && !data.remove_image && (
                                    <div className="mb-2">
                                        <p className="text-xs mb-1 text-muted-foreground">Current:</p>
                                        <div className="relative inline-block group">
                                            <img src={`/storage/${activity.image}`} alt={activity.title} className="h-16 w-32 object-cover rounded-md border" />
                                            <button
                                                type="button"
                                                onClick={() => setData('remove_image', true)}
                                                className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-md text-white"
                                            >
                                                <Trash2 className="h-5 w-5" />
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
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Photo Gallery</CardTitle>
                        <CardDescription>Add multiple photos to showcase the activity.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        
                        {/* Existing Images */}
                        {activity?.images && activity.images.length > 0 && (
                            <div className="space-y-3">
                                <Label>Existing Photos</Label>
                                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                                    {activity.images.map((img) => {
                                        const isRemoved = removedImages.includes(img.id);
                                        return (
                                            <div key={img.id} className={`relative group rounded-md overflow-hidden border bg-muted/50 aspect-square ${isRemoved ? 'opacity-30' : ''}`}>
                                                <img src={`/storage/${img.image_path}`} className="w-full h-full object-cover" alt="" />
                                                {!isRemoved ? (
                                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                        <Button type="button" variant="destructive" size="sm" onClick={() => removeExistingImage(img.id)}>
                                                            <Trash2 className="h-4 w-4 mr-2" /> Remove
                                                        </Button>
                                                    </div>
                                                ) : (
                                                    <div className="absolute inset-0 flex items-center justify-center">
                                                        <Badge variant="destructive">Removed</Badge>
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                                <Separator className="my-4" />
                            </div>
                        )}

                        {/* New Images */}
                        <div className="space-y-4">
                            <Label>Add New Photos</Label>
                            
                            <div className="flex items-center justify-center w-full">
                                <label htmlFor="gallery-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted/20 hover:bg-muted/50">
                                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                        <Upload className="w-8 h-8 mb-3 text-muted-foreground" />
                                        <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                        <p className="text-xs text-muted-foreground">PNG, JPG, WEBP (MAX. 2MB)</p>
                                    </div>
                                    <input id="gallery-upload" type="file" multiple accept="image/*" className="hidden" onChange={handleFileChange} />
                                </label>
                            </div>

                            {/* Preview New Images */}
                            {data.gallery.length > 0 && (
                                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-4">
                                    {data.gallery.map((file, index) => (
                                        <div key={index} className="relative group rounded-md overflow-hidden border bg-muted aspect-square">
                                            <img src={URL.createObjectURL(file)} className="w-full h-full object-cover" alt="Preview" />
                                            <button
                                                type="button"
                                                onClick={() => removeNewFile(index)}
                                                className="absolute top-1 right-1 bg-black/70 text-white rounded-full p-1 hover:bg-destructive transition-colors"
                                            >
                                                <X className="h-3 w-3" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                            
                            {/* @ts-ignore */}
                            {errors['gallery'] && <p className="text-sm text-destructive">{errors['gallery']}</p>}
                        </div>

                        <div className="flex justify-end pt-6">
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Saving...' : 'Save Activity'}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </form>
        </div>
    );
}

ActivityForm.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Activities', href: '/dashboard/activities' },
    ],
};

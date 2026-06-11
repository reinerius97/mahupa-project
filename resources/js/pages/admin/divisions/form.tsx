import { FormEvent } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import type { Division } from '@/types';

interface Props {
    division?: Division;
}

export default function DivisionForm({ division }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        name: division?.name ?? '',
        description: division?.description ?? '',
        icon: division?.icon ?? '',
        image: null as File | null,
        remove_image: false,
        sort_order: division?.sort_order ?? 0,
        is_active: division?.is_active ?? true,
        _method: division ? 'PUT' : undefined,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (division) {
            post(`/dashboard/divisions/${division.id}`, { forceFormData: true });
        } else {
            post('/dashboard/divisions', { forceFormData: true });
        }
    };

    return (
        <div className="flex flex-col gap-4 p-4">
            <Head title={division ? `Edit Division: ${division.name}` : "Create Division"} />
            
            <div className="flex items-center gap-4">
                <Button asChild variant="outline" size="icon">
                    <Link href="/dashboard/divisions">
                        <ArrowLeft className="h-4 w-4" />
                    </Link>
                </Button>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">{division ? 'Edit Division' : 'Create Division'}</h1>
                    <p className="text-muted-foreground">
                        {division ? 'Update the details of the division.' : 'Add a new division to the organization.'}
                    </p>
                </div>
            </div>

            <Card>
                <form onSubmit={submit}>
                    <CardHeader>
                        <CardTitle>Division Details</CardTitle>
                        <CardDescription>All fields marked with an asterisk (*) are required.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="name">Name *</Label>
                            <Input
                                id="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="e.g., Divisi Gunung Hutan"
                            />
                            {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Description *</Label>
                            <textarea
                                id="description"
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                placeholder="Describe the division's role and activities..."
                                className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            />
                            {errors.description && <p className="text-sm text-destructive">{errors.description}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="icon">Icon (optional)</Label>
                            <Input
                                id="icon"
                                value={data.icon}
                                onChange={(e) => setData('icon', e.target.value)}
                                placeholder="Lucide icon name, e.g., Mountain, Trees"
                            />
                            <p className="text-xs text-muted-foreground">Enter a Lucide icon name (e.g., 'Mountain', 'Tent').</p>
                            {errors.icon && <p className="text-sm text-destructive">{errors.icon}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="image">Image (optional)</Label>
                            {division?.image && !data.remove_image && (
                                <div className="mb-2">
                                    <p className="text-sm mb-2 text-muted-foreground">Current Image:</p>
                                    <div className="relative inline-block group">
                                        <img src={`/storage/${division.image}`} alt={division.name} className="h-32 w-auto object-cover rounded-md border" />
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

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="sort_order">Sort Order *</Label>
                                <Input
                                    id="sort_order"
                                    type="number"
                                    min="0"
                                    value={data.sort_order}
                                    onChange={(e) => setData('sort_order', parseInt(e.target.value))}
                                />
                                <p className="text-xs text-muted-foreground">Lower numbers appear first.</p>
                                {errors.sort_order && <p className="text-sm text-destructive">{errors.sort_order}</p>}
                            </div>
                        </div>

                        <div className="flex items-center space-x-2 pt-2">
                            <Checkbox
                                id="is_active"
                                checked={data.is_active}
                                onCheckedChange={(checked) => setData('is_active', checked as boolean)}
                            />
                            <Label htmlFor="is_active" className="cursor-pointer">
                                Active (visible on website)
                            </Label>
                            {errors.is_active && <p className="text-sm text-destructive">{errors.is_active}</p>}
                        </div>

                        <div className="flex justify-end pt-6">
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Saving...' : 'Save Division'}
                            </Button>
                        </div>
                    </CardContent>
                </form>
            </Card>
        </div>
    );
}

DivisionForm.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Divisions', href: '/dashboard/divisions' },
    ],
};

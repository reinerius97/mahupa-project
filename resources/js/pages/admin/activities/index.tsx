import { Head, Link, router } from '@inertiajs/react';
import { Calendar, ImageIcon, Pencil, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import type { Activity } from '@/types';

interface Props {
    activities: Activity[];
}

export default function ActivityIndex({ activities }: Props) {
    const handleDelete = (id: number) => {
        router.delete(`/dashboard/activities/${id}`);
    };

    const formatDate = (dateString: string) => {
        const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    return (
        <div className="flex flex-col gap-4 p-4">
            <Head title="Activities" />
            
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Activities</h1>
                    <p className="text-muted-foreground">Manage organization activity reports and galleries.</p>
                </div>
                <Button asChild>
                    <Link href="/dashboard/activities/create">
                        <Plus className="mr-2 h-4 w-4" /> Add Activity
                    </Link>
                </Button>
            </div>

            <Card>
                <CardContent className="p-0">
                    {activities.length === 0 ? (
                        <div className="flex flex-col items-center justify-center p-8 text-center">
                            <p className="text-muted-foreground mb-4">No activities found.</p>
                            <Button asChild variant="outline">
                                <Link href="/dashboard/activities/create">Create Activity</Link>
                            </Button>
                        </div>
                    ) : (
                        <div className="relative w-full overflow-auto">
                            <table className="w-full caption-bottom text-sm">
                                <thead className="[&_tr]:border-b">
                                    <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Date</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Cover</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Title</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground text-center">Gallery</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Status</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="[&_tr:last-child]:border-0">
                                    {activities.map((activity) => (
                                        <tr key={activity.id} className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                            <td className="p-4 align-middle whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                                                    {formatDate(activity.activity_date)}
                                                </div>
                                            </td>
                                            <td className="p-4 align-middle">
                                                {activity.image ? (
                                                    <img src={`/storage/${activity.image}`} className="w-12 h-8 object-cover rounded shadow-sm border" alt="" />
                                                ) : (
                                                    <div className="w-12 h-8 bg-muted rounded border flex items-center justify-center">
                                                        <ImageIcon className="w-4 h-4 text-muted-foreground/50" />
                                                    </div>
                                                )}
                                            </td>
                                            <td className="p-4 align-middle font-medium">{activity.title}</td>
                                            <td className="p-4 align-middle text-center">
                                                <Badge variant="outline">
                                                    {/* @ts-ignore - count is appended by withCount */ }
                                                    {activity.images_count || 0} photos
                                                </Badge>
                                            </td>
                                            <td className="p-4 align-middle">
                                                {activity.is_published ? (
                                                    <Badge variant="default" className="bg-emerald-500 hover:bg-emerald-600 text-white">Published</Badge>
                                                ) : (
                                                    <Badge variant="secondary">Draft</Badge>
                                                )}
                                            </td>
                                            <td className="p-4 align-middle text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Button asChild variant="ghost" size="icon">
                                                        <Link href={`/dashboard/activities/${activity.id}/edit`}>
                                                            <Pencil className="h-4 w-4" />
                                                            <span className="sr-only">Edit</span>
                                                        </Link>
                                                    </Button>
                                                    
                                                    <Dialog>
                                                        <DialogTrigger asChild>
                                                            <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive hover:bg-destructive/10">
                                                                <Trash2 className="h-4 w-4" />
                                                                <span className="sr-only">Delete</span>
                                                            </Button>
                                                        </DialogTrigger>
                                                        <DialogContent>
                                                            <DialogHeader>
                                                                <DialogTitle>Delete Activity</DialogTitle>
                                                                <DialogDescription>
                                                                    Are you sure you want to delete {activity.title}? This will also delete all associated gallery images.
                                                                </DialogDescription>
                                                            </DialogHeader>
                                                            <DialogFooter className="mt-4">
                                                                <DialogClose asChild>
                                                                    <Button variant="outline">Cancel</Button>
                                                                </DialogClose>
                                                                <Button variant="destructive" onClick={() => handleDelete(activity.id)}>
                                                                    Delete
                                                                </Button>
                                                            </DialogFooter>
                                                        </DialogContent>
                                                    </Dialog>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}

ActivityIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Activities', href: '/dashboard/activities' },
    ],
};

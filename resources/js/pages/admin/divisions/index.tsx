import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
import type { Division } from '@/types';

interface Props {
    divisions: Division[];
}

export default function DivisionIndex({ divisions }: Props) {
    const handleDelete = (id: number) => {
        router.delete(`/dashboard/divisions/${id}`);
    };

    return (
        <div className="flex flex-col gap-4 p-4">
            <Head title="Divisions" />
            
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Divisions</h1>
                    <p className="text-muted-foreground">Manage organization divisions.</p>
                </div>
                <Button asChild>
                    <Link href="/dashboard/divisions/create">
                        <Plus className="mr-2 h-4 w-4" /> Add Division
                    </Link>
                </Button>
            </div>

            <Card>
                <CardContent className="p-0">
                    {divisions.length === 0 ? (
                        <div className="flex flex-col items-center justify-center p-8 text-center">
                            <p className="text-muted-foreground mb-4">No divisions found. Create your first division.</p>
                            <Button asChild variant="outline">
                                <Link href="/dashboard/divisions/create">Create Division</Link>
                            </Button>
                        </div>
                    ) : (
                        <div className="relative w-full overflow-auto">
                            <table className="w-full caption-bottom text-sm">
                                <thead className="[&_tr]:border-b">
                                    <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Order</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Name</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Description</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Status</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="[&_tr:last-child]:border-0">
                                    {divisions.map((division) => (
                                        <tr key={division.id} className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                            <td className="p-4 align-middle">{division.sort_order}</td>
                                            <td className="p-4 align-middle font-medium">{division.name}</td>
                                            <td className="p-4 align-middle">
                                                <div className="max-w-[300px] truncate" title={division.description}>
                                                    {division.description}
                                                </div>
                                            </td>
                                            <td className="p-4 align-middle">
                                                {division.is_active ? (
                                                    <Badge variant="default" className="bg-emerald-500 hover:bg-emerald-600 text-white">Active</Badge>
                                                ) : (
                                                    <Badge variant="secondary">Inactive</Badge>
                                                )}
                                            </td>
                                            <td className="p-4 align-middle text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Button asChild variant="ghost" size="icon">
                                                        <Link href={`/dashboard/divisions/${division.id}/edit`}>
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
                                                                <DialogTitle>Delete Division</DialogTitle>
                                                                <DialogDescription>
                                                                    Are you sure you want to delete {division.name}? This action cannot be undone.
                                                                </DialogDescription>
                                                            </DialogHeader>
                                                            <DialogFooter className="mt-4">
                                                                <DialogClose asChild>
                                                                    <Button variant="outline">Cancel</Button>
                                                                </DialogClose>
                                                                <Button variant="destructive" onClick={() => handleDelete(division.id)}>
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

DivisionIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Divisions', href: '/dashboard/divisions' },
    ],
};

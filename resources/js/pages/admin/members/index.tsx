import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Plus, Trash2, User as UserIcon } from 'lucide-react';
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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Division, OrganizationMember } from '@/types';

interface Props {
    members: OrganizationMember[];
    divisions: Division[];
}

export default function MemberIndex({ members, divisions }: Props) {
    const handleDelete = (id: number) => {
        router.delete(`/dashboard/members/${id}`);
    };

    return (
        <div className="flex flex-col gap-4 p-4">
            <Head title="Organization Members" />
            
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Organization Members</h1>
                    <p className="text-muted-foreground">Manage organization structure and members.</p>
                </div>
                <Button asChild>
                    <Link href="/dashboard/members/create">
                        <Plus className="mr-2 h-4 w-4" /> Add Member
                    </Link>
                </Button>
            </div>

            <Card>
                <CardContent className="p-0">
                    {members.length === 0 ? (
                        <div className="flex flex-col items-center justify-center p-8 text-center">
                            <p className="text-muted-foreground mb-4">No members found.</p>
                            <Button asChild variant="outline">
                                <Link href="/dashboard/members/create">Add Member</Link>
                            </Button>
                        </div>
                    ) : (
                        <div className="relative w-full overflow-auto">
                            <table className="w-full caption-bottom text-sm">
                                <thead className="[&_tr]:border-b">
                                    <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground w-[60px]">Photo</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Name</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Batch</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Division</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Status</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Visible on Web</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="[&_tr:last-child]:border-0">
                                    {members.map((member) => (
                                        <tr key={member.id} className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                            <td className="p-4 align-middle">
                                                <Avatar className="h-10 w-10 border">
                                                    <AvatarImage src={member.photo ? `/storage/${member.photo}` : undefined} alt={member.name} className="object-cover" />
                                                    <AvatarFallback className="bg-muted">
                                                        <UserIcon className="h-4 w-4 text-muted-foreground" />
                                                    </AvatarFallback>
                                                </Avatar>
                                            </td>
                                            <td className="p-4 align-middle font-medium">{member.name}</td>
                                            <td className="p-4 align-middle">{member.batch || '-'}</td>
                                            <td className="p-4 align-middle">
                                                {member.division ? member.division.name : <span className="text-muted-foreground italic">-</span>}
                                            </td>
                                            <td className="p-4 align-middle">
                                                {member.status === 'Aktif' ? (
                                                    <Badge variant="default" className="bg-emerald-500 hover:bg-emerald-600 text-white">Aktif</Badge>
                                                ) : (
                                                    <Badge variant="secondary">{member.status}</Badge>
                                                )}
                                            </td>
                                            <td className="p-4 align-middle">
                                                {member.is_visible ? (
                                                    <Badge variant="default" className="bg-emerald-500 hover:bg-emerald-600 text-white">Yes</Badge>
                                                ) : (
                                                    <Badge variant="secondary">No</Badge>
                                                )}
                                            </td>
                                            <td className="p-4 align-middle text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Button asChild variant="ghost" size="icon">
                                                        <Link href={`/dashboard/members/${member.id}/edit`}>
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
                                                                <DialogTitle>Delete Member</DialogTitle>
                                                                <DialogDescription>
                                                                    Are you sure you want to delete {member.name}? This action cannot be undone.
                                                                </DialogDescription>
                                                            </DialogHeader>
                                                            <DialogFooter className="mt-4">
                                                                <DialogClose asChild>
                                                                    <Button variant="outline">Cancel</Button>
                                                                </DialogClose>
                                                                <Button variant="destructive" onClick={() => handleDelete(member.id)}>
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

MemberIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Members', href: '/dashboard/members' },
    ],
};

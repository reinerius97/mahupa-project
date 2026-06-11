import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { User } from '@/types';

interface Props {
    users: User[];
}

export default function UsersIndex({ users }: Props) {
    const [userToDelete, setUserToDelete] = useState<User | null>(null);

    const confirmDelete = () => {
        if (userToDelete) {
            router.delete(`/dashboard/users/${userToDelete.id}`, {
                onFinish: () => setUserToDelete(null),
            });
        }
    };

    return (
        <div className="flex flex-col gap-4 p-4 w-full">
            <Head title="Pengguna CMS" />
            
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Pengguna CMS</h1>
                    <p className="text-muted-foreground">Kelola admin yang memiliki akses ke dashboard ini.</p>
                </div>
                <Button asChild>
                    <Link href="/dashboard/users/create">
                        <Plus className="mr-2 h-4 w-4" /> Tambah Pengguna
                    </Link>
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Daftar Pengguna</CardTitle>
                    <CardDescription>Semua akun yang terdaftar dalam sistem.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="w-full overflow-auto">
                        <table className="w-full caption-bottom text-sm">
                            <thead className="[&_tr]:border-b">
                                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Nama</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Email</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Tanggal Terdaftar</th>
                                    <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground w-[100px]">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="[&_tr:last-child]:border-0">
                                {users.length === 0 ? (
                                    <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                        <td colSpan={4} className="p-4 align-middle text-center py-8 text-muted-foreground">
                                            Belum ada pengguna.
                                        </td>
                                    </tr>
                                ) : (
                                    users.map((user) => (
                                        <tr key={user.id} className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                            <td className="p-4 align-middle font-medium">{user.name}</td>
                                            <td className="p-4 align-middle">{user.email}</td>
                                            <td className="p-4 align-middle">{new Date(user.created_at).toLocaleDateString('id-ID')}</td>
                                            <td className="p-4 align-middle">
                                                <div className="flex items-center gap-2">
                                                    <Button asChild variant="outline" size="icon" className="h-8 w-8">
                                                        <Link href={`/dashboard/users/${user.id}/edit`}>
                                                            <Pencil className="h-4 w-4" />
                                                            <span className="sr-only">Edit</span>
                                                        </Link>
                                                    </Button>
                                                    {user.id !== 1 && (
                                                        <Button 
                                                            variant="destructive" 
                                                            size="icon" 
                                                            className="h-8 w-8"
                                                            onClick={() => {
                                                                if (window.confirm(`Apakah Anda yakin ingin menghapus ${user.name}?`)) {
                                                                    setUserToDelete(user);
                                                                    router.delete(`/dashboard/users/${user.id}`);
                                                                }
                                                            }}
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                            <span className="sr-only">Hapus</span>
                                                        </Button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

UsersIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Users', href: '/dashboard/users' },
    ],
};

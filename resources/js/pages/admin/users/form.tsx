import { FormEvent } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { User } from '@/types';

interface Props {
    user?: User;
}

export default function UserForm({ user }: Props) {
    const { data, setData, post, put, processing, errors } = useForm({
        name: user?.name ?? '',
        email: user?.email ?? '',
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        
        if (user) {
            put(`/dashboard/users/${user.id}`);
        } else {
            post('/dashboard/users');
        }
    };

    return (
        <div className="flex flex-col gap-4 p-4">
            <Head title={user ? `Edit Pengguna: ${user.name}` : "Tambah Pengguna"} />
            
            <div className="flex items-center gap-4">
                <Button asChild variant="outline" size="icon">
                    <Link href="/dashboard/users">
                        <ArrowLeft className="h-4 w-4" />
                    </Link>
                </Button>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">{user ? 'Edit Pengguna' : 'Tambah Pengguna'}</h1>
                    <p className="text-muted-foreground">
                        {user ? 'Perbarui profil admin.' : 'Tambahkan admin baru ke sistem.'}
                    </p>
                </div>
            </div>

            <Card>
                <form onSubmit={submit}>
                    <CardHeader>
                        <CardTitle>Data Pengguna</CardTitle>
                        <CardDescription>Semua isian bertanda bintang (*) wajib diisi.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="name">Nama Lengkap *</Label>
                            <Input
                                id="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                placeholder="John Doe"
                                required
                            />
                            {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email">Email *</Label>
                            <Input
                                id="email"
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                placeholder="john@example.com"
                                required
                            />
                            {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                        </div>

                        <div className="space-y-4 pt-4 border-t border-border">
                            {user && (
                                <div className="space-y-2 mb-4">
                                    <Label htmlFor="current_password">Password Lama {data.password.length > 0 ? '*' : '(Opsional)'}</Label>
                                    <Input
                                        id="current_password"
                                        type="password"
                                        value={data.current_password}
                                        onChange={(e) => setData('current_password', e.target.value)}
                                        required={data.password.length > 0}
                                    />
                                    {data.password.length > 0 && <p className="text-xs text-muted-foreground">Diperlukan untuk mengganti password.</p>}
                                    {errors.current_password && <p className="text-sm text-destructive">{errors.current_password}</p>}
                                </div>
                            )}

                            <div className="space-y-2">
                                <Label htmlFor="password">
                                    {user ? 'Password Baru (Opsional)' : 'Password *'}
                                </Label>
                                <Input
                                    id="password"
                                    type="password"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    placeholder="Minimal 8 karakter"
                                    required={!user}
                                />
                                {user && <p className="text-xs text-muted-foreground">Kosongkan jika tidak ingin mengubah password.</p>}
                                {errors.password && <p className="text-sm text-destructive">{errors.password}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="password_confirmation">Konfirmasi Password {user ? '(Opsional)' : '*'}</Label>
                                <Input
                                    id="password_confirmation"
                                    type="password"
                                    value={data.password_confirmation}
                                    onChange={(e) => setData('password_confirmation', e.target.value)}
                                    required={!user || data.password.length > 0}
                                />
                            </div>
                        </div>

                        <div className="flex justify-end pt-6">
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Menyimpan...' : 'Simpan Pengguna'}
                            </Button>
                        </div>
                    </CardContent>
                </form>
            </Card>
        </div>
    );
}

UserForm.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Users', href: '/dashboard/users' },
    ],
};

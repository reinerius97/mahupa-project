import { FormEvent } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { Division, OrganizationMember } from '@/types';

interface Props {
    member?: OrganizationMember;
    divisions: Division[];
}

export default function MemberForm({ member, divisions }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        name: member?.name ?? '',
        division_id: member?.division_id ? String(member.division_id) : 'none',
        batch: member?.batch ?? '',
        photo: null as File | null,
        remove_photo: false,
        status: member?.status ?? 'Aktif',
        is_visible: member?.is_visible ?? true,
        phone: member?.phone ?? '',
        email: member?.email ?? '',
        instagram_url: member?.instagram_url ?? '',
        linkedin_url: member?.linkedin_url ?? '',
        _method: member ? 'PUT' : undefined,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        
        // Create a copy of the data, converting division_id properly
        const payload = { ...data };
        if (payload.division_id === 'none') {
            payload.division_id = ''; // Empty string will be sent and converted to null by Laravel if rules allow
        }

        if (member) {
            // Because we can't cleanly pass useForm data directly if we modify it on the fly with forceFormData,
            // we use a workaround or manually append. But Inertia's post handles it fine if we just update state.
            const url = `/dashboard/members/${member.id}`;
            // @ts-ignore
            post(url, { forceFormData: true, data: payload });
        } else {
            // @ts-ignore
            post('/dashboard/members', { forceFormData: true, data: payload });
        }
    };

    return (
        <div className="flex flex-col gap-4 p-4">
            <Head title={member ? `Edit Member: ${member.name}` : "Create Member"} />
            
            <div className="flex items-center gap-4">
                <Button asChild variant="outline" size="icon">
                    <Link href="/dashboard/members">
                        <ArrowLeft className="h-4 w-4" />
                    </Link>
                </Button>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">{member ? 'Edit Member' : 'Add Member'}</h1>
                    <p className="text-muted-foreground">
                        {member ? 'Update member details.' : 'Add a new member to the organization structure.'}
                    </p>
                </div>
            </div>

            <Card>
                <form onSubmit={submit}>
                    <CardHeader>
                        <CardTitle>Member Details</CardTitle>
                        <CardDescription>All fields marked with an asterisk (*) are required.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="name">Full Name *</Label>
                                <Input
                                    id="name"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="John Doe"
                                />
                                {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="batch">Batch / Angkatan Mahupa</Label>
                                <Input
                                    id="batch"
                                    value={data.batch}
                                    onChange={(e) => setData('batch', e.target.value)}
                                    placeholder="e.g., Mahupa 37"
                                />
                                {errors.batch && <p className="text-sm text-destructive">{errors.batch}</p>}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="division_id">Division</Label>
                                <Select 
                                    value={data.division_id} 
                                    onValueChange={(val) => setData('division_id', val)}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a division" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="none">None (Leadership/Core Board)</SelectItem>
                                        {divisions.map((div) => (
                                            <SelectItem key={div.id} value={String(div.id)}>
                                                {div.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.division_id && <p className="text-sm text-destructive">{errors.division_id}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="status">Status *</Label>
                                <Select 
                                    value={data.status} 
                                    onValueChange={(val) => setData('status', val)}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Aktif">Aktif</SelectItem>
                                        <SelectItem value="Lulus">Lulus</SelectItem>
                                    </SelectContent>
                                </Select>
                                {errors.status && <p className="text-sm text-destructive">{errors.status}</p>}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="photo">Photo (optional)</Label>
                            {member?.photo && !data.remove_photo && (
                                <div className="mb-2">
                                    <p className="text-sm mb-2 text-muted-foreground">Current Photo:</p>
                                    <div className="relative inline-block group rounded-full overflow-hidden">
                                        <img src={`/storage/${member.photo}`} alt={member.name} className="h-32 w-32 object-cover rounded-full border shadow-sm" />
                                        <button
                                            type="button"
                                            onClick={() => setData('remove_photo', true)}
                                            className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white"
                                        >
                                            <Trash2 className="h-6 w-6" />
                                        </button>
                                    </div>
                                </div>
                            )}
                            <Input
                                id="photo"
                                type="file"
                                accept="image/*"
                                onChange={(e) => setData('photo', e.target.files?.[0] ?? null)}
                            />
                            <p className="text-xs text-muted-foreground">Square images (1:1 ratio) work best.</p>
                            {errors.photo && <p className="text-sm text-destructive">{errors.photo}</p>}
                        </div>



                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="phone">Phone Number</Label>
                                <Input
                                    id="phone"
                                    type="tel"
                                    value={data.phone}
                                    onChange={(e) => setData('phone', e.target.value)}
                                    placeholder="+62 812..."
                                />
                                {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    placeholder="member@example.com"
                                />
                                {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="instagram_url">Instagram Username</Label>
                                <Input
                                    id="instagram_url"
                                    type="text"
                                    value={data.instagram_url}
                                    onChange={(e) => setData('instagram_url', e.target.value.replace('https://instagram.com/', '').replace('https://www.instagram.com/', '').replace('@', ''))}
                                    placeholder="username_ig"
                                />
                                {errors.instagram_url && <p className="text-sm text-destructive">{errors.instagram_url}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="linkedin_url">LinkedIn Username / ID</Label>
                                <Input
                                    id="linkedin_url"
                                    type="text"
                                    value={data.linkedin_url}
                                    onChange={(e) => setData('linkedin_url', e.target.value.replace('https://linkedin.com/in/', '').replace('https://www.linkedin.com/in/', '').replace(/\/$/, ''))}
                                    placeholder="john-doe"
                                />
                                {errors.linkedin_url && <p className="text-sm text-destructive">{errors.linkedin_url}</p>}
                            </div>
                        </div>

                        <div className="flex items-center space-x-2 pt-2">
                            <Checkbox
                                id="is_visible"
                                checked={data.is_visible}
                                onCheckedChange={(checked) => setData('is_visible', checked as boolean)}
                            />
                            <Label htmlFor="is_visible" className="cursor-pointer">
                                Visible on website
                            </Label>
                            {errors.is_visible && <p className="text-sm text-destructive">{errors.is_visible}</p>}
                        </div>

                        <div className="flex justify-end pt-6">
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Saving...' : 'Save Member'}
                            </Button>
                        </div>
                    </CardContent>
                </form>
            </Card>
        </div>
    );
}

MemberForm.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Members', href: '/dashboard/members' },
    ],
};

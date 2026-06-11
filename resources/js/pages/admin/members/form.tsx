import { FormEvent } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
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
        position: member?.position ?? '',
        division_id: member?.division_id ? String(member.division_id) : 'none',
        photo: null as File | null,
        period: member?.period ?? `${new Date().getFullYear()}/${new Date().getFullYear() + 1}`,
        sort_order: member?.sort_order ?? 0,
        is_active: member?.is_active ?? true,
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
        <div className="flex flex-col gap-4 p-4 max-w-3xl mx-auto w-full">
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
                                <Label htmlFor="position">Position *</Label>
                                <Input
                                    id="position"
                                    value={data.position}
                                    onChange={(e) => setData('position', e.target.value)}
                                    placeholder="e.g., Ketua Umum, Anggota"
                                />
                                {errors.position && <p className="text-sm text-destructive">{errors.position}</p>}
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
                                <Label htmlFor="period">Period *</Label>
                                <Input
                                    id="period"
                                    value={data.period}
                                    onChange={(e) => setData('period', e.target.value)}
                                    placeholder="e.g., 2025/2026"
                                />
                                {errors.period && <p className="text-sm text-destructive">{errors.period}</p>}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="photo">Photo (optional)</Label>
                            {member?.photo && (
                                <div className="mb-2">
                                    <p className="text-sm mb-2 text-muted-foreground">Current Photo:</p>
                                    <img src={`/storage/${member.photo}`} alt={member.name} className="h-32 w-32 object-cover rounded-full border shadow-sm" />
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
                                <p className="text-xs text-muted-foreground">Lower numbers appear first in the org chart.</p>
                                {errors.sort_order && <p className="text-sm text-destructive">{errors.sort_order}</p>}
                            </div>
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
                                <Label htmlFor="instagram_url">Instagram URL</Label>
                                <Input
                                    id="instagram_url"
                                    type="url"
                                    value={data.instagram_url}
                                    onChange={(e) => setData('instagram_url', e.target.value)}
                                    placeholder="https://instagram.com/username"
                                />
                                {errors.instagram_url && <p className="text-sm text-destructive">{errors.instagram_url}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="linkedin_url">LinkedIn URL</Label>
                                <Input
                                    id="linkedin_url"
                                    type="url"
                                    value={data.linkedin_url}
                                    onChange={(e) => setData('linkedin_url', e.target.value)}
                                    placeholder="https://linkedin.com/in/username"
                                />
                                {errors.linkedin_url && <p className="text-sm text-destructive">{errors.linkedin_url}</p>}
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

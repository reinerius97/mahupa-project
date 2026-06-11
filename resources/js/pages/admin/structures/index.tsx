import { FormEvent, useState, useRef, useEffect } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { Pencil, Plus, Trash2, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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
import { Checkbox } from '@/components/ui/checkbox';
import type { OrganizationMember } from '@/types';

interface Structure {
    id: number;
    period: string;
    organization_member_id: number;
    position: string;
    sort_order: number;
    member: OrganizationMember;
}

interface Props {
    periods: string[];
    activePeriod: string;
    defaultPeriod: string;
    structures: Structure[];
    members: OrganizationMember[];
}

export default function StructureIndex({ periods, activePeriod, defaultPeriod, structures, members }: Props) {
    const [isAddPeriodOpen, setIsAddPeriodOpen] = useState(false);
    const [newPeriod, setNewPeriod] = useState('');
    const [newPeriodError, setNewPeriodError] = useState('');
    
    // Form for Adding a Member to current structure
    const [isAddMemberOpen, setIsAddMemberOpen] = useState(false);
    const { data: addData, setData: setAddData, post: postAdd, processing: processingAdd, errors: addErrors, reset: resetAdd } = useForm({
        period: activePeriod,
        organization_member_id: '',
        position: '',
        sort_order: 0,
    });

    // Form for Editing a Structure item
    const [editItem, setEditItem] = useState<Structure | null>(null);
    const { data: editData, setData: setEditData, put: putEdit, processing: processingEdit, errors: editErrors } = useForm({
        position: '',
        sort_order: 0,
    });

    const [memberSearch, setMemberSearch] = useState('');
    const [isMemberDropdownOpen, setIsMemberDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsMemberDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const filteredMembers = members.filter(m => 
        m.name.toLowerCase().includes(memberSearch.toLowerCase())
    );

    const handlePeriodChange = (val: string) => {
        router.get('/dashboard/structures', { period: val }, { preserveState: true });
    };

    const handleAddNewPeriod = () => {
        if (!/^\d{4}\/\d{4}$/.test(newPeriod)) {
            setNewPeriodError('Format must be 0000/0000');
            return;
        }
        setNewPeriodError('');
        setIsAddPeriodOpen(false);
        router.get('/dashboard/structures', { period: newPeriod }, { preserveState: true });
        setNewPeriod('');
    };

    const handleSetDefaultPeriod = () => {
        router.post('/dashboard/structures/default-period', { period: activePeriod }, {
            preserveScroll: true,
        });
    };

    const handleAddMember = (e: FormEvent) => {
        e.preventDefault();
        setAddData('period', activePeriod); // ensure period is up to date
        postAdd('/dashboard/structures', {
            onSuccess: () => {
                setIsAddMemberOpen(false);
                resetAdd();
                setMemberSearch('');
            }
        });
    };

    const openEditDialog = (item: Structure) => {
        setEditItem(item);
        setEditData({
            position: item.position,
            sort_order: item.sort_order,
        });
    };

    const handleEditMember = (e: FormEvent) => {
        e.preventDefault();
        if (!editItem) return;
        putEdit(`/dashboard/structures/${editItem.id}`, {
            onSuccess: () => {
                setEditItem(null);
            }
        });
    };

    const handleDelete = (id: number) => {
        router.delete(`/dashboard/structures/${id}`);
    };

    return (
        <div className="flex flex-col gap-6 p-4">
            <Head title="Organization Structure" />
            
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Organization Structure</h1>
                    <p className="text-muted-foreground">Manage roles and positions by period.</p>
                </div>
            </div>

            {/* Period Selection Card */}
            <Card>
                <CardContent className="pl-6 pr-4">
                    <div className="flex flex-col md:flex-row items-start md:items-end gap-4 justify-between">
                        <div className="flex items-end gap-4">
                            <div className="space-y-2">
                                <Label>Current Viewing Period</Label>
                                <Select value={activePeriod} onValueChange={handlePeriodChange}>
                                    <SelectTrigger className="w-[200px]">
                                        <SelectValue placeholder="Select period" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {periods.length === 0 && !periods.includes(activePeriod) && (
                                            <SelectItem value={activePeriod}>{activePeriod}</SelectItem>
                                        )}
                                        {periods.map(p => (
                                            <SelectItem key={p} value={p}>
                                                {p} {p === defaultPeriod ? '(Default)' : ''}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <Dialog open={isAddPeriodOpen} onOpenChange={setIsAddPeriodOpen}>
                                <DialogTrigger asChild>
                                    <Button variant="outline"><Plus className="w-4 h-4 mr-2" /> New Period</Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Add New Period</DialogTitle>
                                        <DialogDescription>
                                            Enter the new period format (e.g. 2025/2026).
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="py-4">
                                        <Label>Period Format</Label>
                                        <Input 
                                            placeholder="2025/2026" 
                                            value={newPeriod} 
                                            onChange={(e) => setNewPeriod(e.target.value)} 
                                        />
                                        {newPeriodError && <p className="text-sm text-destructive mt-1">{newPeriodError}</p>}
                                    </div>
                                    <DialogFooter>
                                        <Button variant="outline" onClick={() => setIsAddPeriodOpen(false)}>Cancel</Button>
                                        <Button onClick={handleAddNewPeriod}>Select</Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                        </div>

                        <div className="flex items-center space-x-2 bg-muted/50 p-3 rounded-lg border">
                            <Checkbox 
                                id="is_default" 
                                checked={activePeriod === defaultPeriod}
                                onCheckedChange={handleSetDefaultPeriod}
                                disabled={activePeriod === defaultPeriod}
                            />
                            <Label htmlFor="is_default" className="cursor-pointer font-medium">
                                {activePeriod === defaultPeriod ? 'This is the default period' : 'Set as default period for website'}
                            </Label>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Structure List Card */}
            <Card>
                <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
                    <CardTitle>Positions for {activePeriod}</CardTitle>
                    <Dialog open={isAddMemberOpen} onOpenChange={setIsAddMemberOpen}>
                        <DialogTrigger asChild>
                            <Button size="sm"><Plus className="mr-2 h-4 w-4" /> Add Member to Structure</Button>
                        </DialogTrigger>
                        <DialogContent>
                            <form onSubmit={handleAddMember}>
                                <DialogHeader>
                                    <DialogTitle>Assign Member</DialogTitle>
                                    <DialogDescription>Assign an existing member to a position in {activePeriod}.</DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4 py-4">
                                    <div className="space-y-2 relative" ref={dropdownRef}>
                                        <Label>Select Member</Label>
                                        <Input 
                                            placeholder="Cari nama member..." 
                                            value={memberSearch}
                                            onChange={(e) => {
                                                setMemberSearch(e.target.value);
                                                setIsMemberDropdownOpen(true);
                                                setAddData('organization_member_id', ''); 
                                            }}
                                            onFocus={() => setIsMemberDropdownOpen(true)}
                                            autoComplete="off"
                                        />
                                        {isMemberDropdownOpen && (
                                            <div className="absolute top-[100%] left-0 w-full mt-1 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-md shadow-lg z-50 max-h-60 overflow-y-auto">
                                                {filteredMembers.length > 0 ? (
                                                    filteredMembers.map(m => (
                                                        <div 
                                                            key={m.id}
                                                            className="px-3 py-2 text-sm cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800"
                                                            onClick={() => {
                                                                setAddData('organization_member_id', String(m.id));
                                                                setMemberSearch(`${m.name} ${m.division ? `(${m.division.name})` : ''}`);
                                                                setIsMemberDropdownOpen(false);
                                                            }}
                                                        >
                                                            {m.name} {m.division ? <span className="text-muted-foreground text-xs">({m.division.name})</span> : <span className="text-muted-foreground text-xs"></span>}
                                                        </div>
                                                    ))
                                                ) : (
                                                    <div className="px-3 py-2 text-sm text-muted-foreground">Member tidak ditemukan.</div>
                                                )}
                                            </div>
                                        )}
                                        {addErrors.organization_member_id && <p className="text-sm text-destructive">{addErrors.organization_member_id}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Position</Label>
                                        <Input value={addData.position} onChange={e => setAddData('position', e.target.value)} placeholder="e.g. Ketua Umum" />
                                        {addErrors.position && <p className="text-sm text-destructive">{addErrors.position}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Sort Order</Label>
                                        <Input type="number" value={addData.sort_order} onChange={e => setAddData('sort_order', parseInt(e.target.value))} />
                                        {addErrors.sort_order && <p className="text-sm text-destructive">{addErrors.sort_order}</p>}
                                    </div>
                                </div>
                                <DialogFooter>
                                    <Button variant="outline" type="button" onClick={() => setIsAddMemberOpen(false)}>Cancel</Button>
                                    <Button type="submit" disabled={processingAdd}>Save</Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </CardHeader>
                <CardContent className="p-0">
                    {structures.length === 0 ? (
                        <div className="flex flex-col items-center justify-center p-8 text-center">
                            <p className="text-muted-foreground mb-4">No members assigned to this period yet.</p>
                        </div>
                    ) : (
                        <div className="relative w-full overflow-auto">
                            <table className="w-full caption-bottom text-sm">
                                <thead className="[&_tr]:border-b">
                                    <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground w-[80px]">Order</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Name</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Position</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Division</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="[&_tr:last-child]:border-0">
                                    {structures.map((item) => (
                                        <tr key={item.id} className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                            <td className="p-4 align-middle text-muted-foreground">{item.sort_order}</td>
                                            <td className="p-4 align-middle font-medium">{item.member.name}</td>
                                            <td className="p-4 align-middle">{item.position}</td>
                                            <td className="p-4 align-middle">
                                                {item.member.division ? item.member.division.name : <span className="text-muted-foreground italic">-</span>}
                                            </td>
                                            <td className="p-4 align-middle text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Button variant="ghost" size="icon" onClick={() => openEditDialog(item)}>
                                                        <Pencil className="h-4 w-4" />
                                                        <span className="sr-only">Edit</span>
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
                                                                <DialogTitle>Remove from Structure</DialogTitle>
                                                                <DialogDescription>
                                                                    Are you sure you want to remove {item.member.name} from this period? This will not delete the member data.
                                                                </DialogDescription>
                                                            </DialogHeader>
                                                            <DialogFooter className="mt-4">
                                                                <DialogClose asChild>
                                                                    <Button variant="outline">Cancel</Button>
                                                                </DialogClose>
                                                                <Button variant="destructive" onClick={() => handleDelete(item.id)}>
                                                                    Remove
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

            {/* Edit Dialog */}
            <Dialog open={!!editItem} onOpenChange={(open) => !open && setEditItem(null)}>
                <DialogContent>
                    <form onSubmit={handleEditMember}>
                        <DialogHeader>
                            <DialogTitle>Edit Position</DialogTitle>
                            <DialogDescription>Update position for {editItem?.member.name}</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label>Position</Label>
                                <Input value={editData.position} onChange={e => setEditData('position', e.target.value)} />
                                {editErrors.position && <p className="text-sm text-destructive">{editErrors.position}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label>Sort Order</Label>
                                <Input type="number" value={editData.sort_order} onChange={e => setEditData('sort_order', parseInt(e.target.value))} />
                                {editErrors.sort_order && <p className="text-sm text-destructive">{editErrors.sort_order}</p>}
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" type="button" onClick={() => setEditItem(null)}>Cancel</Button>
                            <Button type="submit" disabled={processingEdit}>Save Changes</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

        </div>
    );
}

StructureIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Structure', href: '/dashboard/structures' },
    ],
};

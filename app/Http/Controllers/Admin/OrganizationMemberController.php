<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Division;
use App\Models\OrganizationMember;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;

class OrganizationMemberController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/members/index', [
            'members' => OrganizationMember::with('division')->orderBy('name')->get(),
            'divisions' => Division::orderBy('sort_order')->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/members/form', [
            'divisions' => Division::orderBy('sort_order')->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'division_id' => 'nullable|exists:divisions,id',
            'batch' => 'nullable|string|max:255',
            'photo' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'is_visible' => 'boolean',
            'phone' => 'nullable|string|max:255',
            'email' => 'nullable|email|max:255',
            'instagram_url' => 'nullable|string|max:255',
            'linkedin_url' => 'nullable|string|max:255',
            'status' => 'required|string|max:50',
        ]);

        if ($request->hasFile('photo')) {
            $validated['photo'] = $request->file('photo')->store('members', 'public');
        }

        OrganizationMember::create($validated);
        
        Inertia::flash('toast', ['type' => 'success', 'message' => 'Member created successfully.']);
        return to_route('members.index');
    }

    public function edit(OrganizationMember $member): Response
    {
        return Inertia::render('admin/members/form', [
            'member' => $member,
            'divisions' => Division::orderBy('sort_order')->get(),
        ]);
    }

    public function update(Request $request, OrganizationMember $member): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'division_id' => 'nullable|exists:divisions,id',
            'batch' => 'nullable|string|max:255',
            'photo' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'is_visible' => 'boolean',
            'phone' => 'nullable|string|max:255',
            'email' => 'nullable|email|max:255',
            'instagram_url' => 'nullable|string|max:255',
            'linkedin_url' => 'nullable|string|max:255',
            'status' => 'required|string|max:50',
            'remove_photo' => 'nullable|boolean',
        ]);

        if ($request->hasFile('photo')) {
            if ($member->photo) {
                Storage::disk('public')->delete($member->photo);
            }
            $validated['photo'] = $request->file('photo')->store('members', 'public');
        } elseif ($request->boolean('remove_photo')) {
            if ($member->photo) {
                Storage::disk('public')->delete($member->photo);
            }
            $validated['photo'] = null;
        }

        $member->update($validated);
        
        Inertia::flash('toast', ['type' => 'success', 'message' => 'Member updated successfully.']);
        return to_route('members.index');
    }

    public function destroy(OrganizationMember $member): RedirectResponse
    {
        if ($member->photo) {
            Storage::disk('public')->delete($member->photo);
        }
        $member->delete();
        
        Inertia::flash('toast', ['type' => 'success', 'message' => 'Member deleted successfully.']);
        return to_route('members.index');
    }
}

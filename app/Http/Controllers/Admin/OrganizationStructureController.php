<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\OrganizationMember;
use App\Models\OrganizationStructure;
use App\Models\SiteSetting;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;

class OrganizationStructureController extends Controller
{
    public function index(Request $request): Response
    {
        $periods = OrganizationStructure::select('period')->distinct()->orderBy('period', 'desc')->pluck('period');
        
        $currentYear = now()->year;
        $defaultPeriod = SiteSetting::get('current_period') ?: ($currentYear . '/' . ($currentYear + 1));
        
        // Use the period from query, or the default period, or the first available period
        $activePeriod = $request->query('period', $defaultPeriod);
        
        $structures = OrganizationStructure::with('member.division')
            ->where('period', $activePeriod)
            ->orderBy('sort_order')
            ->get();
            
        $members = OrganizationMember::active()->orderBy('name')->get();

        return Inertia::render('admin/structures/index', [
            'periods' => $periods,
            'activePeriod' => $activePeriod,
            'defaultPeriod' => $defaultPeriod,
            'structures' => $structures,
            'members' => $members,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'period' => ['required', 'string', 'regex:/^\d{4}\/\d{4}$/'],
            'organization_member_id' => 'required|exists:organization_members,id',
            'position' => 'required|string|max:255',
            'sort_order' => 'required|integer|min:0',
        ]);

        OrganizationStructure::create($validated);
        
        Inertia::flash('toast', ['type' => 'success', 'message' => 'Structure item added successfully.']);
        return back();
    }

    public function update(Request $request, OrganizationStructure $structure): RedirectResponse
    {
        $validated = $request->validate([
            'position' => 'required|string|max:255',
            'sort_order' => 'required|integer|min:0',
        ]);

        $structure->update($validated);
        
        Inertia::flash('toast', ['type' => 'success', 'message' => 'Structure item updated successfully.']);
        return back();
    }

    public function destroy(OrganizationStructure $structure): RedirectResponse
    {
        $structure->delete();
        
        Inertia::flash('toast', ['type' => 'success', 'message' => 'Structure item removed successfully.']);
        return back();
    }
    
    public function setDefaultPeriod(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'period' => ['required', 'string', 'regex:/^\d{4}\/\d{4}$/'],
        ]);
        
        SiteSetting::set('current_period', $validated['period'], 'text');
        
        Inertia::flash('toast', ['type' => 'success', 'message' => 'Default period updated successfully.']);
        return back();
    }
}

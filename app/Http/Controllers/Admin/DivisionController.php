<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Division;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;

class DivisionController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/divisions/index', [
            'divisions' => Division::orderBy('sort_order')->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/divisions/form');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'icon' => 'nullable|string|max:255',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'sort_order' => 'required|integer|min:0',
            'is_active' => 'boolean',
        ]);

        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('divisions', 'public');
        }

        Division::create($validated);
        
        Inertia::flash('toast', ['type' => 'success', 'message' => 'Division created successfully.']);
        return to_route('divisions.index');
    }

    public function edit(Division $division): Response
    {
        return Inertia::render('admin/divisions/form', [
            'division' => $division,
        ]);
    }

    public function update(Request $request, Division $division): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'required|string',
            'icon' => 'nullable|string|max:255',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'sort_order' => 'required|integer|min:0',
            'is_active' => 'boolean',
            'remove_image' => 'nullable|boolean',
        ]);

        if ($request->hasFile('image')) {
            if ($division->image) {
                Storage::disk('public')->delete($division->image);
            }
            $validated['image'] = $request->file('image')->store('divisions', 'public');
        } elseif ($request->boolean('remove_image')) {
            if ($division->image) {
                Storage::disk('public')->delete($division->image);
            }
            $validated['image'] = null;
        }

        $division->update($validated);
        
        Inertia::flash('toast', ['type' => 'success', 'message' => 'Division updated successfully.']);
        return to_route('divisions.index');
    }

    public function destroy(Division $division): RedirectResponse
    {
        if ($division->image) {
            Storage::disk('public')->delete($division->image);
        }
        $division->delete();
        
        Inertia::flash('toast', ['type' => 'success', 'message' => 'Division deleted successfully.']);
        return to_route('divisions.index');
    }
}

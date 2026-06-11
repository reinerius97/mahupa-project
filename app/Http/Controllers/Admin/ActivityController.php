<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Activity;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;

class ActivityController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/activities/index', [
            'activities' => Activity::withCount('images')->orderBy('activity_date', 'desc')->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/activities/form');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'activity_date' => 'required|date',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'is_published' => 'boolean',
            'gallery.*' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
        ]);

        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('activities', 'public');
        }

        $activity = Activity::create($validated);
        
        if ($request->hasFile('gallery')) {
            foreach ($request->file('gallery') as $index => $file) {
                $path = $file->store('activities/gallery', 'public');
                $activity->images()->create([
                    'image_path' => $path,
                    'sort_order' => $index,
                ]);
            }
        }
        
        Inertia::flash('toast', ['type' => 'success', 'message' => 'Activity created successfully.']);
        return to_route('activities.index');
    }

    public function edit(Activity $activity): Response
    {
        return Inertia::render('admin/activities/form', [
            'activity' => $activity->load('images'),
        ]);
    }

    public function update(Request $request, Activity $activity): RedirectResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'activity_date' => 'required|date',
            'image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'is_published' => 'boolean',
            'gallery.*' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'removed_images' => 'nullable|array',
            'removed_images.*' => 'integer|exists:activity_images,id',
            'remove_image' => 'nullable|boolean',
        ]);

        if ($request->hasFile('image')) {
            if ($activity->image) {
                Storage::disk('public')->delete($activity->image);
            }
            $validated['image'] = $request->file('image')->store('activities', 'public');
        } elseif ($request->boolean('remove_image')) {
            if ($activity->image) {
                Storage::disk('public')->delete($activity->image);
            }
            $validated['image'] = null;
        }

        $activity->update($validated);
        
        if (!empty($validated['removed_images'])) {
            $imagesToRemove = $activity->images()->whereIn('id', $validated['removed_images'])->get();
            foreach ($imagesToRemove as $image) {
                Storage::disk('public')->delete($image->image_path);
                $image->delete();
            }
        }
        
        if ($request->hasFile('gallery')) {
            $maxSortOrder = $activity->images()->max('sort_order') ?? -1;
            foreach ($request->file('gallery') as $index => $file) {
                $path = $file->store('activities/gallery', 'public');
                $activity->images()->create([
                    'image_path' => $path,
                    'sort_order' => $maxSortOrder + $index + 1,
                ]);
            }
        }
        
        Inertia::flash('toast', ['type' => 'success', 'message' => 'Activity updated successfully.']);
        return to_route('activities.index');
    }

    public function destroy(Activity $activity): RedirectResponse
    {
        if ($activity->image) {
            Storage::disk('public')->delete($activity->image);
        }
        foreach ($activity->images as $image) {
             Storage::disk('public')->delete($image->image_path);
        }
        $activity->delete();
        
        Inertia::flash('toast', ['type' => 'success', 'message' => 'Activity deleted successfully.']);
        return to_route('activities.index');
    }
}

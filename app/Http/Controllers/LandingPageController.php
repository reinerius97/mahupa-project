<?php

namespace App\Http\Controllers;

use App\Models\Activity;
use App\Models\Division;
use App\Models\Event;
use App\Models\OrganizationMember;
use App\Models\OrganizationStructure;
use App\Models\SiteSetting;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class LandingPageController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $currentYear = now()->year;
        $defaultPeriod = SiteSetting::get('current_period') ?: ($currentYear . '/' . ($currentYear + 1));
        $currentPeriod = $request->query('period', $defaultPeriod);
        
        $availablePeriods = OrganizationStructure::select('period')
            ->distinct()
            ->orderBy('period', 'desc')
            ->pluck('period');
            
        // Make sure the default/current period is in the list even if no members exist yet
        if (!$availablePeriods->contains($currentPeriod)) {
            $availablePeriods->prepend($currentPeriod);
        }
        
        return Inertia::render('home', [
            'settings' => SiteSetting::getAll(),
            'availablePeriods' => $availablePeriods,
            'divisions' => Division::active()->orderBy('sort_order')->get(),
            'structures' => OrganizationStructure::with(['member' => function($query) {
                $query->active();
            }, 'member.division'])
                ->where('period', $currentPeriod)
                ->orderBy('sort_order')
                ->get()
                ->filter(function ($structure) {
                    return $structure->member !== null; // Only keep if member is active
                })->values(),
            'events' => Event::published()->upcoming()->take(6)->get(),
            'activities' => Activity::published()
                ->with('images')
                ->orderBy('activity_date', 'desc')
                ->take(6)
                ->get(),
            'currentPeriod' => $currentPeriod,
        ]);
    }

    public function showActivity(Activity $activity): Response
    {
        if (!$activity->is_published) {
            abort(404);
        }

        $activity->load('images');

        return Inertia::render('activity-detail', [
            'activity' => $activity,
            'settings' => SiteSetting::getAll(),
        ]);
    }

    public function showDivision(Division $division): Response
    {
        $currentYear = now()->year;
        $currentPeriod = SiteSetting::get('current_period') ?: ($currentYear . '/' . ($currentYear + 1));

        return Inertia::render('division-detail', [
            'division' => $division,
            'structures' => OrganizationStructure::with(['member' => function($query) use ($division) {
                $query->where('division_id', $division->id)->active();
            }])
                ->where('period', $currentPeriod)
                ->orderBy('sort_order')
                ->get()
                ->filter(function ($structure) {
                    return $structure->member !== null;
                })->values(),
            'settings' => SiteSetting::getAll(),
        ]);
    }

    public function showMember(OrganizationMember $member): Response
    {
        $member->load(['division', 'structures' => function ($query) {
            $query->orderBy('period', 'desc');
        }]);
        
        return Inertia::render('member-detail', [
            'member' => $member,
            'settings' => SiteSetting::getAll(),
        ]);
    }

    public function showEvent(Event $event): Response
    {
        if (!$event->is_published) {
            abort(404);
        }

        return Inertia::render('event-detail', [
            'event' => $event,
            'settings' => SiteSetting::getAll(),
        ]);
    }
}

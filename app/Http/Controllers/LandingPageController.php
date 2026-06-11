<?php

namespace App\Http\Controllers;

use App\Models\Activity;
use App\Models\Division;
use App\Models\Event;
use App\Models\OrganizationMember;
use App\Models\SiteSetting;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class LandingPageController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $currentYear = now()->year;
        $currentPeriod = SiteSetting::get('current_period') ?: ($currentYear . '/' . ($currentYear + 1));
        
        return Inertia::render('home', [
            'settings' => SiteSetting::getAll(),
            'divisions' => Division::active()->orderBy('sort_order')->get(),
            'members' => OrganizationMember::with('division')
                ->active()
                ->forPeriod($currentPeriod)
                ->orderBy('sort_order')
                ->get(),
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
            'members' => OrganizationMember::with('division')
                ->where('division_id', $division->id)
                ->active()
                ->forPeriod($currentPeriod)
                ->orderBy('sort_order')
                ->get(),
            'settings' => SiteSetting::getAll(),
        ]);
    }

    public function showMember(OrganizationMember $member): Response
    {
        $member->load('division');
        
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

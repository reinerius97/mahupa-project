<?php

use App\Http\Controllers\Admin\ActivityController;
use App\Http\Controllers\Admin\DivisionController;
use App\Http\Controllers\Admin\EventController;
use App\Http\Controllers\Admin\OrganizationMemberController;
use App\Http\Controllers\Admin\OrganizationStructureController;
use App\Http\Controllers\Admin\SiteSettingController;
use App\Http\Controllers\LandingPageController;
use Illuminate\Support\Facades\Route;

Route::get('/', LandingPageController::class)->name('welcome');
Route::get('/activities/{activity}', [LandingPageController::class, 'showActivity'])->name('activities.show');
Route::get('/divisions/{division}', [LandingPageController::class, 'showDivision'])->name('divisions.show');
Route::get('/members/{member}', [LandingPageController::class, 'showMember'])->name('members.show');
Route::get('/events/{event}', [LandingPageController::class, 'showEvent'])->name('events.show');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    // CMS Routes
    Route::resource('dashboard/divisions', DivisionController::class)->except(['show']);
    Route::resource('dashboard/members', OrganizationMemberController::class)->except(['show']);
    
    Route::resource('dashboard/structures', OrganizationStructureController::class)->except(['show', 'create', 'edit']);
    Route::post('dashboard/structures/default-period', [OrganizationStructureController::class, 'setDefaultPeriod'])->name('structures.default-period');
    
    Route::resource('dashboard/events', EventController::class)->except(['show']);
    Route::resource('dashboard/users', \App\Http\Controllers\Admin\UserController::class)->except(['show']);
    Route::resource('dashboard/activities', ActivityController::class)->except(['show']);
    Route::get('dashboard/site-settings', [SiteSettingController::class, 'index'])->name('site-settings.index');
    Route::put('dashboard/site-settings', [SiteSettingController::class, 'update'])->name('site-settings.update');
    
    Route::inertia('dashboard/developer-notes', 'admin/developer-notes')->name('developer-notes');
});

require __DIR__.'/settings.php';

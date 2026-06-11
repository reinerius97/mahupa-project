<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;

class SiteSettingController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/site-settings/index', [
            'settings' => SiteSetting::all(),
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $allSettings = $request->except(['_method', '_token']);

        foreach ($allSettings as $key => $value) {
            if ($key === 'remove_hero_image' && $value) {
                $setting = SiteSetting::where('key', 'hero_image')->first();
                if ($setting && $setting->value) {
                    Storage::disk('public')->delete($setting->value);
                    SiteSetting::set('hero_image', null, 'image');
                }
                continue;
            }

            if ($request->hasFile($key)) {
                $setting = SiteSetting::where('key', $key)->first();
                if ($setting && $setting->value) {
                     Storage::disk('public')->delete($setting->value);
                }
                $path = $request->file($key)->store('settings', 'public');
                SiteSetting::set($key, $path, 'image');
            } elseif (is_string($value) || is_null($value)) {
                $setting = SiteSetting::where('key', $key)->first();
                $type = $setting ? $setting->type : 'text'; // Fallback type
                SiteSetting::set($key, $value, $type);
            }
        }

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Site settings updated successfully.']);
        return to_route('site-settings.index');
    }
}

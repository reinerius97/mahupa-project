<?php

namespace Database\Seeders;

use App\Models\SiteSetting;
use Illuminate\Database\Seeder;

class SiteSettingSeeder extends Seeder
{
    public function run(): void
    {
        $settings = [
            ['key' => 'hero_title', 'value' => 'MAHUPA', 'type' => 'text'],
            ['key' => 'hero_tagline', 'value' => 'Mahasiswa Hukum Pencinta Alam — Universitas Tarumanagara', 'type' => 'text'],
            ['key' => 'hero_image', 'value' => null, 'type' => 'image'],
            ['key' => 'about_text', 'value' => 'MAHUPA (Mahasiswa Hukum Pencinta Alam) is a nature-loving student organization from the Faculty of Law, Tarumanagara University. We are dedicated to exploring the great outdoors, building character through adventure, and fostering environmental awareness among law students.', 'type' => 'textarea'],
            ['key' => 'mission', 'value' => 'To cultivate a spirit of adventure, environmental stewardship, and brotherhood among law students through outdoor activities and nature conservation.', 'type' => 'textarea'],
            ['key' => 'vision', 'value' => 'To be the leading nature-loving student organization that produces environmentally conscious legal professionals.', 'type' => 'textarea'],
            ['key' => 'contact_email', 'value' => 'mahupa@untar.ac.id', 'type' => 'text'],
            ['key' => 'contact_phone', 'value' => '', 'type' => 'text'],
            ['key' => 'contact_address', 'value' => 'Fakultas Hukum, Universitas Tarumanagara, Jakarta', 'type' => 'textarea'],
            ['key' => 'instagram_url', 'value' => '', 'type' => 'text'],
            ['key' => 'youtube_url', 'value' => '', 'type' => 'text'],
            ['key' => 'tiktok_url', 'value' => '', 'type' => 'text'],
        ];

        foreach ($settings as $setting) {
            SiteSetting::updateOrCreate(
                ['key' => $setting['key']],
                ['value' => $setting['value'], 'type' => $setting['type']]
            );
        }
    }
}

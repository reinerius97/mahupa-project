import { Head } from '@inertiajs/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpen } from 'lucide-react';

export default function DeveloperNotes() {
    return (
        <div className="flex flex-col gap-4 p-4 max-w-4xl mx-auto w-full">
            <Head title="Developer Notes" />
            
            <div className="flex items-center gap-4 mb-2">
                <div className="p-3 bg-primary/10 text-primary rounded-lg">
                    <BookOpen className="h-6 w-6" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Developer Notes</h1>
                    <p className="text-muted-foreground">
                        Dokumentasi internal dan catatan penting untuk pengelolaan sistem CMS MAHUPA.
                    </p>
                </div>
            </div>
            <Card className="border-t-4 border-t-primary">
                <CardHeader>
                    <CardTitle>CATATAN PENTING DIBACA INI BUAT BPH YG MEGANG INI WEBSITE</CardTitle>
                    <CardDescription>BACA YANG BENER</CardDescription>
                </CardHeader>

                <CardContent className="prose prose-sm dark:prose-invert max-w-none">
                   <h3>Panduan Startup</h3>
                    <div className="mb-2" />
                    <ul>
                        <li>Pertama kali lu orang run ini aplikasi itu authenticationnya masih bawaan. 
                            Jadi email dan password defaultnya itu admin@mahupa.com dan password. <strong>INI JANGAN LUPA
                            LU ORANG GANTI PASSWORDNYA SETELAH LOGIN PERTAMA KALI.</strong>
                        </li>

                        <div className="mb-2" />
                        
                        <li>Cara ganti passwordnya itu di sidebar lu buka profil adminnya trus ada submenu security. Ganti passwordnya disitu.</li>
                        <strong>TWO FACTOR AUTHENTICATION SAMA PASSKEY GAUSAH DI OTAK-ATIK ITU GAADA DUIT MAU JALANIN FITURNYA, ITU BUAT
                                KALO MISALNYA ADA DEVELOPER BERIKUTNYA MAU JALANIN ITU FITUR BISA, CMN BUAT SKRG GAUSAH DIOTAK-ATIK.
                        </strong>

                        <div className="mb-2" />
                        <li>Authentication yang udah lu ganti itu jangan lupa pls soalnya gabisa di recover, jadi ribet bgt kalo lu lupa.</li>
                        <div className="mb-2" />
                        <li>Akun admin cuman ada 1 dan orang ga bisa bikin sendiri, jadi kalau mau nambahin user itu harus admin yang nambahin.
                            Ada menu namanya Pengguna CMS, disitu lu buat user baru pake email password suka suka. Email nya juga ga nyambung sama email beneran.
                            Jadi itu istilahnya cmn kayak username buat login doang, ga musti email beneran.
                        </li>
                        <hr className="my-6" />
                        <li><strong></strong></li>
        

                    </ul>
                </CardContent>
            </Card>

            <Card className="border-t-4 border-t-primary">
                <CardHeader>
                    <CardTitle>Catatan Rilis (Release Notes)</CardTitle>
                    <CardDescription>Pembaruan terbaru pada sistem website MAHUPA</CardDescription>
                </CardHeader>
                <CardContent className="prose prose-sm dark:prose-invert max-w-none">
                    <h3>Versi 1.0.0 - (Mei 2026)</h3>
                    <ul>
                        <li><strong>Peluncuran Awal:</strong> Landing page publik dan Sistem Manajemen Konten (CMS) kustom.</li>
                        <li><strong>Modul Divisi:</strong> Menampilkan deskripsi divisi dan profil anggota di dalamnya.</li>
                        <li><strong>Modul Anggota:</strong> Mendukung pengurus inti dan anggota divisi, lengkap dengan informasi kontak (Telepon, Email, Instagram, LinkedIn).</li>
                        <li><strong>Modul Acara:</strong> Agenda kegiatan mendatang.</li>
                        <li><strong>Modul Aktivitas:</strong> Galeri dan log kegiatan yang sudah berjalan.</li>
                        <li><strong>Pengaturan Situs:</strong> Mengatur teks dinamis di beranda tanpa perlu menyentuh kode.</li>
                    </ul>

                    <hr className="my-6" />

                    <h3>Panduan Penggunaan Umum</h3>
                    <ul>
                        <li><strong>Gambar/Foto:</strong> Disarankan menggunakan gambar dengan rasio 1:1 (persegi) untuk profil anggota agar tidak terpotong. Untuk cover divisi/acara, gunakan rasio landscape (misal 16:9). Ukuran maksimal file adalah 2MB.</li>
                        <li><strong>Urutan (Sort Order):</strong> Anda dapat mengatur urutan kemunculan divisi, anggota, atau foto galeri dengan mengubah angka 'Sort Order'. Angka yang lebih kecil akan muncul lebih awal (urutan 0 muncul pertama).</li>
                        <li><strong>Status Aktif:</strong> Centang 'Active' agar anggota atau divisi muncul di website publik. Hapus centang jika ingin menyembunyikannya sementara tanpa menghapus datanya.</li>
                    </ul>

                    <hr className="my-6" />

                    <h3>Informasi Teknis (Untuk Developer)</h3>
                    <ul>
                        <li><strong>Stack:</strong> Laravel 13, React, Inertia.js, Tailwind CSS.</li>
                        <li><strong>Database:</strong> MySQL. Semua migrasi menggunakan penamaan standar. Tabel `site_settings` menggunakan model *Key-Value* untuk fleksibilitas.</li>
                        <li><strong>Asset:</strong> Seluruh foto diunggah ke *disk* `public`. Pastikan untuk menjalankan `php artisan storage:link` di server *production* agar foto dapat diakses oleh publik.</li>
                        <li><strong>Halaman Publik vs CMS:</strong> Halaman publik berjalan tanpa *layout* Dasbor. Akses CMS mewajibkan autentikasi.</li>
                    </ul>

                    <div className="mt-8 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700/50 rounded-lg text-yellow-800 dark:text-yellow-200 text-sm">
                        <strong>Catatan Hardcode:</strong> Halaman ini bersifat statis. Jika Anda ingin menambah atau mengubah isi dari halaman catatan ini, Anda perlu mengedit file `resources/js/pages/admin/developer-notes.tsx` secara langsung melalui *source code*.
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

DeveloperNotes.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Developer Notes', href: '/dashboard/developer-notes' },
    ],
};

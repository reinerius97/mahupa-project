import { useState, useEffect } from 'react';
import { Head, router } from '@inertiajs/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { BookOpen, Check } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

export default function DeveloperNotes() {
    const [hasRead, setHasRead] = useState(false);

    useEffect(() => {
        const status = localStorage.getItem('hasReadDevNotes');
        if (status === 'true') {
            setHasRead(true);
        }
    }, []);

    const handleCheck = (checked: boolean) => {
        setHasRead(checked);
        if (checked) {
            localStorage.setItem('hasReadDevNotes', 'true');
        } else {
            localStorage.removeItem('hasReadDevNotes');
        }
    };

    return (
        <div className="flex flex-col gap-4 p-4">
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
                    <CardTitle>CATATAN PENTING UNTUK STARTUP & SECURITY</CardTitle>
                    <CardDescription>BPH BACA YANG BENER PENTING INI</CardDescription>
                </CardHeader>

                <CardContent className="prose prose-sm dark:prose-invert max-w-none">
                   
                    <div className="mb-2" />
                    <ul>
                        <li>Pertama kali lu orang run ini aplikasi itu authenticationnya masih bawaan. 
                            Jadi email dan password defaultnya itu admin@mahupa.com dan password. <strong>INI JANGAN LUPA
                            LU ORANG GANTI PASSWORDNYA SETELAH LOGIN PERTAMA KALI.</strong>
                        </li>
                        <li>Cara ganti passwordnya itu di sidebar lu buka profil adminnya trus ada submenu security. Ganti passwordnya disitu.</li>
                        <hr className="my-6" />

                        <strong>TWO FACTOR AUTHENTICATION SAMA PASSKEY GAUSAH DI OTAK-ATIK ITU HARUS MINTA API KEY NYA GOOGLE JADI GA JALAN ITU FITUR, ITU BUAT
                                KALO MISALNYA ADA DEVELOPER BERIKUTNYA MAU JALANIN ITU FITUR BISA, CMN BUAT SKRG GAUSAH DIOTAK-ATIK.
                        </strong>
                        <hr className="my-6" />

                        <div className="mb-2" />
                        <strong>Authentication Information (Email & Password) yang udah lu ganti itu jangan lupa pls soalnya gabisa di recover, jadi ribet bgt kalo lu lupa.</strong>
                        <hr className="my-6" />

                        <div className="mb-2" />
                        <li>Pembuatan akun CMS itu gak bisa register sendiri, jadi emang kalau mau buat akun baru itu harus dibuat oleh Admin yang udah ada.
                            Buatnya itu ada di menu Pengguna CMS di sidebar. <strong>TOLONG JANGAN ASAL DELETE DELETE USER COBA DIPIKIR LU BAIK-BAIK SEBELUM DELETE USER. </strong>
                            Email dari user itu ga harus email beneran, jadi lu mau asal juga bisa asal formatnya ada @ dan .com gitu.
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
                        <strong>Catatan Hardcode:</strong> Halaman ini bersifat statis.
                    </div>
                </CardContent>
            </Card>

            <Card className={hasRead ? "border-green-500 bg-green-50 dark:bg-green-900/20" : "border-amber-500 bg-amber-50 dark:bg-amber-900/20"}>
                <CardContent className="p-6 flex items-start gap-4">
                    <Checkbox 
                        id="read-notes" 
                        checked={hasRead}
                        onCheckedChange={handleCheck}
                        className="mt-1"
                    />
                    <div className="grid gap-1.5 leading-none">
                        <Label 
                            htmlFor="read-notes" 
                            className="text-base font-semibold cursor-pointer"
                        >
                            Saya telah membaca dan memahami seluruh Catatan Pengembang ini.
                        </Label>
                        <p className="text-sm text-muted-foreground">
                            Dengan mencentang kotak ini, kotak peringatan (banner) Developer Notes di halaman Dasbor akan dihilangkan.
                        </p>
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

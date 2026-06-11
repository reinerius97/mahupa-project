<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // First create the new structures table
        Schema::create('organization_structures', function (Blueprint $table) {
            $table->id();
            $table->string('period'); // e.g., "2025/2026"
            $table->foreignId('organization_member_id')->constrained()->cascadeOnDelete();
            $table->string('position');
            $table->integer('sort_order')->default(0);
            $table->timestamps();
        });

        // If we want to migrate existing data, we could do it here
        // But for simplicity, we will just alter the table assuming data loss is ok or we handle it in code

        Schema::table('organization_members', function (Blueprint $table) {
            // Drop old columns
            $table->dropColumn('position');
            $table->dropColumn('period');
            $table->dropColumn('sort_order');
            
            // Rename is_active
            $table->renameColumn('is_active', 'is_visible');
            
            // Add new columns
            $table->string('batch')->nullable()->after('division_id');
            $table->string('status')->default('Aktif')->after('linkedin_url');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('organization_members', function (Blueprint $table) {
            $table->dropColumn('batch');
            $table->dropColumn('status');
            $table->renameColumn('is_visible', 'is_active');
            
            $table->string('position')->nullable();
            $table->string('period')->nullable();
            $table->integer('sort_order')->default(0);
        });

        Schema::dropIfExists('organization_structures');
    }
};

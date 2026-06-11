<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class OrganizationMember extends Model
{
    protected $fillable = [
        'name',
        'division_id',
        'batch',
        'photo',
        'is_visible',
        'phone',
        'email',
        'instagram_url',
        'linkedin_url',
        'status',
    ];

    protected $casts = [
        'is_visible' => 'boolean',
    ];

    public function division(): BelongsTo
    {
        return $this->belongsTo(Division::class);
    }

    public function scopeActive(Builder $query): Builder
    {
        return $query->where('is_visible', true);
    }

    public function structures()
    {
        return $this->hasMany(OrganizationStructure::class);
    }


}

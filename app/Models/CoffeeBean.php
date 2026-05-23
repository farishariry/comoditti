<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CoffeeBean extends Model
{
    protected $fillable = [
        'name',
        'origin',
        'variety',
        'description',
        'price',
        'image',
        'is_active',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'is_active' => 'boolean',
    ];
}
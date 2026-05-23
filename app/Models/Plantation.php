<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Plantation extends Model
{
    protected $fillable = ['name', 'location', 'description', 'image'];
}
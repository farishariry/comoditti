<?php

use App\Http\Controllers\CoffeeBeanController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProgramController;
use App\Http\Controllers\PartnerController;
use App\Http\Controllers\PlantationController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
        return Inertia::render('Home', [
            'programs' => \App\Models\Program::orderBy('order')->get(),
            'partners' => \App\Models\Partner::all(),
        ]);
    });

Route::get('/products', [CoffeeBeanController::class, 'index'])->name('products');

Route::get('/contact', function () {
    return Inertia::render('Contact');
})->name('contact');

Route::get('/calculator', function () {
    $beans = \App\Models\CoffeeBean::where('is_active', true)->get();
    return Inertia::render('Calculator', ['beans' => $beans]);
})->name('calculator');

require __DIR__.'/auth.php';

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::middleware(['auth', 'role:admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', function () {
        $stats = [
            'beans'       => \App\Models\CoffeeBean::count(),
            'users'       => \App\Models\User::count(),
            'programs'    => \App\Models\Program::count(),
            'partners'    => \App\Models\Partner::count(),
            'plantations' => \App\Models\Plantation::count(),
        ];
        return Inertia::render('Admin/Dashboard', ['stats' => $stats]);
    })->name('dashboard');

    Route::get('/beans', [CoffeeBeanController::class, 'adminIndex'])->name('beans.index');
    Route::post('/beans', [CoffeeBeanController::class, 'store'])->name('beans.store');
    Route::put('/beans/{coffeeBean}', [CoffeeBeanController::class, 'update'])->name('beans.update');
    Route::delete('/beans/{coffeeBean}', [CoffeeBeanController::class, 'destroy'])->name('beans.destroy');

    Route::get('/programs', [ProgramController::class, 'index'])->name('programs.index');
    Route::post('/programs', [ProgramController::class, 'store'])->name('programs.store');
    Route::put('/programs/{program}', [ProgramController::class, 'update'])->name('programs.update');
    Route::delete('/programs/{program}', [ProgramController::class, 'destroy'])->name('programs.destroy');

    Route::get('/partners', [PartnerController::class, 'index'])->name('partners.index');
    Route::post('/partners', [PartnerController::class, 'store'])->name('partners.store');
    Route::put('/partners/{partner}', [PartnerController::class, 'update'])->name('partners.update');
    Route::delete('/partners/{partner}', [PartnerController::class, 'destroy'])->name('partners.destroy');

    Route::get('/plantations', [PlantationController::class, 'index'])->name('plantations.index');
    Route::post('/plantations', [PlantationController::class, 'store'])->name('plantations.store');
    Route::put('/plantations/{plantation}', [PlantationController::class, 'update'])->name('plantations.update');
    Route::delete('/plantations/{plantation}', [PlantationController::class, 'destroy'])->name('plantations.destroy');
});
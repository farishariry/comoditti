<?php

namespace App\Http\Controllers;

use App\Models\Plantation;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PlantationController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Plantations/Index', [
            'plantations' => Plantation::all()
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'        => 'required|string|max:255',
            'location'    => 'required|string|max:255',
            'description' => 'required|string',
            'image'       => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('plantations', 'public');
        }

        Plantation::create($validated);
        return redirect()->route('admin.plantations.index')->with('success', 'Plantation added.');
    }

    public function update(Request $request, Plantation $plantation)
    {
        $validated = $request->validate([
            'name'        => 'required|string|max:255',
            'location'    => 'required|string|max:255',
            'description' => 'required|string',
            'image'       => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('plantations', 'public');
        }

        $plantation->update($validated);
        return redirect()->route('admin.plantations.index')->with('success', 'Plantation updated.');
    }

    public function destroy(Plantation $plantation)
    {
        $plantation->delete();
        return redirect()->route('admin.plantations.index')->with('success', 'Plantation deleted.');
    }
}
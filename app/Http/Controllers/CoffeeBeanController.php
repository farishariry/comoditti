<?php

namespace App\Http\Controllers;

use App\Models\CoffeeBean;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CoffeeBeanController extends Controller
{
    public function index()
    {
        $beans = CoffeeBean::where('is_active', true)->get();
        return Inertia::render('Products', ['beans' => $beans]);
    }

    public function adminIndex()
    {
        $beans = CoffeeBean::all();
        return Inertia::render('Admin/Beans/Index', ['beans' => $beans]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'        => 'required|string|max:255',
            'origin'      => 'required|string|max:255',
            'variety'     => 'required|string|max:255',
            'description' => 'required|string',
            'price'       => 'required|numeric|min:0',
            'image'       => 'nullable|image|max:2048',
            'is_active'   => 'boolean',
        ]);

        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('beans', 'public');
        }

        CoffeeBean::create($validated);
        return redirect()->route('admin.beans.index')->with('success', 'Bean added.');
    }

    public function update(Request $request, CoffeeBean $coffeeBean)
    {
        $validated = $request->validate([
            'name'        => 'required|string|max:255',
            'origin'      => 'required|string|max:255',
            'variety'     => 'required|string|max:255',
            'description' => 'required|string',
            'price'       => 'required|numeric|min:0',
            'image'       => 'nullable|image|max:2048',
            'is_active'   => 'boolean',
        ]);

        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('beans', 'public');
        }

        $coffeeBean->update($validated);
        return redirect()->route('admin.beans.index')->with('success', 'Bean updated.');
    }

    public function destroy(CoffeeBean $coffeeBean)
    {
        $coffeeBean->delete();
        return redirect()->route('admin.beans.index')->with('success', 'Bean deleted.');
    }
}
<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function index()
    {
        return Inertia::render('Products', [
            'products' => Product::all()
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|min:2',
            'description' => 'required',
            'price' => 'required|numeric|min:0',
        ]);

        Product::create($request->only('name', 'description', 'price'));

        return redirect()->back();
    }
}
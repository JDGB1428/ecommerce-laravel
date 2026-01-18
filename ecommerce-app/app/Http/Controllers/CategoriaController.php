<?php

namespace App\Http\Controllers;

use App\Http\Resources\CategoriaCollection;
use App\Models\Categoria;
use Database\Seeders\CategoriaSeeder;
use Illuminate\Http\Request;

class CategoriaController extends Controller
{
    public function index(){
        //Esta es una forma de crear api
        //return response()->json(['categorias' => Categoria::all()]);

        return new CategoriaCollection(Categoria::all());
    }
}

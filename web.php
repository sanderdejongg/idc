<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

// fallback route excluding api prefix
Route::get('/{catch?}', function () {
    return view('app');
})
    ->where('catch', '^(?!api|system|broadcasting).*$');

<?php

use App\Http\Controllers\Api\OpsHealthController;
use App\Http\Controllers\Api\V1\FaqController;
use App\Http\Controllers\Api\V1\LeadController;
use App\Http\Controllers\Api\V1\PortfolioItemController;
use App\Http\Controllers\Api\V1\ServiceOfferingController;
use App\Http\Controllers\Api\V1\SiteSettingController;
use Illuminate\Support\Facades\Route;

Route::get('/_webisko-health', [OpsHealthController::class, 'show'])
    ->middleware(['throttle:30,1', 'ops.auth:health'])
    ->name('api.ops.health');

Route::prefix('v1')->group(function (): void {
    Route::post('/leads', [LeadController::class, 'store'])->middleware('throttle:15,1');
    Route::get('/site-settings', SiteSettingController::class);
    Route::get('/faqs', FaqController::class);
    Route::get('/service-offerings', ServiceOfferingController::class);
    Route::get('/portfolio-items', PortfolioItemController::class);
});

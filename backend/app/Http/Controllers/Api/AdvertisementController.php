<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\Request;
use App\Models\Advertisement;
use Illuminate\Support\Facades\Storage;
use App\Http\Controllers\Controller;

class AdvertisementController extends Controller
{
    public function index()
    {
        $advertisements = Advertisement::orderBy('created_at', 'desc')->get();
        return response()->json([
            'success' => true,
            'data' => [
                'advertisements' => $advertisements
            ]
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title_ar' => 'required|string|max:255',
            'title_en' => 'required|string|max:255',
            'description_ar' => 'nullable|string',
            'description_en' => 'nullable|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            'link' => 'nullable|url',
            'position' => 'required|in:home_hero,home_sidebar,products_banner,footer_banner',
            'is_active' => 'nullable',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
        ]);

        $isActive = $request->input('is_active') === '1' || $request->input('is_active') === 1 || $request->input('is_active') === true;

        $data = [
            'title_ar' => $validated['title_ar'],
            'title_en' => $validated['title_en'],
            'description_ar' => $validated['description_ar'] ?? null,
            'description_en' => $validated['description_en'] ?? null,
            'link' => $validated['link'] ?? null,
            'position' => $validated['position'],
            'is_active' => $isActive,
            'start_date' => $validated['start_date'] ?? null,
            'end_date' => $validated['end_date'] ?? null,
        ];

        if ($request->hasFile('image')) {
            $image = $request->file('image');
            $imageName = time() . '_' . $image->getClientOriginalName();
            $image->move(public_path('images/advertisements'), $imageName);
            $data['image_url'] = 'images/advertisements/' . $imageName;
        }

        $advertisement = Advertisement::create($data);

        return response()->json([
            'success' => true,
            'message' => 'Advertisement created successfully',
            'data' => [
                'advertisement' => $advertisement
            ]
        ], 201);
    }

    public function show($id)
    {
        $advertisement = Advertisement::findOrFail($id);
        return response()->json([
            'success' => true,
            'data' => [
                'advertisement' => $advertisement
            ]
        ]);
    }

    public function update(Request $request, $id)
    {
        $advertisement = Advertisement::findOrFail($id);

        $validated = $request->validate([
            'title_ar' => 'required|string|max:255',
            'title_en' => 'required|string|max:255',
            'description_ar' => 'nullable|string',
            'description_en' => 'nullable|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            'link' => 'nullable|url',
            'position' => 'required|in:home_hero,home_sidebar,products_banner,footer_banner',
            'is_active' => 'nullable',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date|after_or_equal:start_date',
        ]);

        $isActive = $request->input('is_active') === '1' || $request->input('is_active') === 1 || $request->input('is_active') === true;

        $data = [
            'title_ar' => $validated['title_ar'],
            'title_en' => $validated['title_en'],
            'description_ar' => $validated['description_ar'] ?? null,
            'description_en' => $validated['description_en'] ?? null,
            'link' => $validated['link'] ?? null,
            'position' => $validated['position'],
            'is_active' => $isActive,
            'start_date' => $validated['start_date'] ?? null,
            'end_date' => $validated['end_date'] ?? null,
        ];

        if ($request->hasFile('image')) {
            // Delete old image if exists
            if ($advertisement->image_url && file_exists(public_path($advertisement->image_url))) {
                unlink(public_path($advertisement->image_url));
            }
            
            $image = $request->file('image');
            $imageName = time() . '_' . $image->getClientOriginalName();
            $image->move(public_path('images/advertisements'), $imageName);
            $data['image_url'] = 'images/advertisements/' . $imageName;
        }

        $advertisement->update($data);

        return response()->json([
            'success' => true,
            'message' => 'Advertisement updated successfully',
            'data' => [
                'advertisement' => $advertisement
            ]
        ]);
    }

    public function destroy($id)
    {
        $advertisement = Advertisement::findOrFail($id);

        // Delete image if exists
        if ($advertisement->image_url && file_exists(public_path($advertisement->image_url))) {
            unlink(public_path($advertisement->image_url));
        }

        $advertisement->delete();

        return response()->json([
            'success' => true,
            'message' => 'Advertisement deleted successfully'
        ]);
    }

    public function getActiveAdvertisements()
    {
        $advertisements = Advertisement::where('is_active', true)
            ->where(function($query) {
                $query->whereNull('start_date')
                    ->orWhere('start_date', '<=', now());
            })
            ->where(function($query) {
                $query->whereNull('end_date')
                    ->orWhere('end_date', '>=', now());
            })
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'advertisements' => $advertisements
            ]
        ]);
    }
}

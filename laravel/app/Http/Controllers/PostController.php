<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Post;

class PostController extends Controller
{
    public function index()
    {
        $posts = Post::with('user:id,name')
            ->latest()
            ->paginate(5);

        return response()->json($posts, 200);
    }
    public function show($id)
    {
        $post = Post::with('user:id,name')->findOrFail($id);

        return response()->json($post, 200);
    }
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
        ]);

        $post = $request->user()->posts()->create($validated);

        return response()->json([
            'message' => 'Post berhasil dibuat',
            'post' => $post
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $post = Post::findOrFail($id);

        if ($post->user_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Tidak memiliki izin'
            ], 403);
        }

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
        ]);

        $post->update($validated);

        return response()->json([
            'message' => 'Post berhasil diperbarui',
            'post' => $post
        ], 200);
    }

    public function destroy(Request $request, $id)
    {
        $post = Post::findOrFail($id);

        if ($post->user_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Tidak memiliki izin'
            ], 403);
        }

        $post->delete();

        return response()->json([
            'message' => 'Post berhasil dihapus'
        ], 200);
    }

}

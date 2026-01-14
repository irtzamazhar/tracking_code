<?php

namespace App\Http\Requests\Settings;

use Illuminate\Foundation\Http\FormRequest;

class TrackingCodeRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'script' => [
                'required',
                'string',
                // Users should paste script WITHOUT <script> tags.
                'not_regex:/<\s*\/?\s*script\b/i',
            ],
            'is_active' => ['sometimes', 'boolean'],
        ];
    }
}


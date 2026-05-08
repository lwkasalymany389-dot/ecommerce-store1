<?php

return [
    'default_filesystem' => 'public',
    'path_generator' => null,
    'url_generator' => null,
    'image_generator' => null,
    'conversions' => [
        'thumb' => [
            'width' => 300,
            'height' => 300,
            'quality' => 80,
        ],
        'medium' => [
            'width' => 600,
            'height' => 600,
            'quality' => 80,
        ],
        'large' => [
            'width' => 1200,
            'height' => 1200,
            'quality' => 80,
        ],
    ],
];

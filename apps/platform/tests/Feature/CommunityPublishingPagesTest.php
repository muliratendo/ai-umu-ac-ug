<?php

namespace Tests\Feature;

use Tests\TestCase;

class CommunityPublishingPagesTest extends TestCase
{
    public function test_leadership_and_events_pages_are_available(): void
    {
        $this->withoutAssets()->get('/leadership')->assertOk();
        $this->withoutAssets()->get('/leadership/president')->assertOk();
        $this->withoutAssets()->get('/leadership/not-a-role')->assertNotFound();
        $this->withoutAssets()->get('/events')->assertOk();

        $this->withoutAssets()
            ->get('/events', ['X-Inertia' => 'true', 'X-Requested-With' => 'XMLHttpRequest'])
            ->assertOk()
            ->assertJsonPath('props.source', 'placeholder');
    }
}

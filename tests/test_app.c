#include "dx_bait_app.h"

#include <assert.h>
#include <limits.h>
#include <stdio.h>

int main(void) {
  dx_app_state_t s;
  dx_app_init(&s);

  assert(s.power_on);
  assert(s.active_line == 0);
  assert(s.volume == 8);
  assert(s.squelch == 3);
  assert(s.brightness == 7);
  assert(s.startup_slot == 0);
  assert(s.mode == DX_MODE_VFO);
  assert(s.page == DX_PAGE_HOME);
  assert(s.selected_game == DX_GAME_PACMAN);

  dx_app_toggle_power(&s);
  assert(!s.power_on);
  dx_app_toggle_power(&s);
  assert(s.power_on);

  assert(dx_app_select_line(&s, 2) && s.active_line == 2);
  assert(!dx_app_select_line(&s, 3) && s.active_line == 2);
  dx_app_step_line(&s, 1);
  assert(s.active_line == 0);
  dx_app_step_line(&s, -1);
  assert(s.active_line == 2);
  dx_app_step_line(&s, 0);
  assert(s.active_line == 2);

  dx_app_adjust_volume(&s, 99);
  assert(s.volume == DXBAIT_VOLUME_MAX);
  dx_app_adjust_volume(&s, -99);
  assert(s.volume == 0);
  dx_app_adjust_squelch(&s, 99);
  assert(s.squelch == DXBAIT_SQUELCH_MAX);
  dx_app_adjust_squelch(&s, -99);
  assert(s.squelch == 0);

  dx_app_adjust_brightness(&s, 99);
  assert(s.brightness == DXBAIT_BRIGHTNESS_MAX);
  dx_app_adjust_brightness(&s, -99);
  assert(s.brightness == DXBAIT_BRIGHTNESS_MIN);
  assert(dx_app_set_startup_slot(&s, 2) && s.startup_slot == 2);
  assert(!dx_app_set_startup_slot(&s, 3) && s.startup_slot == 2);

  assert(dx_app_navigate_page(&s, DX_PAGE_GAMES));
  assert(s.page == DX_PAGE_GAMES);
  assert(!dx_app_navigate_page(&s, DX_PAGE_COUNT));
  assert(s.page == DX_PAGE_GAMES);
  assert(dx_app_select_game(&s, DX_GAME_BREAKOUT));
  assert(s.selected_game == DX_GAME_BREAKOUT);
  assert(!dx_app_select_game(&s, (dx_game_t)DXBAIT_GAME_COUNT));
  assert(s.selected_game == DX_GAME_BREAKOUT);

  dx_app_toggle_mode(&s);
  assert(s.mode == DX_MODE_MEMORY);
  dx_app_toggle_mode(&s);
  assert(s.mode == DX_MODE_VFO);

  dx_app_adjust_sample(&s, 1234);
  assert(s.sample_offset[2] == 1234);
  dx_app_adjust_sample(&s, INT32_MAX);
  assert(s.sample_offset[2] == INT32_MAX);
  dx_app_adjust_sample(&s, 1);
  assert(s.sample_offset[2] == INT32_MAX);
  s.sample_offset[2] = INT32_MIN;
  dx_app_adjust_sample(&s, -1);
  assert(s.sample_offset[2] == INT32_MIN);

  puts("DX-BAIT application-core tests: PASS");
  return 0;
}

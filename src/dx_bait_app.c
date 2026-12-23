#include "dx_bait_app.h"

#include <limits.h>

void dx_app_init(dx_app_state_t *s) {
  if (!s) return;
  s->power_on = true;
  s->active_line = 0;
  s->volume = 8;
  s->squelch = 3;
  s->brightness = 7;
  s->startup_slot = 0;
  s->mode = DX_MODE_VFO;
  s->page = DX_PAGE_HOME;
  s->selected_game = DX_GAME_PACMAN;
  for (uint8_t i = 0; i < DXBAIT_LINES; ++i) s->sample_offset[i] = 0;
}

void dx_app_toggle_power(dx_app_state_t *s) {
  if (s) s->power_on = !s->power_on;
}

bool dx_app_select_line(dx_app_state_t *s, uint8_t line) {
  if (!s || line >= DXBAIT_LINES) return false;
  s->active_line = line;
  return true;
}

void dx_app_step_line(dx_app_state_t *s, int8_t direction) {
  if (!s || direction == 0) return;
  int16_t next = (int16_t)s->active_line + (direction > 0 ? 1 : -1);
  if (next < 0) next = DXBAIT_LINES - 1;
  if (next >= DXBAIT_LINES) next = 0;
  s->active_line = (uint8_t)next;
}

void dx_app_adjust_volume(dx_app_state_t *s, int8_t delta) {
  if (!s) return;
  int16_t v = (int16_t)s->volume + delta;
  if (v < 0) v = 0;
  if (v > DXBAIT_VOLUME_MAX) v = DXBAIT_VOLUME_MAX;
  s->volume = (uint8_t)v;
}

void dx_app_adjust_squelch(dx_app_state_t *s, int8_t delta) {
  if (!s) return;
  int16_t v = (int16_t)s->squelch + delta;
  if (v < 0) v = 0;
  if (v > DXBAIT_SQUELCH_MAX) v = DXBAIT_SQUELCH_MAX;
  s->squelch = (uint8_t)v;
}

void dx_app_adjust_brightness(dx_app_state_t *s, int8_t delta) {
  if (!s) return;
  int16_t value = (int16_t)s->brightness + delta;
  if (value < DXBAIT_BRIGHTNESS_MIN) value = DXBAIT_BRIGHTNESS_MIN;
  if (value > DXBAIT_BRIGHTNESS_MAX) value = DXBAIT_BRIGHTNESS_MAX;
  s->brightness = (uint8_t)value;
}

bool dx_app_set_startup_slot(dx_app_state_t *s, uint8_t slot) {
  if (!s || slot >= DXBAIT_STARTUP_SLOTS) return false;
  s->startup_slot = slot;
  return true;
}

bool dx_app_navigate_page(dx_app_state_t *s, dx_page_t page) {
  if (!s || page < DX_PAGE_HOME || page >= DX_PAGE_COUNT) return false;
  s->page = page;
  return true;
}

bool dx_app_select_game(dx_app_state_t *s, dx_game_t game) {
  if (!s || game < DX_GAME_PACMAN || game >= DXBAIT_GAME_COUNT) return false;
  s->selected_game = game;
  return true;
}

void dx_app_toggle_mode(dx_app_state_t *s) {
  if (!s) return;
  s->mode = s->mode == DX_MODE_VFO ? DX_MODE_MEMORY : DX_MODE_VFO;
}

void dx_app_adjust_sample(dx_app_state_t *s, int32_t delta) {
  if (!s || s->active_line >= DXBAIT_LINES) return;
  /* Widen before addition to avoid signed overflow in the demo-only offset. */
  int64_t value = (int64_t)s->sample_offset[s->active_line] + delta;
  if (value > INT32_MAX) value = INT32_MAX;
  if (value < INT32_MIN) value = INT32_MIN;
  s->sample_offset[s->active_line] = (int32_t)value;
}

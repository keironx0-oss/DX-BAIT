#include "dx_bait_app.h"
void dx_app_init(dx_app_state_t *s) {
  if (!s) return;
  s->power_on = true; s->active_line = 0; s->volume = 8; s->squelch = 3;
  s->mode = DX_MODE_VFO;
  for (uint8_t i=0; i<DXBAIT_LINES; ++i) s->sample_offset[i] = 0;
}
bool dx_app_select_line(dx_app_state_t *s, uint8_t line) {
  if (!s || line >= DXBAIT_LINES) return false;
  s->active_line = line; return true;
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
void dx_app_toggle_mode(dx_app_state_t *s) {
  if (!s) return;
  s->mode = s->mode == DX_MODE_VFO ? DX_MODE_MEMORY : DX_MODE_VFO;
}
void dx_app_adjust_sample(dx_app_state_t *s, int32_t delta) {
  if (!s || s->active_line >= DXBAIT_LINES) return;
  /* Prevent signed overflow in the demo-only display offset. */
  int64_t v = (int64_t)s->sample_offset[s->active_line] + delta;
  if (v > INT32_MAX) v = INT32_MAX;
  if (v < INT32_MIN) v = INT32_MIN;
  s->sample_offset[s->active_line] = (int32_t)v;
}
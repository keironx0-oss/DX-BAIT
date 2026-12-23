#ifndef DXBAIT_APP_H
#define DXBAIT_APP_H
#include <stdbool.h>
#include <stdint.h>
#define DXBAIT_LINES 3
#define DXBAIT_VOLUME_MAX 15
#define DXBAIT_SQUELCH_MAX 9
typedef enum { DX_MODE_VFO=0, DX_MODE_MEMORY=1 } dx_mode_t;
typedef struct {
  bool power_on;
  uint8_t active_line;
  uint8_t volume;
  uint8_t squelch;
  dx_mode_t mode;
  int32_t sample_offset[DXBAIT_LINES];
} dx_app_state_t;
/* Pure, hardware-independent UI state logic. No RF, GPIO, USB, GPS or TX APIs. */
void dx_app_init(dx_app_state_t *state);
bool dx_app_select_line(dx_app_state_t *state, uint8_t line);
void dx_app_step_line(dx_app_state_t *state, int8_t direction);
void dx_app_adjust_volume(dx_app_state_t *state, int8_t delta);
void dx_app_adjust_squelch(dx_app_state_t *state, int8_t delta);
void dx_app_toggle_mode(dx_app_state_t *state);
void dx_app_adjust_sample(dx_app_state_t *state, int32_t delta);
#endif
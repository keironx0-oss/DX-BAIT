#ifndef DXBAIT_APP_H
#define DXBAIT_APP_H

#include <stdbool.h>
#include <stdint.h>

#define DXBAIT_LINES 3
#define DXBAIT_VOLUME_MAX 15
#define DXBAIT_SQUELCH_MAX 9
#define DXBAIT_BRIGHTNESS_MIN 1
#define DXBAIT_BRIGHTNESS_MAX 10
#define DXBAIT_STARTUP_SLOTS 3
#define DXBAIT_GAME_COUNT 5

typedef enum {
  DX_MODE_VFO = 0,
  DX_MODE_MEMORY = 1
} dx_mode_t;

typedef enum {
  DX_PAGE_HOME = 0,
  DX_PAGE_SPECTRUM,
  DX_PAGE_APRS_SKY,
  DX_PAGE_CW,
  DX_PAGE_GAMES,
  DX_PAGE_SETTINGS,
  DX_PAGE_DEVICE_STATUS,
  DX_PAGE_COUNT
} dx_page_t;

typedef enum {
  DX_GAME_PACMAN = 0,
  DX_GAME_TETRIS,
  DX_GAME_SNAKE,
  DX_GAME_FLAPPY_BIRD,
  DX_GAME_BREAKOUT
} dx_game_t;

typedef struct {
  bool power_on;
  uint8_t active_line;
  uint8_t volume;
  uint8_t squelch;
  uint8_t brightness;
  uint8_t startup_slot;
  dx_mode_t mode;
  dx_page_t page;
  dx_game_t selected_game;
  int32_t sample_offset[DXBAIT_LINES];
} dx_app_state_t;

/* Pure, hardware-independent UI state logic. No RF, GPIO, USB, GPS or TX APIs. */
void dx_app_init(dx_app_state_t *state);
void dx_app_toggle_power(dx_app_state_t *state);
bool dx_app_select_line(dx_app_state_t *state, uint8_t line);
void dx_app_step_line(dx_app_state_t *state, int8_t direction);
void dx_app_adjust_volume(dx_app_state_t *state, int8_t delta);
void dx_app_adjust_squelch(dx_app_state_t *state, int8_t delta);
void dx_app_adjust_brightness(dx_app_state_t *state, int8_t delta);
bool dx_app_set_startup_slot(dx_app_state_t *state, uint8_t slot);
bool dx_app_navigate_page(dx_app_state_t *state, dx_page_t page);
bool dx_app_select_game(dx_app_state_t *state, dx_game_t game);
void dx_app_toggle_mode(dx_app_state_t *state);
void dx_app_adjust_sample(dx_app_state_t *state, int32_t delta);

#endif

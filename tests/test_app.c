#include "dx_bait_app.h"
#include <assert.h>
#include <stdio.h>
int main(void) {
  dx_app_state_t s; dx_app_init(&s);
  assert(s.power_on && s.active_line==0 && s.volume==8 && s.squelch==3);
  assert(s.mode==DX_MODE_VFO);
  assert(dx_app_select_line(&s,2) && s.active_line==2);
  assert(!dx_app_select_line(&s,3) && s.active_line==2);
  dx_app_step_line(&s,1); assert(s.active_line==0);
  dx_app_step_line(&s,-1); assert(s.active_line==2);
  dx_app_adjust_volume(&s,99); assert(s.volume==DXBAIT_VOLUME_MAX);
  dx_app_adjust_volume(&s,-99); assert(s.volume==0);
  dx_app_adjust_squelch(&s,99); assert(s.squelch==DXBAIT_SQUELCH_MAX);
  dx_app_adjust_squelch(&s,-99); assert(s.squelch==0);
  dx_app_toggle_mode(&s); assert(s.mode==DX_MODE_MEMORY);
  dx_app_toggle_mode(&s); assert(s.mode==DX_MODE_VFO);
  dx_app_adjust_sample(&s,1234); assert(s.sample_offset[2]==1234);
  puts("DX-BAIT application-core tests: PASS");
  return 0;
}
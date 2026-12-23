CC ?= cc
CFLAGS ?= -std=c11 -Wall -Wextra -Werror -pedantic -O2
.PHONY: all test clean
all: test
test: build/test_app
	./build/test_app
build/test_app: src/dx_bait_app.c tests/test_app.c include/dx_bait_app.h
	mkdir -p build
	$(CC) $(CFLAGS) -Iinclude src/dx_bait_app.c tests/test_app.c -o $@
clean:
	rm -rf build
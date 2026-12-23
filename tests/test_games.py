from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
HTML = (ROOT / "index.html").read_text(encoding="utf-8")
GAMES = (ROOT / "games.js").read_text(encoding="utf-8")


class ArcadeAcceptanceTests(unittest.TestCase):
    def test_exactly_five_game_entries(self):
        entries = re.findall(r'data-game="([^"]+)"', HTML)
        self.assertEqual(
            entries,
            ["Pac-Man", "Tetris", "Snake", "Flappy Bird", "Breakout"],
        )

    def test_every_entry_has_a_playable_module(self):
        for function_name in (
            "playPacMan", "playTetris", "playSnake", "playFlappy", "playBreakout"
        ):
            with self.subTest(function=function_name):
                self.assertIn("function " + function_name + "()", GAMES)
        for title in ("Pac-Man", "Tetris", "Snake", "Flappy Bird", "Breakout"):
            with self.subTest(game=title):
                self.assertIn("'" + title + "'", GAMES)

    def test_game_controls_and_return_path_exist(self):
        self.assertIn("arcadeStart", GAMES)
        self.assertIn("arcadeBack", GAMES)
        self.assertIn("document.addEventListener('keydown'", GAMES)
        self.assertIn("data-pad", GAMES)

    def test_game_module_is_loaded_by_simulator(self):
        self.assertIn('<script src="./games.js"></script>', HTML)

    def test_game_code_has_no_radio_or_network_api(self):
        forbidden = (
            "navigator.serial", "navigator.usb", "navigator.bluetooth",
            "WebSocket(", "fetch(", "XMLHttpRequest", "AudioContext",
        )
        for token in forbidden:
            with self.subTest(token=token):
                self.assertNotIn(token, GAMES)


if __name__ == "__main__":
    unittest.main()

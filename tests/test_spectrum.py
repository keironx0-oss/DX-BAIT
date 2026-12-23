from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]
HTML = (ROOT / "index.html").read_text(encoding="utf-8")
SPECTRUM = (ROOT / "spectrum.js").read_text(encoding="utf-8")


class SpectrumAcceptanceTests(unittest.TestCase):
    def test_both_analyzer_canvases_are_present_and_loaded(self):
        self.assertIn('id="spectrumPlot"', HTML)
        self.assertIn('id="waterfallCanvas"', HTML)
        self.assertIn('<script src="./spectrum.js"></script>', HTML)

    def test_analyzer_controls_are_wired(self):
        for control in ("scale", "palette", "history", "peakHold", "pauseWater", "clearWater", "resetPeak"):
            with self.subTest(control=control):
                self.assertIn('id="' + control + '"', HTML)
                self.assertIn("controls." + {
                    "pauseWater": "pause", "clearWater": "clear", "resetPeak": "resetPeak"
                }.get(control, control), SPECTRUM)

    def test_synthetic_trace_and_waterfall_renderer_exist(self):
        for token in ("function sweep()", "function drawPlot()", "function drawWaterfallRow(values)",
                      "function clearWaterfall()", "peakFrequency", "centerMHz"):
            with self.subTest(token=token):
                self.assertIn(token, SPECTRUM)

    def test_analyzer_stays_simulation_only(self):
        for token in ("navigator.serial", "navigator.usb", "navigator.bluetooth",
                      "WebSocket(", "fetch(", "XMLHttpRequest"):
            with self.subTest(token=token):
                self.assertNotIn(token, SPECTRUM)


if __name__ == "__main__":
    unittest.main()

"""
Record a demo of the Arch Linux Website Redesign using Playwright.
Captures screenshots of all pages and a screen recording converted to GIF.
"""

import os
import time
import shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
import imageio.v3 as iio

ROOT = Path(__file__).resolve().parent.parent
SCREENSHOTS_DIR = ROOT / "screenshots"
RECORDINGS_DIR = ROOT / "recordings"
TEMP_VIDEO_DIR = ROOT / "recordings" / "tmp_video"

SCREENSHOTS_DIR.mkdir(exist_ok=True)
RECORDINGS_DIR.mkdir(exist_ok=True)
TEMP_VIDEO_DIR.mkdir(exist_ok=True)

BASE_URL = "http://localhost:3000"


def smooth_scroll(page, direction="down", steps=5, delay=0.4):
    """Smooth scroll the page in increments."""
    for _ in range(steps):
        if direction == "down":
            page.evaluate("window.scrollBy({ top: 400, behavior: 'smooth' })")
        else:
            page.evaluate("window.scrollBy({ top: -400, behavior: 'smooth' })")
        time.sleep(delay)


def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            viewport={"width": 1280, "height": 800},
            record_video_dir=str(TEMP_VIDEO_DIR),
            record_video_size={"width": 1280, "height": 800},
        )
        page = context.new_page()

        # --- Home Page ---
        print("Navigating to Home...")
        page.goto(BASE_URL, wait_until="networkidle")
        time.sleep(1)
        page.screenshot(path=str(SCREENSHOTS_DIR / "home.png"), full_page=True)
        print("  Screenshot: home.png")

        # Smooth scroll down the homepage
        print("  Scrolling homepage...")
        smooth_scroll(page, "down", steps=8, delay=0.5)
        time.sleep(0.5)

        # Scroll back to top before navigating
        page.evaluate("window.scrollTo({ top: 0, behavior: 'smooth' })")
        time.sleep(1)

        # --- Packages Page ---
        print("Navigating to Packages...")
        page.click('a[href="/packages"]')
        page.wait_for_load_state("networkidle")
        time.sleep(1)
        page.screenshot(path=str(SCREENSHOTS_DIR / "packages.png"), full_page=True)
        print("  Screenshot: packages.png")

        # Type in search and submit
        print("  Searching packages...")
        search_input = page.locator('input[placeholder*="Search"]').first
        search_input.click()
        time.sleep(0.3)
        search_input.fill("linux")
        time.sleep(0.5)
        page.locator('button:has-text("Search")').first.click()
        time.sleep(1.5)

        # --- Download Page ---
        print("Navigating to Download...")
        page.click('a[href="/download"]')
        page.wait_for_load_state("networkidle")
        time.sleep(1)
        page.screenshot(path=str(SCREENSHOTS_DIR / "download.png"), full_page=True)
        print("  Screenshot: download.png")

        # Scroll through download page
        print("  Scrolling download page...")
        smooth_scroll(page, "down", steps=6, delay=0.5)
        time.sleep(1)

        # Close context to finalize video
        print("Closing browser...")
        context.close()
        browser.close()

    # --- Convert video to GIF ---
    print("Converting video to GIF...")
    video_files = list(TEMP_VIDEO_DIR.glob("*.webm"))
    if not video_files:
        print("ERROR: No video file found!")
        return

    video_path = video_files[0]
    gif_path = RECORDINGS_DIR / "demo.gif"

    # Read video frames
    frames = iio.imread(str(video_path), plugin="pyav")
    print(f"  Total frames: {len(frames)}")

    # Sample every Nth frame to get ~10fps and reasonable file size
    # Playwright records at ~25fps, so take every 2-3 frames
    step = max(1, len(frames) // 150)  # aim for ~150 frames max
    sampled = frames[::step]

    # Resize frames for smaller GIF
    from PIL import Image
    import numpy as np

    resized = []
    for frame in sampled:
        img = Image.fromarray(frame)
        img = img.resize((640, 400), Image.LANCZOS)
        resized.append(np.array(img))

    iio.imwrite(str(gif_path), resized, plugin="pillow", duration=100, loop=0)
    print(f"  GIF saved: {gif_path}")
    print(f"  GIF size: {gif_path.stat().st_size / 1024 / 1024:.1f} MB")

    # Cleanup temp video
    shutil.rmtree(TEMP_VIDEO_DIR, ignore_errors=True)
    print("Done!")


if __name__ == "__main__":
    run()

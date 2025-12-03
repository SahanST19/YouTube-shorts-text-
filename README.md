# YouTube Shorts Generator

A web application for creating YouTube Shorts text overlays with Sinhala support, custom fonts, and per-line styling.

## Features
- **9:16 Aspect Ratio**: Automatically fits images for YouTube Shorts.
- **Sinhala Support**: Type in Sinhala and use custom `.ttf` fonts.
- **Per-Line Styling**: Change the color and size of each line of text independently.
- **Export**: Download high-quality PNG images (1080x1920).

## Prerequisites
Before you begin, ensure you have **Node.js** installed on your computer.
- Download Node.js: [https://nodejs.org/](https://nodejs.org/) (Install the "LTS" version).

## How to Run on Another PC

1.  **Copy the Project**:
    - Copy the entire `Video edit` folder to the new computer.

2.  **Open Terminal**:
    - Open the folder.
    - Right-click in an empty space and select "Open in Terminal" (or Command Prompt).

3.  **Install Dependencies**:
    - Type the following command and press Enter:
      ```bash
      npm install
      ```
    - Wait for the installation to finish (it might take a few minutes).

4.  **Start the App**:
    - Type the following command and press Enter:
      ```bash
      npm run dev
      ```

5.  **Open in Browser**:
    - You will see a URL in the terminal (usually `http://localhost:5173`).
    - Ctrl+Click the link or open your browser and type that address.

## Building for Production (Optional)
If you want to create a standalone version to run without `npm run dev`:
1.  Run `npm run build`.
2.  The files will be created in the `dist` folder.
3.  You can serve these files using any static web server.

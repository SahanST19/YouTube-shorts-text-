import './style.css'
import { CanvasManager } from './canvasManager.js'

// Global Error Handler
window.onerror = function (message, source, lineno, colno, error) {
  console.error(message, error);
  alert(`Error: ${message}\nLine: ${lineno}`);
};

document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('editorCanvas');
  const manager = new CanvasManager(canvas);

  // Inputs
  const imageInput = document.getElementById('imageInput');
  const textInput = document.getElementById('textInput');
  const fontInput = document.getElementById('fontInput');
  const fontSizeInput = document.getElementById('fontSizeInput');
  const fontSizeVal = document.getElementById('fontSizeVal');
  const colorInput = document.getElementById('colorInput');
  const colorHex = document.getElementById('colorHex');
  const textYInput = document.getElementById('textYInput');
  const exportBtn = document.getElementById('exportBtn');

  const alignLeft = document.getElementById('alignLeft');
  const alignCenter = document.getElementById('alignCenter');
  const alignRight = document.getElementById('alignRight');

  let currentLineIndex = 0;

  // Helper to get current line index based on cursor position
  const updateCurrentLineIndex = () => {
    const cursorPosition = textInput.selectionStart;
    const text = textInput.value;
    const textUpToCursor = text.substring(0, cursorPosition);
    const lines = textUpToCursor.split('\n');
    currentLineIndex = lines.length - 1;

    // Update UI to reflect this line's style
    const style = manager.getLineStyle(currentLineIndex);
    fontSizeInput.value = style.fontSize;
    fontSizeVal.textContent = style.fontSize + 'px';
    colorInput.value = style.textColor;
    colorHex.textContent = style.textColor.toUpperCase();
  };

  // Event Listeners
  imageInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) {
      manager.setImage(e.target.files[0]);
    }
  });

  textInput.addEventListener('input', (e) => {
    manager.setText(e.target.value);
    updateCurrentLineIndex();
  });

  // Track cursor movement to update UI controls
  textInput.addEventListener('keyup', updateCurrentLineIndex);
  textInput.addEventListener('click', updateCurrentLineIndex);

  fontInput.addEventListener('change', async (e) => {
    if (e.target.files && e.target.files[0]) {
      const success = await manager.setFont(e.target.files[0]);
      if (success) {
        console.log('Font loaded');
      }
    }
  });

  fontSizeInput.addEventListener('input', (e) => {
    const val = parseInt(e.target.value);
    fontSizeVal.textContent = val + 'px';
    manager.setLineStyle(currentLineIndex, { fontSize: val });
  });

  colorInput.addEventListener('input', (e) => {
    const val = e.target.value;
    colorHex.textContent = val.toUpperCase();
    manager.setLineStyle(currentLineIndex, { textColor: val });
  });

  textYInput.addEventListener('input', (e) => {
    manager.setTextPosition(e.target.value);
  });

  // Alignment Buttons
  const updateAlignUI = (align) => {
    [alignLeft, alignCenter, alignRight].forEach(btn => {
      btn.classList.remove('bg-gray-700', 'text-white', 'shadow-sm');
      btn.classList.add('text-gray-400', 'hover:bg-gray-700');
    });

    const activeBtn = align === 'left' ? alignLeft : align === 'center' ? alignCenter : alignRight;
    activeBtn.classList.remove('text-gray-400', 'hover:bg-gray-700');
    activeBtn.classList.add('bg-gray-700', 'text-white', 'shadow-sm');
  };

  alignLeft.addEventListener('click', () => {
    manager.setTextAlign('left');
    updateAlignUI('left');
  });

  alignCenter.addEventListener('click', () => {
    manager.setTextAlign('center');
    updateAlignUI('center');
  });

  alignRight.addEventListener('click', () => {
    manager.setTextAlign('right');
    updateAlignUI('right');
  });

  exportBtn.addEventListener('click', () => {
    manager.exportImage();
  });
});

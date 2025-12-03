export class CanvasManager {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = 1080;
        this.height = 1920;

        this.canvas.width = this.width;
        this.canvas.height = this.height;

        this.image = null;
        this.text = '';
        // Array of style objects corresponding to each paragraph (line split by \n)
        this.lineStyles = [];

        this.fontFamily = 'Arial';
        this.textAlign = 'center';
        this.textY = this.height / 2;

        this.draw();
    }

    draw() {
        this.ctx.fillStyle = '#000000';
        this.ctx.fillRect(0, 0, this.width, this.height);

        if (this.image) {
            this.drawImage();
        }

        if (this.text) {
            this.drawText();
        }
    }

    drawImage() {
        const imgRatio = this.image.width / this.image.height;
        const canvasRatio = this.width / this.height;
        let drawWidth, drawHeight;

        if (imgRatio > canvasRatio) {
            drawWidth = this.width;
            drawHeight = drawWidth / imgRatio;
        } else {
            drawHeight = this.height;
            drawWidth = drawHeight * imgRatio;
        }

        const x = (this.width - drawWidth) / 2;
        const y = (this.height - drawHeight) / 2;

        this.ctx.drawImage(this.image, x, y, drawWidth, drawHeight);
    }

    drawText() {
        this.ctx.textAlign = this.textAlign;
        this.ctx.textBaseline = 'middle';

        const x = this.textAlign === 'center' ? this.width / 2 :
            this.textAlign === 'left' ? 50 : this.width - 50;

        const paragraphs = this.text.split('\n');

        // First pass: Calculate total height to center everything
        let totalHeight = 0;
        const renderedLines = []; // Store lines to draw: { text, style, height }

        paragraphs.forEach((paragraph, index) => {
            const style = this.lineStyles[index] || this.getDefaultStyle();

            // Handle empty lines
            if (!paragraph) {
                const lineHeight = style.fontSize * 1.2;
                renderedLines.push({ text: '', style, height: lineHeight });
                totalHeight += lineHeight;
                return;
            }

            this.ctx.font = `${style.fontSize}px "${this.fontFamily}"`;
            const wrappedLines = this.getWrappedLines(paragraph, this.width - 100);
            const lineHeight = style.fontSize * 1.2;

            wrappedLines.forEach(line => {
                renderedLines.push({ text: line, style, height: lineHeight });
                totalHeight += lineHeight;
            });
        });

        // Second pass: Draw
        let currentY = this.textY - (totalHeight / 2);

        renderedLines.forEach(item => {
            this.ctx.fillStyle = item.style.textColor;
            this.ctx.font = `${item.style.fontSize}px "${this.fontFamily}"`;
            // Adjust Y to be baseline middle of the line
            this.ctx.fillText(item.text, x, currentY + (item.height / 2));
            currentY += item.height;
        });
    }

    getWrappedLines(text, maxWidth) {
        const words = text.split(' ');
        const lines = [];
        let currentLine = words[0];

        for (let i = 1; i < words.length; i++) {
            const word = words[i];
            const width = this.ctx.measureText(currentLine + " " + word).width;
            if (width < maxWidth) {
                currentLine += " " + word;
            } else {
                lines.push(currentLine);
                currentLine = word;
            }
        }
        lines.push(currentLine);
        return lines;
    }

    setText(text) {
        this.text = text;
        const paragraphCount = text.split('\n').length;

        // Resize styles array
        if (this.lineStyles.length < paragraphCount) {
            // Add new styles, inheriting from last or default
            const lastStyle = this.lineStyles.length > 0 ? this.lineStyles[this.lineStyles.length - 1] : this.getDefaultStyle();
            while (this.lineStyles.length < paragraphCount) {
                this.lineStyles.push({ ...lastStyle });
            }
        } else if (this.lineStyles.length > paragraphCount) {
            // Trim
            this.lineStyles.length = paragraphCount;
        }

        this.draw();
    }

    setLineStyle(index, styleUpdates) {
        if (this.lineStyles[index]) {
            Object.assign(this.lineStyles[index], styleUpdates);
            this.draw();
        }
    }

    getLineStyle(index) {
        return this.lineStyles[index] || this.getDefaultStyle();
    }

    getDefaultStyle() {
        return { fontSize: 80, textColor: '#ffffff' };
    }

    setImage(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                this.image = img;
                this.draw();
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }

    setTextAlign(align) {
        this.textAlign = align;
        this.draw();
    }

    setTextPosition(yPercentage) {
        this.textY = (yPercentage / 100) * this.height;
        this.draw();
    }

    async setFont(file) {
        try {
            const fontName = 'CustomFont_' + Date.now();
            const fontData = await file.arrayBuffer();
            const font = new FontFace(fontName, fontData);
            await font.load();
            document.fonts.add(font);
            this.fontFamily = fontName;
            this.draw();
            return true;
        } catch (e) {
            console.error('Error loading font:', e);
            return false;
        }
    }

    exportImage() {
        const link = document.createElement('a');
        link.download = 'shorts-image.png';
        link.href = this.canvas.toDataURL('image/png');
        link.click();
    }
}

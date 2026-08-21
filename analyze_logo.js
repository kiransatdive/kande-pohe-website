import Jimp from 'jimp';
import path from 'path';

async function analyze() {
  try {
    const image = await Jimp.read(path.resolve('public/logo.png'));
    const width = image.bitmap.width;
    const height = image.bitmap.height;
    
    const colors = {};
    for(let x=0; x<width; x+=10) {
      for(let y=0; y<height; y+=10) {
        const hex = image.getPixelColor(x, y).toString(16).padStart(8, '0');
        // ignore transparent pixels (alpha < 255) and almost white/black
        if (hex.slice(6) !== 'ff') continue;
        const color = hex.slice(0, 6);
        if (color === 'ffffff' || color === '000000') continue;
        colors[color] = (colors[color] || 0) + 1;
      }
    }
    
    const sorted = Object.entries(colors).sort((a,b) => b[1] - a[1]).slice(0, 20);
    console.log('Logo colors:', sorted);
  } catch (error) {
    console.error(error);
  }
}

analyze();

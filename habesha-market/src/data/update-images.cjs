const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, 'products.js');
let content = fs.readFileSync(file, 'utf8');

// replace all image: "https://loremflickr.com/500/500/KEYWORD?lock=ID" with images: array
content = content.replace(/image:\s*"https:\/\/loremflickr\.com\/500\/500\/([^\?]+)\?lock=(\d+)"/g, (match, keyword, idStr) => {
  let baseId = parseInt(idStr, 10);
  
  let images = [];
  for (let i = 0; i < 5; i++) {
    images.push(`"https://loremflickr.com/500/500/${keyword}?lock=${baseId + i * 100}"`);
  }
  
  return `images: [\n      ${images.join(',\n      ')}\n    ]`;
});

fs.writeFileSync(file, content);
console.log('Successfully updated product to 5 images per product');

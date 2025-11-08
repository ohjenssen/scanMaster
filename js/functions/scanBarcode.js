import { BarcodeDetector } from "https://fastly.jsdelivr.net/npm/barcode-detector@2/dist/es/pure.min.js";
import { stopScanner } from "./stopScanner.js";
import { getProduct } from "./getProduct.js";


export async function scanBarcode(stream){
    const video = document.querySelector('#video');
    const loader = document.querySelector('.loader');
    const barcodeDetector = new BarcodeDetector({
        formats: ["qr_code", "code_128", "code_39", "ean_13"],
    });

    try {
        let barcodes = await barcodeDetector.detect(video);
        
        if(barcodes.length > 0){
            loader.style.display = 'grid';
            getProduct(true, barcodes[0].rawValue);
            stopScanner(stream);

            // Stop scanning when found
            return barcodes[0].rawValue;
        } else {
            // Keep scanning if not found
            requestAnimationFrame(() => (scanBarcode(stream)));
        }
    } catch (error) {
        console.error('Detection error:', error);
        requestAnimationFrame(() => (scanBarcode(stream)));
    }

}
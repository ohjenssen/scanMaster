export async function createScanner(){
    const barcodeScanner = document.querySelector('#barcodeScanner');
    const video = document.querySelector('#video');

    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: 'environment'
            }
        });

        video.srcObject = stream;
        barcodeScanner.style.display = 'flex';
        barcodeScanner.style.justifyContent = 'center';
        barcodeScanner.style.alignItems = 'center';
        barcodeScanner.style.flexDirection = 'column';
        return stream;
    } catch(error) {
        console.error('Error: ', error);
    }
}
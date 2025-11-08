export async function stopScanner(stream){
    const barcodeScanner = document.querySelector('#barcodeScanner');
    const video = document.querySelector('#video');
    

    try {
        if(stream){
            stream.getTracks().forEach(track => {
                track.stop();
            });
        }

        video.srcObject = null;
        barcodeScanner.style.display = 'none';

    } catch(error){
        console.error('Error: ', error);
    };
}
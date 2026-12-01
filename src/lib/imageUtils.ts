export const POPULAR_COUNTRIES = [
    'Bénin',
    'Togo',
    'Sénégal',
    "Côte d'Ivoire",
    'Cameroun',
    'Mali',
    'Burkina Faso',
    'Guinée',
    'Nigeria',
    'Ghana',
    'RD Congo',
    'Congo',
    'Gabon',
    'Maroc',
    'Algérie',
    'Tunisie',
    'Afrique du Sud',
    'Madagascar',
    'France',
    'Belgique',
    'Suisse',
    'Canada',
    'États-Unis',
    'Royaume-Uni',
    'Haïti',
    'Guadeloupe',
    'Martinique',
    'Guyane',
    'La Réunion',
    'Brésil',
    'Autre',
];

/**
 * Compresses and center-crops an uploaded image file to a compact square JPEG Data URL
 * suitable for localStorage persistence.
 */
export function compressAvatarFile(file: File, maxSize = 256, quality = 0.82): Promise<string> {
    return new Promise((resolve, reject) => {
        if (!file.type.startsWith('image/')) {
            reject(new Error('Veuillez sélectionner un fichier image valide (JPG, PNG, WebP).'));
            return;
        }

        const reader = new FileReader();
        reader.onerror = () => reject(new Error("Impossible de lire le fichier image."));
        reader.onload = (event) => {
            const img = new Image();
            img.onerror = () => reject(new Error("Format d'image non supporté."));
            img.onload = () => {
                const canvas = document.createElement('canvas');
                canvas.width = maxSize;
                canvas.height = maxSize;
                const ctx = canvas.getContext('2d');
                if (!ctx) {
                    reject(new Error('Canvas non disponible.'));
                    return;
                }

                // Center square crop
                const minSide = Math.min(img.width, img.height);
                const sx = (img.width - minSide) / 2;
                const sy = (img.height - minSide) / 2;

                ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, maxSize, maxSize);
                resolve(canvas.toDataURL('image/jpeg', quality));
            };
            img.src = event.target?.result as string;
        };
        reader.readAsDataURL(file);
    });
}

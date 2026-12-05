interface Props {
    artwork?: string;
    setArtwork: (image?: string) => void;
}

const API_BASE_URL =
    window.location.hostname === 'localhost'
        ? 'http://localhost:4000'
        : 'https://greensboro-yesterday-hon-chance.trycloudflare.com';

export default function ArtworkUploader({ artwork, setArtwork }: Props) {
    async function handleUpload(
        event: React.ChangeEvent<HTMLInputElement>,
    ) {
        const file = event.target.files?.[0];

        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);

        const response = await fetch(
            `${API_BASE_URL}/uploads/artwork`,
            {
                method: 'POST',
                body: formData,
            },
        );

        if (!response.ok) {
            console.error('Artwork upload failed');
            return;
        }

        const data = await response.json();

        setArtwork(data.imagePath);
    }

    return (
        <div>
            <h3>Artwork</h3>

            <input
                type="file"
                accept="image/*"
                onChange={handleUpload}
            />

            {artwork && <p>Image uploaded</p>}
        </div>
    );
}

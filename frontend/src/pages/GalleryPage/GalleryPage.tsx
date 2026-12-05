import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { mapDatabaseCardToCardData } from '../../utils/cardMapper.ts';
import Card from '../../components/CardCreator/Card/Card.tsx';
import './GalleryPage.css';

interface Card {
    id: string;
    cardNumber: number;
    title: string;
    description?: string;
    creator: string;
    artist: string;
    colors: string[];
    costs: {
        color: string;
        amount: number;
    }[];
    primaryType: string;
    tribe?: string;
    rarity?: string;
    speed?: string;
    damage?: number;
    armor?: number;
    health?: number;
    artwork?: string;
    set: {
        id: string;
        name: string;
    };
}

const API_BASE_URL =
    window.location.hostname === 'localhost'
        ? 'http://localhost:4000'
        : 'https://greensboro-yesterday-hon-chance.trycloudflare.com';

export default function GalleryPage() {
    const [cards, setCards] = useState<Card[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingCard, setEditingCard] = useState<Card | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetch(`${API_BASE_URL}/cards`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Failed to fetch cards');
                }

                return response.json();
            })
            .then((data) => {
                setCards(data);
            })
            .catch((error) => {
                console.error(error);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <p>Loading cards...</p>;
    }

    return (
        <div className="gallery-page">
            <h1>Gallery</h1>

            <p>Browse created cards and templates.</p>

            {cards.length === 0 ? (
                <p>No cards found.</p>
            ) : (
                <div className="card-grid">
                    {cards.map((card) => (
                        <div
                            key={card.id}
                            className="card-grid-item"
                            onClick={() => navigate(`/creator/${card.id}`)}
                        >
                            <Card data={mapDatabaseCardToCardData(card)} />
                        </div>
                    ))}
                </div>
            )}

            {editingCard && (
                <div>
                    <h2>Editing: {editingCard.title}</h2>

                    <button onClick={() => setEditingCard(null)}>
                        Cancel
                    </button>
                </div>
            )}
        </div>
    );
}
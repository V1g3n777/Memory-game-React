import { useState, useEffect } from 'react';
import { Card } from './Card';
import './memoryGame.css';


const EMOJIS = ['🚀', '🌟', '🎨', '🔥', '💎', '🌈', '🍕', '🎉', '🎸', '⚽', '🚗', '🐶'];

export const MemoryGame = ({ cardCount, onGoBack }) => {
    const [cards, setCards] = useState([]);
    const [flippedIndices, setFlippedIndices] = useState([]);
    const [matchedPairs, setMatchedPairs] = useState(0);
    const [moves, setMoves] = useState(0);
    const [isLocked, setIsLocked] = useState(false);

    useEffect(() => {
        const pairCount = cardCount / 2;
        const selectedEmojis = EMOJIS.slice(0, pairCount);
        const deck = [...selectedEmojis, ...selectedEmojis];


        const shuffledDeck = deck
            .sort(() => Math.random() - 0.5)
            .map((emoji, index) => ({
                id: index,
                emoji: emoji,
                isFlipped: false,
                isMatched: false,
            }));

        setCards(shuffledDeck);
        setFlippedIndices([]);
        setMatchedPairs(0);
        setMoves(0);
        setIsLocked(false);
    }, [cardCount]);

    const handleCardClick = (index) => {
        if (isLocked) return;
        if (cards[index].isFlipped || cards[index].isMatched) return;

        const newFlippedIndices = [...flippedIndices, index];
        setFlippedIndices(newFlippedIndices);

        const newCards = [...cards];
        newCards[index].isFlipped = true;
        setCards(newCards);

        if (newFlippedIndices.length === 2) {
            setIsLocked(true);
            setMoves((m) => m + 1);

            const [firstIndex, secondIndex] = newFlippedIndices;
            if (newCards[firstIndex].emoji === newCards[secondIndex].emoji) {
                newCards[firstIndex].isMatched = true;
                newCards[secondIndex].isMatched = true;
                setCards(newCards);
                setMatchedPairs((pairs) => pairs + 1);
                setFlippedIndices([]);
                setIsLocked(false);
            } else {
                setTimeout(() => {
                    const resetCards = [...cards];
                    resetCards[firstIndex].isFlipped = false;
                    resetCards[secondIndex].isFlipped = false;
                    setCards(resetCards);
                    setFlippedIndices([]);
                    setIsLocked(false);
                }, 1000);
            }
        }
    };

    const isWin = matchedPairs === cardCount / 2 && cardCount > 0;

    return (
        <div className="memory-game">
            <div className="header">
                <button className="back-btn" onClick={onGoBack}>← Back</button>
                <div className="stats">Moves: {moves}</div>
            </div>

            {isWin ? (
                <div className="win-screen">
                    <h2>You Won! 🎉</h2>
                    <p>Total Moves: {moves}</p>
                    <button className="play-again-btn" onClick={() => onGoBack()}>Play Again</button>
                </div>
            ) : (
                <div className={`board layout-${cardCount}`}>
                    {cards.map((card, index) => (
                        <Card
                            key={card.id}
                            card={card}
                            onClick={() => handleCardClick(index)}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}


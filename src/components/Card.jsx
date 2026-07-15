import "./card.css"

export const Card = ({ card, onClick }) => {
    return (
        <div className={`card ${card.isFlipped || card.isMatched ? 'flipped' : ''}`} onClick={onClick}>
            <div className="card-inner">
                <div className="card-front">
                    <div className="pattern">?</div>
                </div>
                <div className="card-back">
                    <span className="emoji">{card.emoji}</span>
                </div>
            </div>
        </div>
    );
}

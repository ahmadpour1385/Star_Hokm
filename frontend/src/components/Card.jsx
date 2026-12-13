
export function SuitIcon({ suit, className = "" }) {
  const paths = {
    spades:
      "M12 2C9 6 4 9 4 13c0 2.2 1.8 4 4 4 1 0 1.9-.4 2.6-1-.3 1.8-1.1 3-2.6 4h8c-1.5-1-2.3-2.2-2.6-4 .7.6 1.6 1 2.6 1 2.2 0 4-1.8 4-4 0-4-5-7-8-11z",
    hearts:
      "M12 21s-7.5-4.6-10-9C.4 8.8 1.6 5 5 5c2 0 3.5 1.2 4.3 2.6C10.1 6.2 11.6 5 13.6 5 17 5 18.6 8.8 22 12c-2.5 4.4-10 9-10 9z",
    diamonds: "M12 2 20 12 12 22 4 12z",
    clubs:
      "M12 2c-1.8 0-3.2 1.5-3.2 3.2 0 .6.2 1.2.5 1.7C8.2 6.4 7 6 5.7 6 3.5 6 1.7 7.8 1.7 10s1.8 4 4 4c1 0 1.9-.4 2.6-1-.4 2.3-1.4 4.2-3.3 5.6h14c-1.9-1.4-2.9-3.3-3.3-5.6.7.6 1.6 1 2.6 1 2.2 0 4-1.8 4-4s-1.8-4-4-4c-1.3 0-2.5.4-3.6.9.3-.5.5-1.1.5-1.7C15.2 3.5 13.8 2 12 2z",
  };

  return (
    <svg viewBox="0 0 24 24" className={`suit-icon ${className}`} fill="currentColor">
      <path d={paths[suit]} />
    </svg>
  );
}

const SUIT_COLORS = {
  hearts: "red",
  diamonds: "red",
  clubs: "black",
  spades: "black",
};

const FACE_RANKS = ["J", "Q", "K"];

export function parseCardId(cardId) {
  const [rank, suit] = cardId.split("-");
  return { rank, suit };
}

function FaceIcon({ rank }) {
  const isKing = rank === "K";
  const isQueen = rank === "Q";

  return (
    <svg
      className={`face-portrait face-portrait-${rank.toLowerCase()}`}
      viewBox="0 0 64 82"
      width="100%"
      height="100%"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="58" height="76" rx="7" fill="none" stroke="currentColor" strokeWidth="1.2" opacity=".55" />
      <rect x="7" y="7" width="50" height="68" rx="5" fill="none" stroke="currentColor" strokeWidth=".65" opacity=".35" />
      <path d="M13 68 Q17 53 32 52 Q47 53 51 68 L51 72 L13 72Z" fill="currentColor" opacity=".18" />
      <path d="M18 67 Q20 56 32 56 Q44 56 46 67" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M25 47 L25 55 Q32 60 39 55 L39 47" fill="#D9C9AA" stroke="currentColor" strokeWidth="1" />
      <ellipse cx="32" cy="34" rx="13" ry="16" fill="#E7D7BD" stroke="currentColor" strokeWidth="1.25" />
      <path
        d={isKing
          ? "M19 30 Q18 13 32 16 Q46 13 45 30 Q40 23 32 24 Q24 23 19 30Z"
          : isQueen
          ? "M19 29 Q19 15 32 17 Q45 15 45 29 Q40 23 32 24 Q24 23 19 29Z"
          : "M19 30 Q17 15 31 16 Q44 14 46 29 Q40 24 33 23 Q25 23 19 30Z"}
        fill="currentColor"
      />
      {isKing ? (
        <path d="M20 17 L23 8 L29 14 L32 6 L36 14 L42 8 L44 18Z" fill="#C5A15B" stroke="currentColor" strokeWidth="1.2" />
      ) : isQueen ? (
        <path d="M20 19 L23 9 L29 15 L32 7 L36 15 L42 9 L44 19Z" fill="#C5A15B" stroke="currentColor" strokeWidth="1.2" />
      ) : (
        <path d="M20 20 Q12 11 19 7 Q24 14 31 12 Q40 9 44 17 Q35 15 29 20Z" fill="#C5A15B" stroke="currentColor" strokeWidth="1.1" />
      )}
      <path d="M26 35h3 M35 35h3" stroke="#29251F" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M29 43 Q32 45 35 43" fill="none" stroke="#8A5D4A" strokeWidth="1" strokeLinecap="round" />
      <path d="M13 12h5 M46 12h5 M13 70h5 M46 70h5" stroke="#C5A15B" strokeWidth="1" />
      <circle cx="32" cy="63" r="3" fill="#C5A15B" />
    </svg>
  );
}


const PIP_LAYOUTS = {
  2: [
    [50, 25], [50, 75],
  ],
  3: [
    [50, 18], [50, 50], [50, 82],
  ],
  4: [
    [31, 20], [69, 20],
    [31, 80], [69, 80],
  ],
  5: [
    [31, 20], [69, 20],
    [50, 50],
    [31, 80], [69, 80],
  ],
  6: [
    [31, 16], [69, 16],
    [31, 50], [69, 50],
    [31, 84], [69, 84],
  ],
  7: [
    [31, 13], [69, 13],
    [31, 37], [69, 37],
    [50, 50],
    [31, 87], [69, 87],
  ],
  8: [
    [31, 13], [69, 13],
    [31, 37], [69, 37],
    [31, 63], [69, 63],
    [31, 87], [69, 87],
  ],
  9: [
    [31, 12], [69, 12],
    [31, 37], [69, 37],
    [50, 50],
    [31, 63], [69, 63],
    [31, 88], [69, 88],
  ],
  10: [
    [31, 10], [69, 10],
    [31, 30], [69, 30],
    [31, 50], [69, 50],
    [31, 70], [69, 70],
    [31, 90], [69, 90],
  ],
};

const FLIP_ROWS = new Set([0, 1, 2, 6, 7]);


function PipCard({ rank, suit }) {
  const layout = PIP_LAYOUTS[Number(rank)];

  return (
    <div className="card-pips">
      {layout.map(([x, y], i) => (
        <span
          key={i}
          className={`card-pip ${FLIP_ROWS.has(i) && layout.length > 4 ? "flipped" : ""}`}
          style={{ left: `${x}%`, top: `${y}%` }}
        >
          <SuitIcon suit={suit} />
        </span>
      ))}
    </div>
  );
}

export default function Card({
  cardId,
  faceDown = false,
  disabled = false,
  onClick,
  small = false,
}) {
  if (faceDown) {
    return (
      <div className={`card card-back ${small ? "card-small" : ""}`}>
        <div className="card-back-border-ring" />
        <div className="card-back-pattern" />
        <div className="card-back-corner tl" />
        <div className="card-back-corner tr" />
        <div className="card-back-corner bl" />
        <div className="card-back-corner br" />
        <div className="card-back-medallion">
          <span className="card-back-star-hollow">✦</span>
          <span className="card-back-wordmark">STAR</span>
        </div>
      </div>
    );
  }

  const { rank, suit } = parseCardId(cardId);
  const color = SUIT_COLORS[suit];
  const isFace = FACE_RANKS.includes(rank);

  return (
    <div
      className={`card card-face ${color} ${disabled ? "card-disabled" : ""} ${small ? "card-small" : ""}`}
      onClick={!disabled ? onClick : undefined}
    >
      <div className="card-corner card-corner-top">
        <span className="card-rank">{rank}</span>
        <span className="card-suit">
          <SuitIcon suit={suit} />
        </span>
      </div>

      {isFace ? (
        <div className="card-face-mirror">
          <div className="card-face-half top">
            <FaceIcon rank={rank} />
          </div>
          <span className="card-face-suit-mini">
            <SuitIcon suit={suit} />
          </span>
          <div className="card-face-half bottom">
            <FaceIcon rank={rank} />
          </div>
        </div>
      ) : rank === "A" ? (
        <div className="card-center-suit card-ace-suit">
          <span className="ace-medallion">
            <span className="ace-star">✦</span>
            <SuitIcon suit={suit} />
          </span>
        </div>
      ) : (
        <PipCard rank={rank} suit={suit} />
      )}

      {!isFace && (
        <div className="card-corner card-corner-bottom">
          <span className="card-rank">{rank}</span>
          <span className="card-suit">
            <SuitIcon suit={suit} />
          </span>
        </div>
      )}
    </div>
  );
}

const DEFAULT_SUIT_ORDER = ["spades", "hearts", "clubs", "diamonds"];
const RANK_ORDER = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
const RED_SUITS = ["hearts", "diamonds"];
const BLACK_SUITS = ["spades", "clubs"];

function buildSuitOrder(hokmSuit) {
  if (!hokmSuit) return DEFAULT_SUIT_ORDER;

  const hokmIsRed = RED_SUITS.includes(hokmSuit);
  const sameColor = hokmIsRed ? RED_SUITS : BLACK_SUITS;
  const oppColor = hokmIsRed ? BLACK_SUITS : RED_SUITS;
  const sameColorOther = sameColor.find((s) => s !== hokmSuit);

  return [hokmSuit, oppColor[0], sameColorOther, oppColor[1]];
}

export function sortHand(cardIds, hokmSuit = null) {
  const suitOrder = buildSuitOrder(hokmSuit);

  return [...cardIds].sort((a, b) => {
    const pa = parseCardId(a);
    const pb = parseCardId(b);

    const suitDiff = suitOrder.indexOf(pa.suit) - suitOrder.indexOf(pb.suit);
    if (suitDiff !== 0) return suitDiff;

    return RANK_ORDER.indexOf(pb.rank) - RANK_ORDER.indexOf(pa.rank);
  });
}

const numbers = ['bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz', 'on']

/** The Turkish numbers one to ten, the first thing Fritz and Strauss learned at Taşlıçay. */
export function CountingCard() {
  return (
    <figure className="counting-card">
      <figcaption>Turkish, 1–10</figcaption>
      <ol>
        {numbers.map((word, index) => (
          <li key={word}><span className="counting-card-digit">{index + 1}</span> <span lang="tr">{word}</span></li>
        ))}
      </ol>
    </figure>
  )
}

import './ResultScreen.css'

export default function ResultScreen({ result, name, onReset }) {
    if (!result) return null

    const handleShare = async () => {
        const shareText = `${name}の検索履歴
— ${result.labelJa} —

${result.searches.map(s => `${s.time}  ${s.query}`).join('\n')}

#検索履歴メーカー`

        if (navigator.share) {
            try {
                await navigator.share({
                    title: `${name}の検索履歴`,
                    text: shareText
                })
            } catch (err) {
                // ユーザーがキャンセルした場合は何もしない
                if (err.name !== 'AbortError') {
                    copyToClipboard(shareText)
                }
            }
        } else {
            copyToClipboard(shareText)
        }
    }

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text)
        alert('結果をクリップボードにコピーしました！')
    }

    return (
        <div className="result-screen">
            <div className="result-container">
                <div className="result-header">
                    <h2 className="result-title">
                        <span className="name">{name}</span>
                        <span className="suffix">の検索履歴</span>
                    </h2>
                    <div className="type-badge">
                        <span className="type-ja">{result.labelJa}</span>
                        <span className="type-en">{result.labelEn}</span>
                    </div>
                </div>

                <div className="search-history">
                    {result.searches.map((search, index) => (
                        <div
                            key={index}
                            className="search-item"
                            style={{ animationDelay: `${index * 0.15}s` }}
                        >
                            <span className="search-time">{search.time}</span>
                            <div className="search-query-container">
                                <span className="search-icon">🔍</span>
                                <span className="search-query">{search.query}</span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="result-actions">
                    <button className="action-button share-button" onClick={handleShare}>
                        <span>📤</span>
                        シェアする
                    </button>
                    <button className="action-button reset-button" onClick={onReset}>
                        <span>🔄</span>
                        もう一度試す
                    </button>
                </div>

                <p className="disclaimer">
                    ※ これはジョークアプリです。実際の検索履歴は取得しません。
                </p>
            </div>
        </div>
    )
}

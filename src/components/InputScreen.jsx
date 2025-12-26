import { useState } from 'react'
import './InputScreen.css'

export default function InputScreen({ onSubmit }) {
    const [name, setName] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (name.trim()) {
            onSubmit(name.trim())
        }
    }

    return (
        <div className="input-screen">
            <div className="input-container">
                <div className="logo">
                    <span className="logo-icon">🔍</span>
                    <h1 className="logo-text">検索履歴メーカー</h1>
                </div>

                <p className="tagline">
                    あなたの深夜の検索履歴、暴いてみませんか？
                </p>

                <form className="input-form" onSubmit={handleSubmit}>
                    <div className="search-bar">
                        <span className="search-icon">🔍</span>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="名前を入力"
                            className="search-input"
                            maxLength={20}
                            autoFocus
                        />
                    </div>

                    <button
                        type="submit"
                        className="submit-button"
                        disabled={!name.trim()}
                    >
                        <span className="button-text">履歴を見る</span>
                        <span className="button-icon">👁️</span>
                    </button>
                </form>

                <p className="disclaimer">
                    ※ これはジョークアプリです。実際の検索履歴は取得しません。
                </p>
            </div>
        </div>
    )
}

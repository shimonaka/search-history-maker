import { useState, useEffect } from 'react'
import './LoadingScreen.css'

const LOADING_MESSAGES = [
    '履歴を解析しています',
    'ブラウザ履歴を取得中...',
    'シークレットモードを突破中...',
    '消したはずの履歴を復元中...',
    '闇を暴いています...'
]

export default function LoadingScreen() {
    const [messageIndex, setMessageIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setMessageIndex(prev => (prev + 1) % LOADING_MESSAGES.length)
        }, 400)

        return () => clearInterval(interval)
    }, [])

    return (
        <div className="loading-screen">
            <div className="loading-container">
                <div className="loading-icon">
                    <span className="icon-main">🔍</span>
                    <div className="loading-ring"></div>
                </div>

                <p className="loading-message">
                    {LOADING_MESSAGES[messageIndex]}
                </p>

                <div className="loading-dots">
                    <span className="dot"></span>
                    <span className="dot"></span>
                    <span className="dot"></span>
                </div>
            </div>
        </div>
    )
}

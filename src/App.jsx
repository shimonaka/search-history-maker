import { useState } from 'react'
import InputScreen from './components/InputScreen'
import LoadingScreen from './components/LoadingScreen'
import ResultScreen from './components/ResultScreen'
import { generateSearchHistory } from './utils/generator'
import './App.css'

function App() {
    const [screen, setScreen] = useState('input') // 'input' | 'loading' | 'result'
    const [result, setResult] = useState(null)
    const [userName, setUserName] = useState('')

    const handleSubmit = (name) => {
        setUserName(name)
        setScreen('loading')

        // ローディング演出後に結果を表示
        setTimeout(() => {
            const historyResult = generateSearchHistory(name)
            setResult(historyResult)
            setScreen('result')
        }, 2000)
    }

    const handleReset = () => {
        setScreen('input')
        setResult(null)
        setUserName('')
    }

    return (
        <div className="app">
            <div className="background-effects">
                <div className="scanline"></div>
            </div>

            {screen === 'input' && <InputScreen onSubmit={handleSubmit} />}
            {screen === 'loading' && <LoadingScreen />}
            {screen === 'result' && (
                <ResultScreen
                    result={result}
                    name={userName}
                    onReset={handleReset}
                />
            )}
        </div>
    )
}

export default App

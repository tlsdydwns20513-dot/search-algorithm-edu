import { useState } from 'react'
import './Section.css'

interface HillClimbingSectionProps {
  onComplete: () => void;
}

// 8-퍼즐 상태
type PuzzleState = number[][]

export default function HillClimbingSection({ onComplete }: HillClimbingSectionProps) {
  const goalState: PuzzleState = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 0]
  ]

  const [currentState, setCurrentState] = useState<PuzzleState>([
    [1, 2, 3],
    [4, 0, 6],
    [7, 5, 8]
  ])

  const [step, setStep] = useState(0)
  const [message, setMessage] = useState('초기 상태')

  // 평가 함수: 올바른 위치에 있는 타일의 개수
  const evaluate = (state: PuzzleState): number => {
    let count = 0
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (state[i][j] !== 0 && state[i][j] === goalState[i][j]) {
          count++
        }
      }
    }
    return count
  }

  const currentScore = evaluate(currentState)
  const maxScore = 8

  const steps = [
    {
      state: [[1, 2, 3], [4, 0, 6], [7, 5, 8]],
      score: 6,
      message: '초기 상태: 6개의 타일이 올바른 위치'
    },
    {
      state: [[1, 2, 3], [4, 5, 6], [7, 0, 8]],
      score: 7,
      message: '5를 이동: 7개의 타일이 올바른 위치 (평가값 증가!)'
    },
    {
      state: [[1, 2, 3], [4, 5, 6], [7, 8, 0]],
      score: 8,
      message: '8을 이동: 목표 상태 도달! 모든 타일이 올바른 위치'
    }
  ]

  const nextStep = () => {
    if (step < steps.length - 1) {
      const nextStep = step + 1
      setStep(nextStep)
      setCurrentState(steps[nextStep].state)
      setMessage(steps[nextStep].message)
    }
  }

  const prevStep = () => {
    if (step > 0) {
      const prevStep = step - 1
      setStep(prevStep)
      setCurrentState(steps[prevStep].state)
      setMessage(steps[prevStep].message)
    }
  }

  const reset = () => {
    setStep(0)
    setCurrentState(steps[0].state)
    setMessage(steps[0].message)
  }

  return (
    <div className="section">
      <h2 className="section-title">언덕 등반 탐색 (Hill Climbing)</h2>

      <div className="content-card">
        <h3>언덕 등반 탐색이란?</h3>
        <p>
          언덕 등반 탐색은 현재 지점에서 <strong>함숫값이 가장 좋은 주변 지점</strong>을 
          하나씩 선택해서 확장하는 탐색 방법입니다.
        </p>
        <p>
          이는 <strong>그리디 알고리즘(Greedy Algorithm)</strong>의 일종으로, 
          매 단계마다 가장 좋아 보이는 선택을 합니다.
        </p>
      </div>

      <div className="content-card">
        <h3>8-퍼즐 예시</h3>
        <p>
          초기 상태와 목표 상태를 비교하여 <strong>같은 위치에 있는 조각의 개수</strong>를 
          평가 함수로 사용합니다.
        </p>

        <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', margin: '2rem 0', flexWrap: 'wrap' }}>
          <div>
            <h4 style={{ textAlign: 'center', marginBottom: '1rem' }}>현재 상태</h4>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(3, 80px)', 
              gap: '5px',
              background: '#f0f0f0',
              padding: '10px',
              borderRadius: '8px'
            }}>
              {currentState.flat().map((num, idx) => (
                <div
                  key={idx}
                  style={{
                    width: '80px',
                    height: '80px',
                    background: num === 0 ? '#fff' : '#667eea',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem',
                    fontWeight: 'bold',
                    borderRadius: '6px',
                    boxShadow: num === 0 ? 'none' : '0 2px 4px rgba(0,0,0,0.2)'
                  }}
                >
                  {num === 0 ? '' : num}
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: '1rem', fontWeight: 'bold', color: '#667eea' }}>
              평가값: {steps[step].score} / {maxScore}
            </div>
          </div>

          <div>
            <h4 style={{ textAlign: 'center', marginBottom: '1rem' }}>목표 상태</h4>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(3, 80px)', 
              gap: '5px',
              background: '#f0f0f0',
              padding: '10px',
              borderRadius: '8px'
            }}>
              {goalState.flat().map((num, idx) => (
                <div
                  key={idx}
                  style={{
                    width: '80px',
                    height: '80px',
                    background: num === 0 ? '#fff' : '#4caf50',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '2rem',
                    fontWeight: 'bold',
                    borderRadius: '6px',
                    boxShadow: num === 0 ? 'none' : '0 2px 4px rgba(0,0,0,0.2)'
                  }}
                >
                  {num === 0 ? '' : num}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'center', margin: '1rem 0', color: '#667eea', fontWeight: 'bold' }}>
          {message}
        </div>

        <div className="controls">
          <button className="control-btn" onClick={prevStep} disabled={step === 0}>
            이전
          </button>
          <button className="control-btn" onClick={nextStep} disabled={step === steps.length - 1}>
            다음
          </button>
          <button className="control-btn" onClick={reset}>
            처음으로
          </button>
        </div>

        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          단계: {step + 1} / {steps.length}
        </div>
      </div>

      <div className="content-card">
        <h3>언덕 등반 탐색의 한계</h3>
        <ul className="feature-list">
          <li>
            <strong>지역 최대값 (Local Maximum)</strong>
            <p>주변보다 높지만 전역 최대값이 아닌 지점에 갇힐 수 있습니다</p>
          </li>
          <li>
            <strong>고원 (Plateau)</strong>
            <p>평평한 지역에서 어느 방향으로 가야 할지 결정하기 어렵습니다</p>
          </li>
          <li>
            <strong>능선 (Ridge)</strong>
            <p>좁은 능선을 따라가기 어려워 최적해를 놓칠 수 있습니다</p>
          </li>
        </ul>
      </div>

      <button className="complete-btn" onClick={onComplete}>
        다음 단계로
      </button>
    </div>
  )
}

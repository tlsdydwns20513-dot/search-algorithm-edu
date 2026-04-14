import { useState } from 'react'
import './Section.css'
import './RiverCrossing.css'
import { RiverState } from '../types'

interface RiverCrossingSectionProps {
  onComplete: () => void;
}

const INITIAL_STATE: RiverState = {
  left: ['농부', '늑대', '염소', '양배추'],
  right: [],
  boatOnLeft: true,
}

export default function RiverCrossingSection({ onComplete }: RiverCrossingSectionProps) {
  const [state, setState] = useState<RiverState>(INITIAL_STATE)
  const [message, setMessage] = useState('')
  const [moves, setMoves] = useState(0)

  const isValidState = (newState: RiverState): boolean => {
    const checkSide = (side: string[]) => {
      if (side.includes('늑대') && side.includes('염소') && !side.includes('농부')) {
        return false
      }
      if (side.includes('염소') && side.includes('양배추') && !side.includes('농부')) {
        return false
      }
      return true
    }

    return checkSide(newState.left) && checkSide(newState.right)
  }

  const moveItem = (item: string) => {
    const from = state.boatOnLeft ? state.left : state.right
    const to = state.boatOnLeft ? state.right : state.left

    if (!from.includes(item)) {
      setMessage('이 항목은 현재 배가 있는 쪽에 없습니다!')
      return
    }

    const newState: RiverState = {
      left: state.boatOnLeft
        ? state.left.filter(i => i !== item && i !== '농부')
        : [...state.left, item, '농부'],
      right: state.boatOnLeft
        ? [...state.right, item, '농부']
        : state.right.filter(i => i !== item && i !== '농부'),
      boatOnLeft: !state.boatOnLeft,
    }

    if (!isValidState(newState)) {
      setMessage('❌ 잘못된 이동입니다! 늑대가 염소를 먹거나 염소가 양배추를 먹게 됩니다.')
      return
    }

    setState(newState)
    setMoves(moves + 1)
    setMessage('✓ 성공적으로 이동했습니다!')

    if (newState.right.length === 4) {
      setMessage(`🎉 축하합니다! ${moves + 1}번의 이동으로 문제를 해결했습니다!`)
    }
  }

  const moveFarmerAlone = () => {
    const newState: RiverState = {
      left: state.boatOnLeft
        ? state.left.filter(i => i !== '농부')
        : [...state.left, '농부'],
      right: state.boatOnLeft
        ? [...state.right, '농부']
        : state.right.filter(i => i !== '농부'),
      boatOnLeft: !state.boatOnLeft,
    }

    if (!isValidState(newState)) {
      setMessage('❌ 잘못된 이동입니다! 늑대가 염소를 먹거나 염소가 양배추를 먹게 됩니다.')
      return
    }

    setState(newState)
    setMoves(moves + 1)
    setMessage('✓ 농부만 이동했습니다.')
  }

  const reset = () => {
    setState(INITIAL_STATE)
    setMessage('')
    setMoves(0)
  }

  const currentSide = state.boatOnLeft ? state.left : state.right
  const availableItems = currentSide.filter(item => item !== '농부')

  return (
    <div className="section">
      <h2 className="section-title">강 건너기 문제</h2>

      <div className="content-card">
        <h3>문제 설명</h3>
        <p>
          농부가 늑대, 염소, 양배추를 데리고 강을 건너려고 합니다. 
          배는 농부와 한 가지 물건만 태울 수 있습니다.
        </p>
        <p>
          <strong>제약 조건:</strong>
        </p>
        <ul>
          <li>농부가 없을 때 늑대와 염소를 함께 두면 늑대가 염소를 먹습니다</li>
          <li>농부가 없을 때 염소와 양배추를 함께 두면 염소가 양배추를 먹습니다</li>
        </ul>
      </div>

      <div className="content-card">
        <h3>직접 해결해보기</h3>
        <p>이동 횟수: {moves}</p>
        
        <div className="river-container">
          <div className="river-side">
            <h4>왼쪽 강둑</h4>
            <div className="items">
              {state.left.map((item, idx) => (
                <div key={idx} className="item">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="river">
            <div className={`boat ${state.boatOnLeft ? 'left' : 'right'}`}>
              🚣 배
            </div>
          </div>

          <div className="river-side">
            <h4>오른쪽 강둑</h4>
            <div className="items">
              {state.right.map((item, idx) => (
                <div key={idx} className="item">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        {message && (
          <div className={`message ${message.includes('❌') ? 'error' : 'success'}`}>
            {message}
          </div>
        )}

        <div className="controls">
          {availableItems.map(item => (
            <button
              key={item}
              className="control-btn"
              onClick={() => moveItem(item)}
            >
              {item} 이동
            </button>
          ))}
          <button className="control-btn" onClick={moveFarmerAlone}>
            농부만 이동
          </button>
          <button className="control-btn" onClick={reset}>
            초기화
          </button>
        </div>
      </div>

      <button className="complete-btn" onClick={onComplete}>
        다음 단계로
      </button>
    </div>
  )
}

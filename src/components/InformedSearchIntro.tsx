import './Section.css'

interface InformedSearchIntroProps {
  onComplete: () => void;
}

export default function InformedSearchIntro({ onComplete }: InformedSearchIntroProps) {
  return (
    <div className="section">
      <h2 className="section-title">정보 이용 탐색 (휴리스틱 탐색)</h2>

      <div className="content-card">
        <h3>정보 이용 탐색이란?</h3>
        <p>
          정보 이용 탐색은 <strong>경험이나 지식</strong>을 바탕으로 판단하여 
          결정하는 탐색 방법입니다. 이를 <strong>휴리스틱(Heuristic) 탐색</strong>이라고도 합니다.
        </p>
      </div>

      <div className="content-card">
        <h3>왜 필요한가?</h3>
        <ul className="feature-list">
          <li>
            <strong>시간 절약</strong>
            <p>정해진 시간 안에 모든 탐색을 완료하지 못할 때 유용합니다</p>
          </li>
          <li>
            <strong>효율적인 탐색</strong>
            <p>도메인 지식을 활용하여 불필요한 탐색을 줄입니다</p>
          </li>
          <li>
            <strong>실용적인 해결책</strong>
            <p>현실적인 범위 안에서 만족할 수 있는 근삿값을 찾습니다</p>
          </li>
        </ul>
      </div>

      <div className="content-card">
        <h3>특징</h3>
        <div style={{ background: '#fff3cd', padding: '1rem', borderRadius: '6px', marginBottom: '1rem' }}>
          <strong>⚠️ 주의:</strong> 정보 이용 탐색은 <strong>최적의 정답을 보장하지 않습니다</strong>. 
          이전 경험이나 지식의 정보에 근거하기 때문입니다.
        </div>
        <p>
          하지만 현실적인 시간 제약 내에서 <strong>만족할 만한 해결책</strong>을 
          빠르게 찾을 수 있다는 장점이 있습니다.
        </p>
      </div>

      <div className="content-card">
        <h3>평가 함수 (Evaluation Function)</h3>
        <p>
          정보 이용 탐색의 핵심은 <strong>평가 함수</strong>입니다. 
          평가 함수는 각 상태가 목표에 얼마나 가까운지를 수치로 나타냅니다.
        </p>
        <p>
          좋은 평가 함수를 설계하는 것이 정보 이용 탐색의 성능을 결정합니다.
        </p>
      </div>

      <div className="content-card">
        <h3>정보 이용 탐색의 종류</h3>
        <ul className="feature-list">
          <li>
            <strong>언덕 등반 탐색 (Hill Climbing)</strong>
            <p>현재 위치에서 가장 좋은 이웃을 선택하는 그리디 방법</p>
          </li>
          <li>
            <strong>최상 우선 탐색 (Best-First Search)</strong>
            <p>Open/Close 리스트를 사용하여 더 체계적으로 탐색</p>
          </li>
          <li>
            <strong>A* 알고리즘</strong>
            <p>실제 비용과 휴리스틱을 결합한 최적화된 탐색</p>
          </li>
        </ul>
      </div>

      <button className="complete-btn" onClick={onComplete}>
        다음 단계로
      </button>
    </div>
  )
}

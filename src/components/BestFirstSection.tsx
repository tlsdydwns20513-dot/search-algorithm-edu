import { useState } from 'react'
import './Section.css'
import GraphVisualization from './GraphVisualization'
import { Node, Edge } from '../types'

interface BestFirstSectionProps {
  onComplete: () => void;
}

export default function BestFirstSection({ onComplete }: BestFirstSectionProps) {
  const [step, setStep] = useState(0)

  const nodes: Node[] = [
    { id: 'S', label: 'S', x: 100, y: 150, heuristic: 7 },
    { id: 'A', label: 'A', x: 250, y: 100, heuristic: 5 },
    { id: 'B', label: 'B', x: 250, y: 200, heuristic: 6 },
    { id: 'C', label: 'C', x: 400, y: 50, heuristic: 4 },
    { id: 'D', label: 'D', x: 400, y: 150, heuristic: 2 },
    { id: 'E', label: 'E', x: 400, y: 250, heuristic: 5 },
    { id: 'G', label: 'G', x: 550, y: 150, heuristic: 0 },
  ]

  const edges: Edge[] = [
    { from: 'S', to: 'A' },
    { from: 'S', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'A', to: 'D' },
    { from: 'B', to: 'E' },
    { from: 'D', to: 'G' },
    { from: 'C', to: 'G' },
  ]

  const steps = [
    {
      openList: ['S'],
      closedList: [],
      current: 'S',
      message: '시작: Open List에 S 추가'
    },
    {
      openList: ['A', 'B'],
      closedList: ['S'],
      current: 'A',
      message: 'S 확장: A(h=5), B(h=6) 추가. A가 최선이므로 선택'
    },
    {
      openList: ['C', 'D', 'B'],
      closedList: ['S', 'A'],
      current: 'D',
      message: 'A 확장: C(h=4), D(h=2) 추가. D가 최선이므로 선택'
    },
    {
      openList: ['G', 'C', 'B'],
      closedList: ['S', 'A', 'D'],
      current: 'G',
      message: 'D 확장: G(h=0) 추가. G가 목표 노드이므로 탐색 종료!'
    }
  ]

  const currentStep = steps[step]
  const visualNodes = nodes.map(node => ({
    ...node,
    visited: currentStep.closedList.includes(node.id),
    current: currentStep.current === node.id,
    inPath: step === steps.length - 1 && ['S', 'A', 'D', 'G'].includes(node.id),
  }))

  const nextStep = () => {
    if (step < steps.length - 1) {
      setStep(step + 1)
    }
  }

  const prevStep = () => {
    if (step > 0) {
      setStep(step - 1)
    }
  }

  const reset = () => {
    setStep(0)
  }

  return (
    <div className="section">
      <h2 className="section-title">최상 우선 탐색 (Best-First Search)</h2>

      <div className="content-card">
        <h3>최상 우선 탐색이란?</h3>
        <p>
          최상 우선 탐색은 <strong>평가 함수</strong>와 함께 
          <strong> Open List</strong>와 <strong>Close List</strong>를 사용하는 탐색 방법입니다.
        </p>
        <p>
          Open List에서 <strong>평가 함숫값이 가장 좋은 노드</strong>를 선택하여 확장합니다.
        </p>
      </div>

      <div className="content-card">
        <h3>언덕 등반과의 차이</h3>
        <div style={{ background: '#e3f2fd', padding: '1rem', borderRadius: '6px', marginBottom: '1rem' }}>
          <strong>핵심 차이점:</strong> 최상 우선 탐색은 <strong>선택되지 못한 노드도 다시 고려</strong>합니다.
          언덕 등반은 한 번 지나친 노드를 다시 보지 않지만, 최상 우선 탐색은 Open List에 보관하여 
          나중에 더 좋은 선택이 될 수 있습니다.
        </div>
      </div>

      <div className="content-card">
        <h3>시각화</h3>
        <p>
          각 노드의 h 값은 목표까지의 추정 거리(휴리스틱)입니다. 
          값이 작을수록 목표에 가깝습니다.
        </p>

        <div className="visualization-container">
          <GraphVisualization
            nodes={visualNodes}
            edges={edges}
            width={700}
            height={300}
          />
        </div>

        <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', margin: '1rem 0', flexWrap: 'wrap' }}>
          <div style={{ background: '#fff3cd', padding: '1rem', borderRadius: '6px', flex: 1, minWidth: '200px' }}>
            <strong>Open List:</strong>
            <div style={{ marginTop: '0.5rem' }}>
              {currentStep.openList.length > 0 ? currentStep.openList.join(', ') : '(비어있음)'}
            </div>
          </div>
          <div style={{ background: '#d1ecf1', padding: '1rem', borderRadius: '6px', flex: 1, minWidth: '200px' }}>
            <strong>Close List:</strong>
            <div style={{ marginTop: '0.5rem' }}>
              {currentStep.closedList.length > 0 ? currentStep.closedList.join(', ') : '(비어있음)'}
            </div>
          </div>
        </div>

        <div style={{ textAlign: 'center', margin: '1rem 0', color: '#667eea', fontWeight: 'bold' }}>
          {currentStep.message}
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
        <h3>의사 코드 (Pseudocode)</h3>
        <div className="code-block">
          <code>
            <span className="function">BestFirstSearch</span>(start, goal) {'{\n'}
            {'  '}openList = [start]{'\n'}
            {'  '}closedList = []{'\n'}
            {'\n'}
            {'  '}<span className="keyword">while</span> openList is not empty {'{\n'}
            {'    '}<span className="comment">// Open List에서 평가값이 가장 좋은 노드 선택</span>{'\n'}
            {'    '}current = node in openList with lowest h(n){'\n'}
            {'    '}remove current from openList{'\n'}
            {'    '}add current to closedList{'\n'}
            {'\n'}
            {'    '}<span className="keyword">if</span> current == goal {'{\n'}
            {'      '}<span className="keyword">return</span> success{'\n'}
            {'    }'}{'\n'}
            {'\n'}
            {'    '}<span className="comment">// 현재 노드의 이웃들을 Open List에 추가</span>{'\n'}
            {'    '}<span className="keyword">for each</span> neighbor of current {'{\n'}
            {'      '}<span className="keyword">if</span> neighbor not in closedList {'{\n'}
            {'        '}<span className="keyword">if</span> neighbor not in openList {'{\n'}
            {'          '}add neighbor to openList{'\n'}
            {'        }'}{'\n'}
            {'      }'}{'\n'}
            {'    }'}{'\n'}
            {'  }'}{'\n'}
            {'  '}<span className="keyword">return</span> failure{'\n'}
            {'}'}
          </code>
        </div>
      </div>

      <div className="content-card">
        <h3>한계</h3>
        <p>
          최상 우선 탐색의 성능은 <strong>평가 함수의 품질</strong>에 크게 의존합니다.
          좋지 않은 평가 함수를 사용하면 비효율적인 탐색이 될 수 있습니다.
        </p>
      </div>

      <button className="complete-btn" onClick={onComplete}>
        다음 단계로
      </button>
    </div>
  )
}

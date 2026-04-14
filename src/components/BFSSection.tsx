import { useState } from 'react'
import './Section.css'
import GraphVisualization from './GraphVisualization'
import { Node, Edge } from '../types'

interface BFSSectionProps {
  onComplete: () => void;
}

export default function BFSSection({ onComplete }: BFSSectionProps) {
  const [step, setStep] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const graphNodes: Node[] = [
    { id: 'S', label: 'S', x: 100, y: 150 },
    { id: 'A', label: 'A', x: 250, y: 100 },
    { id: 'B', label: 'B', x: 250, y: 200 },
    { id: 'C', label: 'C', x: 400, y: 50 },
    { id: 'D', label: 'D', x: 400, y: 150 },
    { id: 'E', label: 'E', x: 400, y: 250 },
    { id: 'G', label: 'G', x: 550, y: 150 },
  ]

  const graphEdges: Edge[] = [
    { from: 'S', to: 'A' },
    { from: 'S', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'A', to: 'D' },
    { from: 'B', to: 'E' },
    { from: 'D', to: 'G' },
  ]

  const bfsSteps = [
    { visited: [], current: 'S', level: 0, message: '레벨 0: 시작 노드 S' },
    { visited: ['S'], current: 'A', level: 1, message: '레벨 1: S의 자식들 탐색 (A, B)' },
    { visited: ['S', 'A'], current: 'B', level: 1, message: '레벨 1: B 탐색' },
    { visited: ['S', 'A', 'B'], current: 'C', level: 2, message: '레벨 2: A의 자식들 탐색 (C, D)' },
    { visited: ['S', 'A', 'B', 'C'], current: 'D', level: 2, message: '레벨 2: D 탐색' },
    { visited: ['S', 'A', 'B', 'C', 'D'], current: 'E', level: 2, message: '레벨 2: B의 자식 E 탐색' },
    { visited: ['S', 'A', 'B', 'C', 'D', 'E'], current: 'G', level: 3, message: '레벨 3: 목표 노드 G 도달!' },
  ]

  const currentStep = bfsSteps[step]
  const visualNodes = graphNodes.map(node => ({
    ...node,
    visited: currentStep.visited.includes(node.id),
    current: currentStep.current === node.id,
    inPath: step === bfsSteps.length - 1 && ['S', 'A', 'D', 'G'].includes(node.id),
  }))

  const nextStep = () => {
    if (step < bfsSteps.length - 1) {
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

  const animate = () => {
    setIsAnimating(true)
    setStep(0)
    const interval = setInterval(() => {
      setStep(prev => {
        if (prev >= bfsSteps.length - 1) {
          clearInterval(interval)
          setIsAnimating(false)
          return prev
        }
        return prev + 1
      })
    }, 1000)
  }

  return (
    <div className="section">
      <h2 className="section-title">너비 우선 탐색 (BFS)</h2>

      <div className="content-card">
        <h3>BFS란?</h3>
        <p>
          너비 우선 탐색(Breadth-First Search)은 <strong>동일한 깊이의 모든 노드</strong>를 
          먼저 탐색한 후 다음 레벨로 이동하는 방법입니다.
        </p>
        <p>
          레벨별로 탐색하기 때문에 <strong>최단 경로</strong>를 보장합니다.
        </p>
      </div>

      <div className="content-card">
        <h3>웹 페이지 크롤링 예시</h3>
        <p>
          BFS는 웹 크롤러가 링크를 따라가며 페이지를 탐색하는 방식과 유사합니다.
          같은 깊이의 모든 페이지를 먼저 방문합니다.
        </p>
        
        <div className="visualization-container">
          <GraphVisualization
            nodes={visualNodes}
            edges={graphEdges}
            width={700}
            height={300}
          />
        </div>

        <div style={{ textAlign: 'center', margin: '1rem 0', color: '#667eea', fontWeight: 'bold' }}>
          {currentStep.message}
        </div>

        <div className="controls">
          <button className="control-btn" onClick={prevStep} disabled={step === 0}>
            이전
          </button>
          <button className="control-btn" onClick={nextStep} disabled={step === bfsSteps.length - 1}>
            다음
          </button>
          <button className="control-btn" onClick={animate} disabled={isAnimating}>
            자동 재생
          </button>
          <button className="control-btn" onClick={reset}>
            처음으로
          </button>
        </div>

        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          단계: {step + 1} / {bfsSteps.length}
        </div>
      </div>

      <div className="content-card">
        <h3>BFS 코드 예시 (TypeScript)</h3>
        <div className="code-block">
          <code>
            <span className="keyword">function</span> <span className="function">bfs</span>(start: Node, goal: string) {'{\n'}
            {'  '}<span className="keyword">const</span> queue: Node[] = [start]{'\n'}
            {'  '}<span className="keyword">const</span> visited = <span className="keyword">new</span> Set&lt;string&gt;(){'\n'}
            {'  '}visited.add(start.id){'\n'}
            {'\n'}
            {'  '}<span className="keyword">while</span> (queue.length &gt; 0) {'{\n'}
            {'    '}<span className="keyword">const</span> current = queue.shift()!{'\n'}
            {'    '}console.log(<span className="string">`방문: ${'{'}current.id{'}'}`</span>){'\n'}
            {'\n'}
            {'    '}<span className="keyword">if</span> (current.id === goal) {'{\n'}
            {'      '}<span className="keyword">return</span> <span className="keyword">true</span>{'\n'}
            {'    }'}{'\n'}
            {'\n'}
            {'    '}<span className="comment">// 같은 레벨의 모든 자식을 큐에 추가</span>{'\n'}
            {'    '}<span className="keyword">for</span> (<span className="keyword">const</span> child <span className="keyword">of</span> current.children) {'{\n'}
            {'      '}<span className="keyword">if</span> (!visited.has(child.id)) {'{\n'}
            {'        '}visited.add(child.id){'\n'}
            {'        '}queue.push(child){'\n'}
            {'      }'}{'\n'}
            {'    }'}{'\n'}
            {'  }'}{'\n'}
            {'  '}<span className="keyword">return</span> <span className="keyword">false</span>{'\n'}
            {'}'}
          </code>
        </div>
      </div>

      <div className="content-card">
        <h3>DFS vs BFS 비교</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f5f5f5' }}>
              <th style={{ padding: '0.75rem', border: '1px solid #ddd' }}>특징</th>
              <th style={{ padding: '0.75rem', border: '1px solid #ddd' }}>DFS</th>
              <th style={{ padding: '0.75rem', border: '1px solid #ddd' }}>BFS</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>탐색 방식</td>
              <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>깊이 우선</td>
              <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>너비 우선</td>
            </tr>
            <tr>
              <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>자료구조</td>
              <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>스택 (재귀)</td>
              <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>큐</td>
            </tr>
            <tr>
              <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>최단 경로</td>
              <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>보장 안 함</td>
              <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>보장함</td>
            </tr>
            <tr>
              <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>메모리</td>
              <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>적음</td>
              <td style={{ padding: '0.75rem', border: '1px solid #ddd' }}>많음</td>
            </tr>
          </tbody>
        </table>
      </div>

      <button className="complete-btn" onClick={onComplete}>
        다음 단계로
      </button>
    </div>
  )
}

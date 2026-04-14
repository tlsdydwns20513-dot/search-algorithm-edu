import { useState } from 'react'
import './Section.css'
import GraphVisualization from './GraphVisualization'
import { Node, Edge } from '../types'

interface DFSSectionProps {
  onComplete: () => void;
}

export default function DFSSection({ onComplete }: DFSSectionProps) {
  const [step, setStep] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const mazeNodes: Node[] = [
    { id: 'S', label: 'S', x: 100, y: 100 },
    { id: 'A', label: 'A', x: 250, y: 100 },
    { id: 'B', label: 'B', x: 100, y: 200 },
    { id: 'C', label: 'C', x: 250, y: 200 },
    { id: 'D', label: 'D', x: 400, y: 100 },
    { id: 'E', label: 'E', x: 400, y: 200 },
    { id: 'G', label: 'G', x: 550, y: 150 },
  ]

  const mazeEdges: Edge[] = [
    { from: 'S', to: 'A' },
    { from: 'S', to: 'B' },
    { from: 'A', to: 'C' },
    { from: 'A', to: 'D' },
    { from: 'B', to: 'C' },
    { from: 'D', to: 'E' },
    { from: 'E', to: 'G' },
  ]

  const dfsSteps = [
    { visited: [], current: 'S', message: '시작 노드 S에서 출발' },
    { visited: ['S'], current: 'A', message: 'S의 첫 번째 자식 A로 이동' },
    { visited: ['S', 'A'], current: 'C', message: 'A의 첫 번째 자식 C로 이동' },
    { visited: ['S', 'A', 'C'], current: 'A', message: 'C는 막다른 길, A로 백트래킹' },
    { visited: ['S', 'A', 'C'], current: 'D', message: 'A의 다음 자식 D로 이동' },
    { visited: ['S', 'A', 'C', 'D'], current: 'E', message: 'D의 자식 E로 이동' },
    { visited: ['S', 'A', 'C', 'D', 'E'], current: 'G', message: '목표 노드 G 도달!' },
  ]

  const currentStep = dfsSteps[step]
  const visualNodes = mazeNodes.map(node => ({
    ...node,
    visited: currentStep.visited.includes(node.id),
    current: currentStep.current === node.id,
    inPath: step === dfsSteps.length - 1 && ['S', 'A', 'D', 'E', 'G'].includes(node.id),
  }))

  const nextStep = () => {
    if (step < dfsSteps.length - 1) {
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
        if (prev >= dfsSteps.length - 1) {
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
      <h2 className="section-title">깊이 우선 탐색 (DFS)</h2>

      <div className="content-card">
        <h3>DFS란?</h3>
        <p>
          깊이 우선 탐색(Depth-First Search)은 <strong>앞으로 계속 전진</strong>하는 탐색 방법입니다.
        </p>
        <p>
          막다른 길에 도달하면 <strong>되돌아가서(백트래킹)</strong> 다른 경로를 탐색합니다.
        </p>
      </div>

      <div className="content-card">
        <h3>미로 탐색 예시</h3>
        <p>
          DFS가 미로를 탐색하는 과정을 시각화했습니다. 
          노란색은 현재 탐색 중인 노드, 파란색은 이미 방문한 노드, 초록색은 최종 경로입니다.
        </p>
        
        <div className="visualization-container">
          <GraphVisualization
            nodes={visualNodes}
            edges={mazeEdges}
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
          <button className="control-btn" onClick={nextStep} disabled={step === dfsSteps.length - 1}>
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
          단계: {step + 1} / {dfsSteps.length}
        </div>
      </div>

      <div className="content-card">
        <h3>DFS 코드 예시 (TypeScript)</h3>
        <div className="code-block">
          <code>
            <span className="keyword">function</span> <span className="function">dfs</span>(node: Node, visited: Set&lt;string&gt;) {'{\n'}
            {'  '}<span className="comment">// 현재 노드 방문 처리</span>{'\n'}
            {'  '}visited.add(node.id){'\n'}
            {'  '}console.log(<span className="string">`방문: ${'{'}node.id{'}'}`</span>){'\n'}
            {'\n'}
            {'  '}<span className="comment">// 목표 노드 확인</span>{'\n'}
            {'  '}<span className="keyword">if</span> (node.id === <span className="string">'G'</span>) {'{\n'}
            {'    '}<span className="keyword">return</span> <span className="keyword">true</span>{'\n'}
            {'  }'}
            {'\n'}
            {'  '}<span className="comment">// 자식 노드들을 깊이 우선으로 탐색</span>{'\n'}
            {'  '}<span className="keyword">for</span> (<span className="keyword">const</span> child <span className="keyword">of</span> node.children) {'{\n'}
            {'    '}<span className="keyword">if</span> (!visited.has(child.id)) {'{\n'}
            {'      '}<span className="keyword">if</span> (dfs(child, visited)) {'{\n'}
            {'        '}<span className="keyword">return</span> <span className="keyword">true</span>{'\n'}
            {'      }'}{'\n'}
            {'    }'}{'\n'}
            {'  }'}{'\n'}
            {'  '}<span className="keyword">return</span> <span className="keyword">false</span>{'\n'}
            {'}'}
          </code>
        </div>
      </div>

      <div className="content-card">
        <h3>DFS의 특징</h3>
        <ul className="feature-list">
          <li>
            <strong>장점</strong>
            <p>메모리 사용량이 적고, 구현이 간단합니다</p>
          </li>
          <li>
            <strong>단점</strong>
            <p>최단 경로를 보장하지 않습니다. 더 간단한 경로를 놓칠 수 있습니다</p>
          </li>
        </ul>
      </div>

      <button className="complete-btn" onClick={onComplete}>
        다음 단계로
      </button>
    </div>
  )
}

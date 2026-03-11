import './App.css'
import CanvasShowcase from './CanvasShowcase' // 1. 아까 만든 컴포넌트 임포트

function App() {
  return (
    <div className="App">
      {/* 상단 헤더 영역 */}
      <header style={{ padding: '2rem 0' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
          AssemblyScript + React Canvas
        </h1>
        <p style={{ color: '#888' }}>
          고성능 WebAssembly 엔진으로 구동되는 캔버스 렌더링
        </p>
      </header>

      {/* 메인 캔버스 영역 */}
      <main style={{ display: 'flex', justifyContent: 'center', padding: '1rem' }}>
        <CanvasShowcase />
      </main>

      {/* 하단 정보 영역 */}
      <footer style={{ marginTop: '3rem', opacity: 0.6, fontSize: '0.9rem' }}>
        <p>Built with Vite + React + AssemblyScript</p>
      </footer>
    </div>
  )
}

export default App
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import ReactFlow, { 
  Background, 
  Controls, 
  useNodesState, 
  useEdgesState, 
  useReactFlow, 
  ReactFlowProvider,
  Handle,
  Position
} from 'reactflow'
import 'reactflow/dist/style.css'
const toolBtnBase = { padding: '8px 8px', borderRadius: 6, color: '#fff', fontWeight: 'bold', fontSize: 12, cursor: 'grab', textAlign: 'center', border: 'none' }
import Editor from 'react-simple-code-editor'
import Prism from 'prismjs'
import 'prismjs/components/prism-python'

// --- 1. BLOCK NODES (Scratch style) ---

function BlockNode({ data }) {
  const colors = { 
    'Frontend HTML': '#4C97FF', 'Dynamic Scroll': '#4C97FF', 'CSS Styling': '#4C97FF', 'Forms & Inputs': '#4C97FF',
    'Backend API': '#9966FF', 'Database Schema': '#FF6680', 'REST Routes': '#9966FF', 'Background Jobs': '#9966FF',
    'Authentication': '#FFBF00', 'Caching': '#FFBF00', 'Logging': '#FFBF00', 'Error Handling': '#FFBF00',
    'Constraint': '#444', 'Dockerfile': '#00C853', 'CI/CD Pipeline': '#00C853'
  }
  const bgColor = colors[data.label] || '#888'

  return (
        <div style={{ width: 160, padding: 8, borderRadius: 8, background: bgColor, color: '#fff', fontFamily: 'sans-serif', boxShadow: '0 4px 8px rgba(0,0,0,0.2)' }}>
      <Handle type="target" position={Position.Left} style={{ width: 10, height: 10, background: '#fff', border: '2px solid #555' }} />
      
      {/* UPDATED HEADER WITH DELETE BUTTON */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <div style={{ fontSize: 14, fontWeight: 'bold' }}>{data.label}</div>
        <button 
          className="nodrag" 
          onClick={() => data.onDelete()} 
          style={{ background: 'rgba(0,0,0,0.2)', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer', padding: '0 6px', fontSize: 14, lineHeight: '1' }}
        >
          ×
        </button>
      </div>

      <div className="nodrag">
        <textarea
          className="nodrag"
          value={data.text}
          onChange={e => data.onChange(e.target.value)}
          rows={3}
          placeholder="Add details..."
          style={{ width: '100%', resize: 'none', borderRadius: 4, border: 'none', padding: 4, fontSize: 12, outline: 'none', boxSizing: 'border-box' }}
        />
      </div>
      <Handle type="source" position={Position.Right} style={{ width: 10, height: 10, background: '#fff', border: '2px solid #555' }} />
    </div>
  )
}

function OutputNode({ data }) {
  const launchUrl = `http://localhost:4000/generated/${data.filename || 'index.html'}`
  const isOk = data.status && data.status.startsWith('ok')
  const isLoading = data.status === 'loading'

  return (
        <div style={{ width: 150, height: 140, padding: 8, borderRadius: 8, background: '#FFAB19', color: '#fff', fontFamily: 'sans-serif', boxShadow: '0 4px 8px rgba(0,0,0,0.2)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <Handle type="target" position={Position.Left} style={{ width: 10, height: 10, background: '#fff', border: '2px solid #555' }} />
      
      {isOk ? (
        <>
          <div style={{ fontSize: 20, marginBottom: 8 }}>✅</div>
          <div style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 5 }}>Task Completed</div>
          <div style={{ fontSize: 11, marginBottom: 15, opacity: 0.9, wordBreak: 'break-all' }}>
            dummy-repo/{data.filename}
          </div>
          <button 
            className="nodrag"
            onClick={() => window.open(launchUrl, '_blank')} 
            style={{ padding: '10px 20px', fontSize: 14, fontWeight: 'bold', background: '#fff', color: '#FFAB19', border: 'none', borderRadius: 6, cursor: 'pointer' }}
          >
            Launch App
          </button>
        </>
      ) : isLoading ? (
        <div style={{ fontSize: 14 }}>Generating with IBM Bob...</div>
      ) : (
        <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)' }}>Waiting for blocks...</div>
      )}
    </div>
  )
}

const nodeTypes = { blockNode: BlockNode, outputNode: OutputNode }

// --- 2. MAIN APP LOGIC ---

function App() {
  const [code, setCode] = useState('')
  const [status, setStatus] = useState('idle')

  const [nodes, setNodes, onNodesChange] = useNodesState([
    { id: 'output-1', type: 'outputNode', position: { x: 600, y: 150 }, data: { code: '' } }
  ])

  const [edges, setEdges, onEdgesChange] = useEdgesState([])
  const { screenToFlowPosition } = useReactFlow()

  const [currentFilename, setCurrentFilename] = useState('')

  useEffect(() => {
    setNodes(nds => nds.map(n => {
      if (n.id === 'output-1') return { ...n, data: { ...n.data, code: code, filename: currentFilename, status: status } }
      return n
    }))
  }, [code, currentFilename, status, setNodes])

  // --- DRAG AND DROP ---
  const onDragOver = useCallback((event) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  const onDrop = useCallback((event) => {
    event.preventDefault()
    const type = event.dataTransfer.getData('application/reactflow')
    if (!type) return

    const position = screenToFlowPosition({ x: event.clientX, y: event.clientY })
    const newNodeId = `block-${Date.now()}`

    const newNode = {
      id: newNodeId,
      type: 'blockNode',
      position,
      data: { 
        label: type, 
        text: '', 
        onChange: (val) => {
          setNodes(nds => nds.map(n => n.id === newNodeId ? { ...n, data: { ...n.data, text: val } } : n))
        },
        // ADD THIS DELETE FUNCTION:
        onDelete: () => {
          setNodes(nds => nds.filter(n => n.id !== newNodeId))
          setEdges(eds => eds.filter(e => e.source !== newNodeId && e.target !== newNodeId))
        }
      }
    }

    setNodes(nds => nds.concat(newNode))
    setEdges(eds => eds.concat({ 
      id: `e-${newNodeId}-output`, 
      source: newNodeId, 
      target: 'output-1', 
      animated: true, 
      style: { stroke: '#555', strokeWidth: 3 } 
    }))
  }, [screenToFlowPosition, setNodes, setEdges])

  // --- BOB INTEGRATION (SMART PROMPTS) ---
  const sendRequest = useCallback(async () => {
    setStatus('loading')
    try {
      const blockNodes = nodes.filter(n => n.type === 'blockNode')
      if (blockNodes.length === 0) {
        window.alert('Please drag a block onto the canvas first!')
        setStatus('idle')
        return
      }

      // Smart prompt based on block types
      let featureParts = []
      let constraintParts = []

      blockNodes.forEach(n => {
        // Handle Constraints separately
        if (n.data.label === 'Constraint') {
          constraintParts.push(n.data.text || 'No constraints specified')
          return
        }

        // Handle Features
        let instruction = ''
        if (n.data.label === 'Frontend HTML' || n.data.label === 'Dynamic Scroll') {
          instruction = `A frontend HTML/CSS interface with ${n.data.label} features (${n.data.text || 'No details'}). Output ONLY raw HTML.`
        } else if (n.data.label === 'Backend API') {
          instruction = `A backend API using Python Flask (${n.data.text || 'No details'}). Output ONLY Python code.`
        } else if (n.data.label === 'Database') {
          instruction = `A database model using Python SQLAlchemy (${n.data.text || 'No details'}). Output ONLY Python code.`
        } else if (n.data.label === 'Authentication') {
          instruction = `JWT Authentication logic.`
        } else {
          // Generic fallback for any new dummy blocks added
          instruction = `${n.data.label} implementation (${n.data.text || 'No details'}). Output ONLY relevant code.`
        }
        featureParts.push(instruction)
      })

      // Build final prompt
      let prompt = `Build an application with these components: ${featureParts.join(', ')}`
      if (constraintParts.length > 0) {
        prompt += `. Strict constraints you MUST follow: ${constraintParts.join(', ')}`
      }


      const res = await fetch('http://localhost:4000/implement-live', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ feature: prompt, constraint: 'None' }),
      })
      
      const json = await res.json()
      if (res.ok && json.code) {
        setCode(json.code)
        setCurrentFilename(json.filename)
        setStatus(`ok - Saved to dummy-repo/${json.filename}`)
      } else {
        window.alert(json.error || 'Request failed')
        setStatus('error')
      }
    } catch (err) {
      window.alert(String(err))
      setStatus('error')
    }
  }, [nodes])

  // --- 3. RENDER ---
  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'row', background: '#f0f0f0', fontFamily: 'sans-serif' }}>
      

      {/* LEFT TOOLBOX */}
      <div style={{ width: 200, background: '#2d2d2d', padding: 15, display: 'flex', flexDirection: 'column', gap: 6, overflowY: 'auto' }}>
        <div style={{ color: '#fff', fontWeight: 'bold', fontSize: 16, marginBottom: 5 }}>Stack</div>
        
        <div draggable onDragStart={(e) => e.dataTransfer.setData('application/reactflow', 'Constraint')} style={{ ...toolBtnBase, border: '2px dashed #888', background: '#444' }}>⚠️ Constraint</div>

        <div style={{ color: '#aaa', fontSize: 10, marginTop: 8, marginBottom: -2 }}>FRONTEND</div>
        <div draggable onDragStart={(e) => e.dataTransfer.setData('application/reactflow', 'Frontend HTML')} style={{ ...toolBtnBase, background: '#4C97FF' }}>Base HTML</div>
        <div draggable onDragStart={(e) => e.dataTransfer.setData('application/reactflow', 'Dynamic Scroll')} style={{ ...toolBtnBase, background: '#4C97FF' }}>Dynamic Scroll</div>
        <div draggable onDragStart={(e) => e.dataTransfer.setData('application/reactflow', 'Forms & Inputs')} style={{ ...toolBtnBase, background: '#4C97FF' }}>Forms & Inputs</div>

        <div style={{ color: '#aaa', fontSize: 10, marginTop: 8, marginBottom: -2 }}>BACKEND</div>
        <div draggable onDragStart={(e) => e.dataTransfer.setData('application/reactflow', 'Backend API')} style={{ ...toolBtnBase, background: '#9966FF' }}>Base Flask API</div>
        <div draggable onDragStart={(e) => e.dataTransfer.setData('application/reactflow', 'REST Routes')} style={{ ...toolBtnBase, background: '#9966FF' }}>REST Routes</div>
        <div draggable onDragStart={(e) => e.dataTransfer.setData('application/reactflow', 'Database Schema')} style={{ ...toolBtnBase, background: '#FF6680' }}>Database Schema</div>
        <div draggable onDragStart={(e) => e.dataTransfer.setData('application/reactflow', 'Background Jobs')} style={{ ...toolBtnBase, background: '#9966FF' }}>Background Jobs</div>

        <div style={{ color: '#aaa', fontSize: 10, marginTop: 8, marginBottom: -2 }}>SERVICES</div>
        <div draggable onDragStart={(e) => e.dataTransfer.setData('application/reactflow', 'Authentication')} style={{ ...toolBtnBase, background: '#FFBF00', color: '#000' }}>Authentication</div>
        <div draggable onDragStart={(e) => e.dataTransfer.setData('application/reactflow', 'Error Handling')} style={{ ...toolBtnBase, background: '#FFBF00', color: '#000' }}>Error Handling</div>
        <div draggable onDragStart={(e) => e.dataTransfer.setData('application/reactflow', 'Logging')} style={{ ...toolBtnBase, background: '#FFBF00', color: '#000' }}>Logging</div>

        <div style={{ color: '#aaa', fontSize: 10, marginTop: 8, marginBottom: -2 }}>DEVOPS</div>
        <div draggable onDragStart={(e) => e.dataTransfer.setData('application/reactflow', 'Dockerfile')} style={{ ...toolBtnBase, background: '#00C853' }}>Dockerfile</div>
        <div draggable onDragStart={(e) => e.dataTransfer.setData('application/reactflow', 'CI/CD Pipeline')} style={{ ...toolBtnBase, background: '#00C853' }}>CI/CD Pipeline</div>
      </div>

      {/* RIGHT CANVAS */}
      <div style={{ flex: 1, position: 'relative' }}>
        <div style={{ position: 'absolute', top: 12, left: 12, zIndex: 20, padding: 8, border: '1px solid #ccc', borderRadius: 8, display: 'flex', gap: 8, alignItems: 'center', background: 'rgba(255,255,255,0.9)' }}>
          <button onClick={sendRequest} style={{ padding: '6px 12px', borderRadius: 8, color: '#fff', fontWeight: 'bold', fontSize: 14, cursor: 'pointer', border: 'none', background: '#238636' }}>
            Generate Live
          </button>
          <div style={{ color: '#555', fontSize: 12 }}>Status: {status}</div>
        </div>

        <div style={{ width: '100%', height: '100%' }} onDragOver={onDragOver} onDrop={onDrop}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            fitView
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
          >
            <Background color="#ccc" gap={20} />
            <Controls />
          </ReactFlow>
        </div>
      </div>
    </div>
  )
}

// --- 4. WRAPPER (CRITICAL FOR DRAG & DROP) ---
export default function AppWrapper() {
  return (
    <ReactFlowProvider>
      <App />
    </ReactFlowProvider>
  )
}
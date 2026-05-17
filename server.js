const express = require('express')
const { spawn } = require('child_process')
const fs = require('fs')
const path = require('path')

const app = express()
app.use(express.json())
app.use('/generated', express.static(path.join(__dirname, '../dummy-repo')))

// Simple CORS for local dev
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.sendStatus(200)
  next()
})

const PREBAKED_PATH = path.join(__dirname, 'prebaked.json')
let prebaked = { presets: [] }
try {
  prebaked = JSON.parse(fs.readFileSync(PREBAKED_PATH, 'utf8'))
} catch (e) {
  console.warn('prebaked.json not found or invalid; continue with empty presets')
}

function extractCleanCode(stdout) {
  // Try to find ANY code block (python, html, etc.)
  const codeBlockMatch = stdout.match(/```(?:python|html)?\s*([\s\S]*?)```/i)
  if (codeBlockMatch && codeBlockMatch[1]) {
    return codeBlockMatch[1].trim()
  }

  // Fallback: find python function
  const defIndex = stdout.indexOf('def ')
  if (defIndex !== -1) {
    return stdout.slice(defIndex).trim()
  }

  // Fallback: find HTML tag
  const htmlIndex = stdout.indexOf('<!DOCTYPE') || stdout.indexOf('<html')
  if (htmlIndex !== -1) {
    return stdout.slice(htmlIndex).trim()
  }

  return null
}

function runBobCommand(feature, constraint, timeoutMs) {
  return new Promise((resolve, reject) => {
    const prompt = `Implement the following: ${feature}. Strict constraint: ${constraint}. Do NOT use any tools. Output ONLY the raw code, no explanations.`
    const child = spawn('bob', [prompt], { shell: true, cwd: path.join(__dirname, '../dummy-repo'), windowsHide: true })
    let stdout = ''
    let stderr = ''
    let finished = false

    const timeoutId = setTimeout(() => {
      if (finished) return
      finished = true
      child.kill()
      reject(new Error('Bob Shell timed out after 120 seconds'))
    }, timeoutMs)

    child.stdout.on('data', chunk => {
      stdout += chunk.toString()
    })

    child.stderr.on('data', chunk => {
      stderr += chunk.toString()
    })

    child.on('error', err => {
      if (finished) return
      finished = true
      clearTimeout(timeoutId)
      reject(err)
    })

    child.on('close', code => {
      if (finished) return
      finished = true
      clearTimeout(timeoutId)
      if (code !== 0 && !stdout) {
        reject(new Error(stderr || `bob exited with code ${code}`))
        return
      }

      console.log('RAW BOB OUTPUT:', stdout)
      const cleanedCode = extractCleanCode(stdout)
      if (!cleanedCode) {
        reject(new Error('Unable to parse code from Bob Shell stdout'))
        return
      }

      // DYNAMIC FILE WRITING
      let filename = 'app.py' // Default to python
      if (feature.includes('HTML')) {
        filename = 'index.html'
      } 
      
      const outputPath = path.join(__dirname, '../dummy-repo', filename)
      fs.writeFileSync(outputPath, cleanedCode)
      console.log(`Saved to ${filename}`)
      const sessionLog = `# Live Demo Session\n**Date:** ${new Date().toISOString()}\n**Target:** ${filename}\n**Prompt:** ${prompt}\n\n**Output:**\n\`\`\`\n${cleanedCode}\n\`\`\`\n`
      const sessionPath = path.join(__dirname, 'bob_sessions', `live-demo-${Date.now()}.md`)
      fs.writeFileSync(sessionPath, sessionLog)
      console.log(`Saved session log to ${sessionPath}`)

      // RESOLVE WITH BOTH CODE AND FILENAME
      resolve({ code: cleanedCode, filename: filename })
    })
  })
}

app.post('/implement', (req, res) => {
  const { feature, constraint } = req.body || {}
  if (!feature || !constraint) return res.status(400).json({ error: 'missing feature or constraint' })

  const presets = prebaked.presets || []
  const found = presets.find(p => p.feature === feature && p.constraint === constraint)
  if (found) {
    return res.json({ status: 'ok', id: found.id || null, language: found.language || 'python', code: found.code, notes: 'pre-baked' })
  }

  const best = presets.find(p => constraint.includes(p.constraint) || feature.includes(p.feature))
  if (best) {
    return res.json({ status: 'ok', id: best.id || null, language: best.language || 'python', code: best.code, notes: 'pre-baked (best-effort)' })
  }

  if (presets.length > 0) {
    const fallback = presets[0]
    return res.status(404).json({ status: 'not_found', message: 'pre-baked implementation not found; returning fallback', fallback_id: fallback.id || null, code: fallback.code })
  }

  return res.status(404).json({ status: 'not_found', message: 'no pre-baked implementations available' })
})

app.post('/implement-live', (req, res) => {
  const { feature, constraint } = req.body || {}
  if (!feature || !constraint) return res.status(400).json({ error: 'missing feature or constraint' })

  runBobCommand(feature, constraint, 120000)
    .then(result => {
      // SEND BOTH CODE AND FILENAME TO FRONTEND
      res.json({
        status: 'ok',
        language: result.filename.endsWith('.html') ? 'html' : 'python',
        code: result.code,
        filename: result.filename
      })
    })
    .catch(error => {
      res.status(500).json({
        status: 'error',
        error: error.message,
      })
    })
})

const PORT = 4000
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`))
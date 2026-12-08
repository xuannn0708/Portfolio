import { useEffect, useState } from 'react'

const BootSequence = () => {
  const [stage, setStage] = useState('boot')

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStage('done')
      return undefined
    }

    const helloTimer = window.setTimeout(() => setStage('hello'), 1850)
    const exitTimer = window.setTimeout(() => setStage('exit'), 3650)
    const doneTimer = window.setTimeout(() => setStage('done'), 4650)

    return () => {
      window.clearTimeout(helloTimer)
      window.clearTimeout(exitTimer)
      window.clearTimeout(doneTimer)
    }
  }, [])

  if (stage === 'done') return null

  return (
    <div className={`boot-sequence boot-sequence--${stage}`} aria-label="Welcome" role="status">
      <div className="boot-sequence__startup" aria-hidden="true">
        <svg className="boot-sequence__apple" viewBox="0 0 64 76" focusable="false">
          <path d="M51.6 40.2c0-8.8 7.2-13 7.5-13.2-4.1-6-10.5-6.8-12.8-6.9-5.4-.6-10.6 3.2-13.4 3.2-2.8 0-7.1-3.1-11.6-3-6 .1-11.6 3.5-14.6 8.9-6.2 10.8-1.6 26.8 4.4 35.6 3 4.3 6.5 9.1 11.1 9 4.4-.2 6-2.9 11.4-2.9s6.8 2.9 11.5 2.8c4.8-.1 7.8-4.4 10.8-8.7a38.6 38.6 0 0 0 4.9-10c-.1 0-9.2-3.6-9.2-14.8ZM42.8 14.4c2.4-3 4-7.1 3.6-11.2-3.5.1-7.7 2.4-10.2 5.3-2.2 2.6-4.2 6.8-3.7 10.8 3.9.3 7.9-2 10.3-4.9Z" fill="currentColor" />
        </svg>
        <div className="boot-sequence__progress" aria-label="Starting up"><span /></div>
      </div>
      <div className="boot-sequence__hello" aria-hidden="true">
        <svg viewBox="0 0 420 150" focusable="false">
          <path className="boot-sequence__hello-stroke" pathLength="1" d="M72 108 C91 96 100 84 104 53 C107 30 101 18 91 22 C79 27 81 48 75 75 L66 118 C63 133 72 136 84 128 C98 119 110 103 117 91 C121 83 127 80 133 84 C142 90 137 105 128 110 C120 114 113 108 118 99 C124 89 141 89 151 96 C164 105 179 109 190 99 C202 87 205 68 202 42 C200 24 190 22 183 34 C174 50 173 85 180 104 C186 122 197 130 210 118 C221 108 225 77 222 48 C220 26 210 23 203 37 C195 55 195 92 203 110 C211 127 224 130 237 115 C246 104 251 91 254 82 C248 77 239 81 235 90 C230 102 237 112 249 111 C260 111 271 100 279 92 C289 81 300 82 307 91 C316 103 309 119 296 123 C282 127 274 116 279 101 C284 86 299 82 312 90 C324 98 328 111 319 121" />
        </svg>
      </div>
    </div>
  )
}

export default BootSequence

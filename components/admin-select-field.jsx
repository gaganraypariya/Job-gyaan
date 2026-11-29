'use client'

import { useState } from 'react'

const selectClass = 'mt-1 w-full rounded-lg border border-gray-300 bg-white p-2.5 text-sm text-gray-900 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
const customInputClass = 'mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'

export default function AdminSelectField({ label, name, options, required = false }) {
  const [selection, setSelection] = useState(options[0] || '')
  const [customValue, setCustomValue] = useState('')
  const isOther = selection === '__other__'
  const value = isOther ? customValue.trim() : selection

  return (
    <label className="block text-sm font-medium text-gray-700">
      {label}{required && <span className="ml-1 text-red-500" aria-hidden="true">*</span>}
      <select value={selection} onChange={(event) => setSelection(event.target.value)} required={required && !isOther} className={selectClass}>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
        <option value="__other__">Other</option>
      </select>
      <input type="hidden" name={name} value={value} />
      {isOther && <input type="text" value={customValue} onChange={(event) => setCustomValue(event.target.value)} required={required} placeholder={`Enter a custom ${label.toLowerCase()}`} className={customInputClass} />}
    </label>
  )
}

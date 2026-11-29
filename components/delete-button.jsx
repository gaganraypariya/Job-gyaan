'use client'

import { deleteJob } from '@/app/jaishray/actions'

export default function DeleteButton({ id }) {
  function handleSubmit(event) {
    const confirmed = window.confirm('Are you sure you want to delete this post? This action cannot be undone.')
    if (!confirmed) event.preventDefault()
  }

  return (
    <form action={deleteJob} onSubmit={handleSubmit}>
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="text-red-600 hover:text-red-800 hover:bg-red-50 px-3 py-1 rounded transition-colors font-medium text-sm"
      >
        Delete
      </button>
    </form>
  )
}

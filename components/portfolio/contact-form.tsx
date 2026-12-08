'use client'

import { type FormEvent, useState } from 'react'
import { projectTypes, site } from '@/lib/site'
import { ArrowUpRight } from './vectors'

const labelClass = 'text-xs font-medium uppercase tracking-[0.2em] text-content/70'
const fieldClass =
  'w-full rounded-none border-b border-content/30 bg-transparent py-3 text-base text-content transition-colors duration-300 placeholder:text-content/40 hover:border-content/60 focus:border-content'

export function ContactForm() {
  const [opened, setOpened] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const field = (name: string) => String(data.get(name) ?? '').trim()

    const subject = `Project enquiry: ${field('projectType')} (${field('name')})`
    const body = [
      `Name: ${field('name')}`,
      `Email: ${field('email')}`,
      `Project type: ${field('projectType')}`,
      `Estimated budget: ${field('budget') || 'Not specified'}`,
      '',
      field('description'),
    ].join('\n')

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-7 border border-content/25 p-6 md:p-8">
      <div className="grid gap-7 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label htmlFor="contact-name" className={labelClass}>
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            maxLength={120}
            autoComplete="name"
            placeholder="Your name"
            className={fieldClass}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="contact-email" className={labelClass}>
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            placeholder="you@example.com"
            className={fieldClass}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="contact-type" className={labelClass}>
            Project type
          </label>
          <div className="relative">
            <select
              id="contact-type"
              name="projectType"
              required
              defaultValue=""
              className={`${fieldClass} appearance-none pr-8 [&>option]:bg-ink-deep [&>option]:text-vanilla`}
            >
              <option value="" disabled>
                Select a service
              </option>
              {projectTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 12 12"
              fill="none"
              className="pointer-events-none absolute right-1 top-1/2 size-3 -translate-y-1/2"
            >
              <path d="M2 4.5 6 8.5l4-4" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="contact-budget" className={labelClass}>
            Estimated budget
          </label>
          <input
            id="contact-budget"
            name="budget"
            type="text"
            maxLength={80}
            placeholder="Amount and currency"
            className={fieldClass}
          />
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="contact-description" className={labelClass}>
          Project description
        </label>
        <textarea
          id="contact-description"
          name="description"
          required
          rows={4}
          maxLength={2000}
          placeholder="Tell me about the project, footage, and timeline"
          className={`${fieldClass} resize-y`}
        />
      </div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          data-magnetic
          className="group inline-flex items-center justify-center gap-3 rounded-full border border-content bg-content px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-surface transition-colors duration-300 hover:bg-transparent hover:text-content"
        >
          Send by email
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </button>
        <p role="status" className="max-w-xs text-sm leading-relaxed text-content/70">
          {opened
            ? `Your email app should now be open. If it is not, write to ${site.email}.`
            : 'Opens your email app with the message ready to send.'}
        </p>
      </div>
    </form>
  )
}

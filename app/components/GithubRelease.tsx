'use client'
import React, { useEffect, useState } from 'react'

interface ReleaseAsset {
  name: string
  browser_download_url: string
  size: number
  download_count: number
}

interface Release {
  tag_name: string
  name: string
  body: string
  published_at: string
  html_url: string
  assets: ReleaseAsset[]
  prerelease: boolean
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return bytes + ' B'
  const kb = bytes / 1024
  if (kb < 1024) return kb.toFixed(1) + ' KB'
  return (kb / 1024).toFixed(1) + ' MB'
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

function parseMarkdown(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code class="bg-black/20 px-1.5 py-0.5 rounded text-sm">$1</code>')
    .replace(/^### (.+)$/gm, '<h3 class="text-lg font-bold mt-3 mb-1">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 class="text-xl font-bold mt-4 mb-1">$1</h2>')
    .replace(/^\* (.+)$/gm, '<li class="ml-4 list-disc">$1</li>')
    .replace(/(<li.*<\/li>\n?)+/g, (match) => `<ul class="my-2 space-y-1">${match}</ul>`)
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-blue-line underline hover:text-orange-line">$1</a>')
    .replace(/(?:https?:\/\/[^\s<]+)/g, (url) => {
      if (url.includes('href=')) return url
      return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="text-blue-line underline hover:text-orange-line break-all">${url}</a>`
    })
    .replace(/\n/g, '<br/>')
}

export default function GithubRelease() {
  const [release, setRelease] = useState<Release | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showNotes, setShowNotes] = useState(false)

  useEffect(() => {
    fetch('https://api.github.com/repos/becksosa/crateplug/releases/latest')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch release')
        return res.json()
      })
      .then((data) => {
        setRelease(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="w-full flex justify-center py-12">
        <div className="w-8 h-8 border-4 border-navy-line/30 border-t-navy-line rounded-full animate-spin" />
      </div>
    )
  }

  if (error || !release) {
    return (
      <div className="w-full flex flex-col items-center gap-4 py-8">
        <p className="text-lg text-foreground/60">Couldn&apos;t load release info.</p>
        <a
          href="https://github.com/becksosa/crateplug/releases/latest"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 bg-navy-line text-white rounded-lg hover:bg-navy-line/80 transition-colors"
        >
          View on GitHub →
        </a>
      </div>
    )
  }

  const exeAsset = release.assets.find((a) => a.name.endsWith('.exe'))

  return (
    <div className="w-full h-full flex flex-col gap-6 py-4">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4 w-full">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <h3 className="text-2xl font-bold text-foreground" style={{ fontFamily: 'var(--font-ranchers)' }}>
              {release.name || release.tag_name}
            </h3>
            {release.prerelease && (
              <span className="px-2 py-0.5 text-xs font-medium bg-orange-line/20 text-orange-line rounded-full border border-orange-line/40">
                Pre-release
              </span>
            )}
            <span className="px-2 py-0.5 text-xs font-medium bg-blue-line/20 text-blue-line rounded-full border border-blue-line/40">
              Latest
            </span>
          </div>
          <p className="text-sm text-foreground/50">
            {release.tag_name} · Released {formatDate(release.published_at)}
          </p>
        </div>
      </div>

      {/* Download button */}
      {exeAsset && (
        <a
          href={exeAsset.browser_download_url}
          className="flex items-center justify-between w-full px-6 py-4 bg-navy-line text-white rounded-xl hover:bg-navy-line/85 transition-all group"
        >
          <div className="flex items-center gap-3">
            <svg className="w-6 h-6 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V3" />
            </svg>
            <div className="flex flex-col">
              <span className="font-semibold text-lg">{exeAsset.name}</span>
              <span className="text-sm text-white/50">{formatBytes(exeAsset.size)} · {exeAsset.download_count.toLocaleString()} downloads</span>
            </div>
          </div>
          <svg className="w-5 h-5 opacity-50 group-hover:opacity-100 group-hover:translate-y-0.5 transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </a>
      )}

      {/* Other assets */}
      {release.assets.filter((a) => !a.name.endsWith('.exe')).length > 0 && (
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-foreground/50">Other assets</p>
          {release.assets
            .filter((a) => !a.name.endsWith('.exe'))
            .map((asset) => (
              <a
                key={asset.name}
                href={asset.browser_download_url}
                className="flex items-center justify-between px-4 py-2.5 bg-foreground/5 rounded-lg hover:bg-foreground/10 transition-colors text-sm"
              >
                <span>{asset.name}</span>
                <span className="text-foreground/40">{formatBytes(asset.size)}</span>
              </a>
            ))}
        </div>
      )}

      {/* Release notes toggle */}
      {release.body && (
        <div>
          <button
            onClick={() => setShowNotes(!showNotes)}
            className="flex items-center gap-2 text-sm text-foreground/50 hover:text-foreground transition-colors cursor-pointer"
          >
            <svg
              className={`w-4 h-4 transition-transform ${showNotes ? 'rotate-90' : ''}`}
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
            Release notes
          </button>
          {showNotes && (
            <div
              className="mt-3 p-4 bg-foreground/5 rounded-lg text-sm leading-relaxed text-foreground/80"
              dangerouslySetInnerHTML={{ __html: parseMarkdown(release.body) }}
            />
          )}
        </div>
      )}

      {/* GitHub link */}
      <a
        href={release.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-foreground/40 hover:text-foreground/70 transition-colors flex items-center gap-1.5"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
        View on GitHub
      </a>
    </div>
  )
}

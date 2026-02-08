'use client'
import { useState, useEffect } from 'react'

interface ReleaseAsset {
  name: string
  browser_download_url: string
  size: number
  download_count: number
}

export interface Release {
  tag_name: string
  name: string
  body: string
  published_at: string
  html_url: string
  assets: ReleaseAsset[]
  prerelease: boolean
}

let cachedRelease: Release | null = null
let fetchPromise: Promise<Release | null> | null = null

function fetchRelease(): Promise<Release | null> {
  if (cachedRelease) return Promise.resolve(cachedRelease)
  if (fetchPromise) return fetchPromise

  fetchPromise = fetch('https://api.github.com/repos/becksosa/crateplug/releases/latest')
    .then((res) => {
      if (!res.ok) throw new Error('Failed to fetch release')
      return res.json()
    })
    .then((data) => {
      cachedRelease = data
      return data
    })
    .catch(() => {
      fetchPromise = null
      return null
    })

  return fetchPromise
}

export function useGithubRelease() {
  const [release, setRelease] = useState<Release | null>(cachedRelease)
  const [loading, setLoading] = useState(!cachedRelease)

  useEffect(() => {
    fetchRelease().then((data) => {
      setRelease(data)
      setLoading(false)
    })
  }, [])

  const exeUrl = release?.assets.find((a) => a.name.endsWith('.exe'))?.browser_download_url ?? null

  return { release, loading, exeUrl }
}

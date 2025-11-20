import type { NextConfig } from 'next'
import { createJiti } from 'jiti'

const jiti = createJiti(import.meta.url, { debug: true })

jiti.import('./src/env')

const nextConfig: NextConfig = {
  /* config options here */
}

export default nextConfig

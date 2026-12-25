import { existsSync } from 'node:fs'
import { Config } from '@remotion/cli/config'

Config.setEntryPoint('src/index.ts')
Config.setVideoImageFormat('jpeg')
Config.setJpegQuality(92)
Config.setCrf(18)
Config.setConcurrency(4)
Config.setOverwriteOutput(true)
// In a Claude cloud session, use the browser that is already there instead of downloading one.
const browser = '/opt/pw-browsers/chromium_headless_shell'
if (existsSync(browser)) Config.setBrowserExecutable(browser)

import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const sets = {
  brand: require('@iconify-json/simple-icons/icons.json'),
  line: require('@iconify-json/lucide/icons.json'),
}

export function icon(name) {
  const [set, id] = name.split(':')
  const data = sets[set].icons[id]
  if (!data) throw new Error(`Icon not found: ${name}`)
  return `<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true">${data.body}</svg>`
}

export const topicStyle = {
  '01-agent-skills': { icon: 'line:puzzle', hue: 285 },
  '02-agents-and-mcp': { icon: 'line:bot', hue: 215 },
  '03-security': { icon: 'line:shield-check', hue: 25 },
  '04-design-and-ui': { icon: 'line:palette', hue: 355 },
  '05-animation-and-3d': { icon: 'line:sparkles', hue: 95 },
  '06-video-and-audio': { icon: 'line:clapperboard', hue: 325 },
  '07-social-media-and-marketing': { icon: 'line:megaphone', hue: 55 },
  '08-claude-and-learning': { icon: 'line:graduation-cap', hue: 175 },
  '09-developer-tools': { icon: 'line:wrench', hue: 145 },
  '10-guides-and-prompts': { icon: 'line:notebook-pen', hue: 245 },
}

export const fallbackTopic = { icon: 'line:folder', hue: 215 }

const linkIcons = [
  ['aitmpl.com', 'line:layout-template'],
  ['skill-creator', 'brand:claude'],
  ['NVIDIA/SkillEvaluator', 'brand:nvidia'],
  ['jasonku09/grill-with-ui', 'line:messages-square'],
  ['kunchenguid/vision', 'line:telescope'],
  ['DeadInternetStudios/100x-engineer-skill', 'line:rocket'],
  ['MengTo/Skills', 'line:pen-tool'],
  ['spring-boot-code-map', 'brand:springboot'],
  ['spring-boot-mentor', 'brand:springboot'],
  ['rrezartprebreza/spring-boot-skills', 'brand:springboot'],
  ['daveebbelaar/bama', 'brand:swift'],
  ['NousResearch/hermes-agent', 'line:bot'],
  ['EricTechPro/super-board', 'line:square-kanban'],
  ['Shubhamsaboo/awesome-llm-apps', 'line:library'],
  ['saadrupai/mcp-database-server', 'line:database'],
  ['Panniantong/Agent-Reach', 'line:globe'],
  ['kalil0321/reverse-api-engineer', 'line:braces'],
  ['microsoft/TokenEconomizer', 'line:coins'],
  ['EL4CTEO/fast-anything', 'line:gauge'],
  ['cloudflare/security-audit-skill', 'brand:cloudflare'],
  ['anthropics/claude-code-security-review', 'brand:claude'],
  ['SnailSploit/Claude-Red', 'line:swords'],
  ['impeccable.style', 'line:gem'],
  ['Nutlope/hallmark', 'line:stamp'],
  ['heydamir/unslop', 'line:eraser'],
  ['Leonxlnx/taste-skill', 'line:palette'],
  ['emilkowalski/skills', 'line:mouse-pointer-click'],
  ['web-design-guidelines', 'brand:vercel'],
  ['jakubkrehel/make-interfaces-feel-better', 'line:hand-heart'],
  ['meta/astryx', 'brand:meta'],
  ['21st-dev/magic-mcp', 'line:component'],
  ['lucasmarkes/hairline', 'line:box'],
  ['ahujasid/mcp-for-blender', 'brand:blender'],
  ['arjun988/blender-skills', 'brand:blender'],
  ['wrong-nebula/sculta', 'line:cuboid'],
  ['CloudAI-X/threejs-skills', 'brand:threedotjs'],
  ['pmndrs/react-three-rapier', 'brand:react'],
  ['NiazMorshed2007/reanimate', 'line:film'],
  ['patch-gg/pixelfx', 'line:sparkles'],
  ['3b1b/manim', 'line:sigma'],
  ['ManimCommunity/manim', 'line:sigma'],
  ['heygen-com/hyperframes', 'line:clapperboard'],
  ['blixvip/MotionClone', 'line:copy'],
  ['lemomo-ai/lemo-opuscar', 'line:film'],
  ['Vincentwei1021/video-shotcraft', 'line:camera'],
  ['samuelgursky/davinci-resolve-mcp', 'brand:davinciresolve'],
  ['zhuyansen/awesome-claude-video-skills', 'brand:awesomelists'],
  ['remotion-dev/remotion', 'line:video'],
  ['remotion-dev/skills', 'line:video'],
  ['remocn.dev', 'line:component'],
  ['yt-dlp/yt-dlp', 'line:download'],
  ['openai/whisper', 'line:captions'],
  ['ffmpeg.org', 'brand:ffmpeg'],
  ['librosa/librosa', 'line:audio-lines'],
  ['Jakeschincariol/instagram-agent-skill', 'brand:instagram'],
  ['coreyhaines31/marketingskills', 'line:megaphone'],
  ['posteverywhere/claude-plugin', 'line:send'],
  ['monid.ai/tools/instagram', 'line:plug'],
  ['claude.dev/blog/which-claude-model-should-you-build-with', 'brand:claude'],
  ['platform.claude.com/docs/en/about-claude/use-case-guides/overview', 'brand:claude'],
  ['code.claude.com/docs/en/code-mode', 'brand:claude'],
  ['anthropic-partners.skilljar.com/path/claude-fde', 'line:graduation-cap'],
  ['designed-to-scale.vercel.app', 'line:network'],
  ['medium.com/data-science-collective/claude-codes-code-mode-explained-one-program-instead-of-ten-tool-calls-c9a1d0059c87', 'brand:medium'],
  ['medium.com/generative-ai/5-cool-things-people-are-building-with-claude-fable-5-2-d348e3affdbe', 'brand:medium'],
  ['hackernews.medium.com/who-knew-git-would-one-day-be-replaced-6989857cf34d', 'brand:medium'],
  ['ripienaar/free-for-dev', 'line:cloud'],
  ['runkiri.com', 'line:container'],
  ['ersinkoc/phonebox', 'line:smartphone'],
  ['Gathin23/cleanyourtv', 'line:tv'],
  ['youtube.com', 'brand:youtube'],
  ['youtu.be', 'brand:youtube'],
  ['medium.com', 'brand:medium'],
  ['claude.com', 'brand:claude'],
  ['github.com', 'brand:github'],
]

export function iconForLink(url) {
  return icon(linkIcons.find(([part]) => url.includes(part))?.[1] ?? 'line:globe')
}

import { Command } from './registry'
import type { TerminalStore } from '../store/terminalStore'

const languageMap: Record<string, string> = {
  spanish: 'es', es: 'es',
  french: 'fr', fr: 'fr',
  german: 'de', de: 'de',
  italian: 'it', it: 'it',
  portuguese: 'pt', pt: 'pt',
  japanese: 'ja', ja: 'ja',
  korean: 'ko', ko: 'ko',
  chinese: 'zh', zh: 'zh',
  russian: 'ru', ru: 'ru',
  arabic: 'ar', ar: 'ar',
  hindi: 'hi', hi: 'hi',
  dutch: 'nl', nl: 'nl',
}

const sampleTranslations: Record<string, Record<string, string>> = {
  hello: {
    es: 'hola', fr: 'bonjour', de: 'hallo', it: 'ciao',
    pt: 'olá', ja: 'こんにちは', ko: '안녕하세요', zh: '你好',
    ru: 'привет', ar: 'مرحبا', hi: 'नमस्ते', nl: 'hallo',
  },
  goodbye: {
    es: 'adiós', fr: 'au revoir', de: 'auf Wiedersehen', it: 'arrivederci',
    pt: 'tchau', ja: 'さようなら', ko: '안녕히 가세요', zh: '再见',
    ru: 'до свидания', ar: 'وداعا', hi: 'अलविदा', nl: 'tot ziens',
  },
  "how are you": {
    es: 'cómo estás', fr: 'comment allez-vous', de: 'wie geht es dir', it: 'come stai',
    pt: 'como você está', ja: 'お元気ですか', ko: '어떻게 지내세요', zh: '你好吗',
    ru: 'как дела', ar: 'كيف حالك', hi: 'आप कैसे हैं', nl: 'hoe gaat het',
  },
}

export const translateCommand: Command = {
  name: 'translate',
  description: 'Translate a phrase (demo with sample translations)',
  usage: 'translate <text> to <language>',
  category: 'utility',
  execute: (args, store) => {
    const full = args.join(' ')
    const match = full.match(/^(.+?)\s+to\s+(.+)$/i)

    if (!match) {
      store.pushOutput(
        <span className="text-warning">Usage: translate &lt;text&gt; to &lt;language&gt;<br/>Example: <span className="text-primary">translate hello to spanish</span></span>,
        'error'
      )
      return
    }

    const [, text, lang] = match
    const langCode = languageMap[lang.toLowerCase().trim()]

    if (!langCode) {
      const available = Object.keys(languageMap).filter(k => k.length > 2).join(', ')
      store.pushOutput(
        <span className="text-warning">Language not supported. Try: {available}</span>,
        'error'
      )
      return
    }

    const key = text.toLowerCase().trim()
    const sample = sampleTranslations[key]

    if (sample && sample[langCode]) {
      store.pushOutput(
        <div className="animate-fadeIn">
          <div className="text-primary/60 text-xs">{text} → {lang}</div>
          <div className="text-accent text-lg font-bold">{sample[langCode]}</div>
        </div>
      )
    } else {
      store.pushOutput(
        <div className="animate-fadeIn">
          <div className="text-primary/60 text-xs">{text} → {lang}</div>
          <div className="text-accent text-lg font-bold">[{text}]</div>
          <div className="text-[10px] text-primary/30">Demo mode — full translation requires API integration.</div>
        </div>
      )
    }
  },
}

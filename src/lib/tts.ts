export function speak(text: string) {
  if (!('speechSynthesis' in window)) return
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'pt-PT'
  const v = speechSynthesis.getVoices().find(x => x.lang.replace('_', '-') === 'pt-PT')
  if (v) u.voice = v
  speechSynthesis.cancel()
  speechSynthesis.speak(u)
}

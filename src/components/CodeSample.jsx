import { useMemo } from 'react'
import hljs from 'highlight.js/lib/core'
import java from 'highlight.js/lib/languages/java'
import sql from 'highlight.js/lib/languages/sql'
import javascript from 'highlight.js/lib/languages/javascript'
import typescript from 'highlight.js/lib/languages/typescript'
import xml from 'highlight.js/lib/languages/xml'
import css from 'highlight.js/lib/languages/css'
import yaml from 'highlight.js/lib/languages/yaml'
import bash from 'highlight.js/lib/languages/bash'
import json from 'highlight.js/lib/languages/json'
import dockerfile from 'highlight.js/lib/languages/dockerfile'

Object.entries({java,sql,javascript,typescript,xml,css,yaml,bash,json,dockerfile}).forEach(
  ([name, grammar]) => hljs.registerLanguage(name, grammar)
)
const languages = { java:'java', jsh:'java', sql:'sql', js:'javascript', jsx:'javascript', ts:'typescript', tsx:'typescript', xml:'xml', html:'xml', css:'css', yml:'yaml', yaml:'yaml', sh:'bash', json:'json', dockerfile:'dockerfile' }

export function CodeSample({filename, lines}) {
  const source = lines.join('\n')
  const lang = languages[filename.toLowerCase().split('.').at(-1)]
  // The highlighter escapes the original text before inserting its token spans.
  const markup = useMemo(() => lang ? hljs.highlight(source,{language:lang}).value : null, [lang,source])
  return <pre tabIndex={0}>{markup === null ? <code>{source}</code> : <code dangerouslySetInnerHTML={{__html:markup}}/>}</pre>
}

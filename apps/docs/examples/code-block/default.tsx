'use client'

import { CodeBlock } from '@nerdfish/react/code-block'

const CODE = `function greet(name: string) {
  return \`Hello, \${name}!\`
}

greet('world')`

export default function CodeBlockExample() {
	return <CodeBlock code={CODE} language="typescript" />
}

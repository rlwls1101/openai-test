


console.log(`{  "model": "DeepSeek-R1-0528-Qwen3-8B-Q4_K_M.gguf",  "prompt": "Summarize this issue and suggest priority and types. Priority can be one of ... .\\n- issue title: {{ $json.issue_title }}\\n- issue content: {{ $json.issue_body.replace(/\n/g, '\\n').replace(/"/g, '\\"') }}\\n- Output format: {\\\"Summary\\\": (summary here), ... }",  "stream": false}`)

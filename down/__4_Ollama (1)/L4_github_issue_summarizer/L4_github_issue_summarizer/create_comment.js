json = {
  "model": "DeepSeek-R1-0528-Qwen3-8B-Q4_K_M.gguf",
  "created_at": "2025-08-24T09:57:35.3695786Z",
  "response": "<think>\nOkay, let me think about this step by step.\n\nThe user wants a summary of the \"test\" issue and to suggest priority and type. The content says there's an issue in the test function with something happening at line 246 that seems critical.\nHmm, looking at it factually: the title is just \"test\", which gives minimal context. But from what's provided - specifically mentioning a \"critical issue\" at line number 246 - I can infer this appears to be about a test case failing or having problems in some testing code.\n\nFor priority assessment based on the information given: There's no severity details, but since it mentions being critical and has happened already (using past tense), mid-priority seems appropriate. The issue exists now so it should be addressed rather than low priority.\nRegarding type classification: \"issue\" is mentioned with reference to a function line, suggesting this might be about code functionality or testing problems - classic bug territory.\n\nThe user wants everything in English since that's the language they asked in. They specifically said no Chinese which makes sense as their query clearly uses English terminology.\n\nI need to provide factual information without judging ethics based on what was provided. Since there are no additional details, I'll keep it straightforward and reference only the given facts.\n</think>\n```json\n{\"Summary\": \"A critical issue occurred in a test function at line 246.\", \"priority\": \"mid\", \"type\": \"bug\"}\n```",
  "done": true,
  "done_reason": "stop",
  "total_duration": 80490135900,
  "load_duration": 18905067300,
  "prompt_eval_count": 158,
  "prompt_eval_duration": 17233458500,
  "eval_count": 300,
  "eval_duration": 44346290100
}

console.log(json.response.split("</think>")[1].match(/\{[\s\S]*?\}/)[0]);

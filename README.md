# content-gen

AI capability: **Multi-format AI content generation** (blog, email, social, ad copy) with tone control, SEO optimization, and streaming output via GPT-4o.

## Models used
- `gpt-4o` — blog/email/long-form generation
- `gpt-4o-mini` — social captions and meta tags (cost-efficient)

## How to run

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Description |
|---|---|
| `OPENAI_API_KEY` | OpenAI API key |
| `GENERATION_MODEL` | default: `gpt-4o` |
| `FAST_MODEL` | default: `gpt-4o-mini` |
| `MAX_OUTPUT_TOKENS` | default: 2048 |
| `DEFAULT_TONE` | default: `professional` |

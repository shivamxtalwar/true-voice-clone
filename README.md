# true-voice-clone

Hey there! `true-voice-clone` is a nifty CLI tool that takes an audio file of someone speaking, mocks extracting their unique vocal cadence, and uses OpenAI to spit out an ad read perfectly matched to their tone.

## Getting Started

1. Set your `OPENAI_API_KEY` in a `.env` file or export it in your terminal.
2. Run the tool:
   ```bash
   node bin/cli.js <path/to/audio/file.mp3> <productName>
   ```

## Example
```bash
node bin/cli.js ./my_voice_sample.mp3 "Hyper-Speed Energy Drink"
```

Enjoy the scarily accurate conversational ad scripts!

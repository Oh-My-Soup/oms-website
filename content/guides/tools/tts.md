# Turn text into an audio file

The `tts` tool converts text into speech and saves the audio to a file. It uses the configured speech model, which can run locally or through a supported cloud provider.

## Why this is useful

A short spoken summary can be easier to review away from the screen. Saving it as a file also lets you reuse the same narration in a demo without recording it yourself.

## Example

After enabling `speechgen.enabled`, type this request in oms:

```text
Use tts to save this sentence to demo-intro.wav:
This demo shows how the application imports a CSV file
and highlights rows that need attention.
```

oms generates the speech and reports the saved file path. The example requests WAV, which the local speech backend supports directly.

## Keep in mind

Speech generation is off by default. Cloud models send the text to their provider; local models may need a weights download. Local generation always produces WAV, even if you requested an MP3 filename.

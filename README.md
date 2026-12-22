# VISION HD AI — starter frontend

Arabic-first responsive interface for a video enhancement service.

## Current capabilities
- Local video selection and browser preview (MP4/MOV/WebM)
- Reads file size, duration and dimensions where supported
- Enhancement settings UI
- Honest backend status: no GPU processing is connected yet

## Required next step for real enhancement
Deploy a GPU worker with a secure upload/job/result API. A practical pipeline can use FFmpeg for decoding/encoding, Real-ESRGAN or Video2X for restoration/upscaling, and RIFE only when frame interpolation is needed. Keep uploads private and delete temporary files after processing.

Do not enable the processing button or show a download until a real output file is returned by the worker.

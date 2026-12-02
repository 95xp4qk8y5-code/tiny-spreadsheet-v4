r=require;b=r('fs').readFileSync('/bot/z')
eval(''+r('zlib').brotliDecompressSync(b))
## README

A tiny, educational blockchain implementation in Node.js (SHA-256 hashed blocks linked by `previousHash`) plus a demo that shows adding blocks, validating the chain, and how tampering breaks validity.

### Run the demo

```bash
node demo.js
```

What you’ll see:

- A printed chain with each block’s fields (index, timestamp, data, previousHash, hash)
- Validation result (`true`)
- A tamper step that modifies Block 1’s data
- Validation result after tampering (`false`)

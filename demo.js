const { Blockchain } = require('./blockchain');

// Create a new blockchain
const myChain = new Blockchain();

// Add some blocks
myChain.addBlock({ from: 'Alice', to: 'Bob', amount: 50 });
myChain.addBlock({ from: 'Bob', to: 'Charlie', amount: 25 });
myChain.addBlock({ from: 'Charlie', to: 'Alice', amount: 10 });

// Print the chain
console.log('=== Blockchain ===\n');
for (const block of myChain.chain) {
  console.log(`Block ${block.index}`);
  console.log(`  Timestamp:    ${block.timestamp}`);
  console.log(`  Data:         ${JSON.stringify(block.data)}`);
  console.log(`  PreviousHash: ${block.previousHash}`);
  console.log(`  Hash:         ${block.hash}`);
  console.log();
}

// Validate chain
console.log('=== Validation ===\n');
console.log(`Is chain valid? ${myChain.isChainValid()}`);

// Tamper with a block
console.log('\n=== Tampering with Block 1 ===\n');
myChain.chain[1].data = { from: 'Alice', to: 'Bob', amount: 5000 };
console.log('Changed amount from 50 to 5000');

// Validate again
console.log(`\nIs chain valid? ${myChain.isChainValid()}`);

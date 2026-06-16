import '@testing-library/jest-dom';
import 'fake-indexeddb/auto';
import { Blob as NodeBlob } from 'node:buffer';

// jsdom's Blob/File polyfill (as of v25) does not implement text()/arrayBuffer()/stream().
// Use Node's native, spec-complete implementations instead so File#text() works in tests.
class NodeFile extends NodeBlob {
  name: string;
  lastModified: number;
  constructor(fileBits: BlobPart[], fileName: string, options: FilePropertyBag = {}) {
    super(fileBits, options);
    this.name = fileName;
    this.lastModified = options.lastModified ?? Date.now();
  }
}

globalThis.Blob = NodeBlob as unknown as typeof Blob;
globalThis.File = NodeFile as unknown as typeof File;

import { describe, it, expect } from 'vitest';
import { SDKCore, IncompatibleVersionError } from '../src/index.js';

describe('SDKCore SemVer Compatibility', () => {
  it('accepts compatible 1.x apiVersion plugins', () => {
    const sdk = new SDKCore();
    expect(() =>
      sdk.registerPlugin({
        metadata: {
          id: 'ok-plugin',
          name: 'OK Plugin',
          version: '1.0.0',
          apiVersion: '1.2.3',
          capabilities: ['validator'],
        },
        initialize: async () => {},
      }),
    ).not.toThrow();
  });

  it('rejects major version 10.0.0 instead of prefix-matching "1"', () => {
    const sdk = new SDKCore();
    expect(() =>
      sdk.registerPlugin({
        metadata: {
          id: 'v10-plugin',
          name: 'V10 Plugin',
          version: '1.0.0',
          apiVersion: '10.0.0',
          capabilities: ['validator'],
        },
        initialize: async () => {},
      }),
    ).toThrow(IncompatibleVersionError);
  });

  it('rejects malformed apiVersion strings', () => {
    const sdk = new SDKCore();
    expect(() =>
      sdk.registerPlugin({
        metadata: {
          id: 'bad-ver',
          name: 'Bad Ver',
          version: '1.0.0',
          apiVersion: '1.x',
          capabilities: ['validator'],
        },
        initialize: async () => {},
      }),
    ).toThrow(IncompatibleVersionError);
  });
});

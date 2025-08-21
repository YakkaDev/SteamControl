'use strict';

const { version } = require('./../../package.json');

/**
 * Options for a client.
 * @typedef {Object} ClientOptions
 * @property {string} [syntax='MySQL'] The presence the client will use
 * @property {boolean} [prepare=true] The presence the client will use
 */

/**
 * Contains various utilities for client options.
 */
class Options extends null {
	/**
	 * The default client options.
	 * @returns {ClientOptions}
	 */
	static createDefault() {
		return {};
	}

};

module.exports = Options;
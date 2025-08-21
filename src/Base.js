'use strict';

const EventEmitter = require('events');
const Options = require('./utils/Options.js');
const { SCSyntaxError, SCRangeError, SCTypeError, SCError, ErrorCodes } = require('./errors');

/**
 * The base class for all clients.
 * @extends {EventEmitter}
 */
class BaseClient extends EventEmitter {
	constructor(options = {}) {
		super({ captureRejections: true });

		if (typeof options !== 'object' || options === null) {
			throw new SCTypeError(ErrorCodes.InvalidType, 'options', 'object', true);
		}

		const defaultOptions = Options.createDefault();

		/**
		 * The options the client was instantiated with
		 * @type {ClientOptions}
		 */
		this.options = {
			...defaultOptions,
			...options
		};

	};

};

module.exports = BaseClient;
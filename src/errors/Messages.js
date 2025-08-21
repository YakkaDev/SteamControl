'use strict';

const ErrorCodes = require('./ErrorCodes');

/**
 * Array of error messages.
 * @returns {string}
 */
const Messages = {
	[ErrorCodes.UnknownError]: 'An unknown error occurred.',

	[ErrorCodes.InvalidOption]: (option, must) => `The ${option} option must be ${must}.`,

	[ErrorCodes.InvalidType]: (name, expected, an = false) => `Supplied ${name} is not a${an ? 'n' : ''} ${expected}.`
};

module.exports = Messages;

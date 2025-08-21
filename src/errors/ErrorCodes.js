'use strict';

/**
 * @typedef {Object} ErrorCodes

 * @property {'UnknownError'} UnknownError
 *
 * @property {'InvalidOption'} InvalidOption
 *
 * @property {'InvalidType'} InvalidType
 */
const keys = [
	'UnknownError',

	'InvalidOption',

	'InvalidType'
];


/**
 * @type {ErrorCodes}
 * @ignore
 */
module.exports = Object.fromEntries(keys.map(key => [key, key]));

const puppeteer = require('puppeteer');
const { sleep } = require('./utils/Utils.js');
const Base = require('./Base.js');
const Events = require('./utils/Events.js');



class SteamControl extends Base {
	browser = null;
	page = null;

	constructor(options) {
		super(options);

		this.data = {
			steamGuard: null
		};
	};


};

module.exports = SteamControl;
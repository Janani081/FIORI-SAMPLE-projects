/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"fiorisample/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});

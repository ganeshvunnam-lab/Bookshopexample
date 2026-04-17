sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"comtrail/project1forauthors/test/integration/pages/AuthorsList",
	"comtrail/project1forauthors/test/integration/pages/AuthorsObjectPage",
	"comtrail/project1forauthors/test/integration/pages/booksObjectPage"
], function (JourneyRunner, AuthorsList, AuthorsObjectPage, booksObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('comtrail/project1forauthors') + '/test/flp.html#app-preview',
        pages: {
			onTheAuthorsList: AuthorsList,
			onTheAuthorsObjectPage: AuthorsObjectPage,
			onThebooksObjectPage: booksObjectPage
        },
        async: true
    });

    return runner;
});


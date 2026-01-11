const Repository = require('./Repository');
const enum1 = require('../data/enum');
const Volunteers = require('../data/volunteer');
class VolunteersRepos extends Repository {
    constructor() {
        super(Volunteers);
    }

}
module.exports = new VolunteersRepos();
